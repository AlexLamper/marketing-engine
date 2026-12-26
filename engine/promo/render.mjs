// Promo videos made from source: projects/<id>/promo/<name>.html draws the frames (R(t), D), its
// sound.py makes music and effects from window.MUSIC / window.SFX. A reel-upload whose video is
// <name>.mp4 is built from that source, so Claude (Revise) can change it after a comment of Alex.
import { writeFileSync, mkdtempSync } from 'node:fs';
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const FPS = 30;
// sound.py is project code Claude may edit: it gets no secrets, only what Python needs.
const CLEAN = () => ({ PATH: process.env.PATH, HOME: process.env.HOME });

function python() {
  try { execFileSync('python3', ['-c', 'import numpy, scipy'], { env: CLEAN(), stdio: 'ignore' }); }
  catch { execFileSync('python3', ['-m', 'pip', 'install', '-q', '--user', '--break-system-packages', 'numpy', 'scipy'], { env: CLEAN(), stdio: 'inherit', timeout: 300e3 }); }
}

async function open(browser, html) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await page.goto(pathToFileURL(html).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => Promise.all([...document.fonts].map(f => f.load())));
  await page.evaluate(async () => { await window.READY; });   // a promo that loads modules (three.js) says when it can draw
  const info = await page.evaluate(() => ({ seconds: window.D, music: window.MUSIC, sfx: window.SFX, voice: window.VOICE || null, split: !!window.SPLIT }));
  if (errs.length || !(info.seconds > 0)) throw new Error(`promo ${html.split('/').pop()}: ${errs.join(' | ') || 'window.D is not set'}`);
  return { page, info, errs };
}

function soundtrack(html, info, work) {
  python();
  const spec = join(work, 'sound.json'), wav = join(work, 'sound.wav');
  writeFileSync(spec, JSON.stringify({ music: info.music, sfx: info.sfx, seconds: info.seconds, split: info.split }));
  execFileSync('python3', ['-B', join(dirname(html), 'sound.py'), spec, wav], { env: CLEAN(), stdio: 'inherit', timeout: 300e3 });
  return wav;
}

/** Voice-over (window.VOICE = { voice, style, lines: [{ t, text }] }): the lines are voiced as ONE take by `voice`
 *  (render.mjs voiceClips: ElevenLabs, kept take, checks), each placed at its second t. A line that would run into
 *  the next one is sped up a little (at most 1.2x). The music + effects bed ducks under the voice. Returns the mixed
 *  audio and a note, or null without a voice (no key: the video stays silent and says so). */
async function voiceover(info, wav, work, voice) {
  const v = info.voice;
  if (!v?.lines?.length || !voice) return null;
  const got = await voice(v, work);
  if (!got?.clips?.length) return { file: null, note: got?.note || 'Geen stem gemaakt' };
  const starts = v.lines.map(l => l.t), args = ['-v', 'error', '-y', '-i', wav], f = [], words = [];
  got.clips.forEach((c, i) => {
    args.push('-i', c.f);
    const room = (i < starts.length - 1 ? starts[i + 1] - 0.15 : info.seconds - 0.4) - starts[i];
    const tempo = Math.min(1.2, Math.max(1, c.dur / room)), d = Math.round(starts[i] * 1000);
    words[i] = { t: starts[i], dur: c.dur / tempo, words: c.words?.map(w => ({ a: w.a / tempo, b: w.b / tempo })) || null };
    f.push(`[${i + 1}:a]aresample=44100,${tempo > 1.01 ? `atempo=${tempo.toFixed(3)},` : ''}adelay=${d}|${d}[v${i}]`);
  });
  const n = got.clips.length, D = info.seconds.toFixed(2), ST = 'aformat=channel_layouts=stereo';
  f.push(`${got.clips.map((_, i) => `[v${i}]`).join('')}amix=inputs=${n}:normalize=0:duration=longest,apad=whole_dur=${D},loudnorm=I=-16:TP=-2:LRA=7,aresample=44100,${ST},asplit=2[v1][v2]`,
    `[0:a]aresample=44100,${ST},loudnorm=I=-28:TP=-6:LRA=7[bed]`,
    '[bed][v2]sidechaincompress=threshold=0.02:ratio=6:attack=40:release=500[duck]',
    info.split ? `[${n + 1}:a]aresample=44100,${ST},volume=0.4[fx]` : null,
    `[v1][duck]${info.split ? '[fx]' : ''}amix=inputs=${info.split ? 3 : 2}:normalize=0:duration=longest,${ST},loudnorm=I=-14:TP=-1.5:LRA=11[out]`);
  if (info.split) args.push('-i', `${wav}.fx.wav`);
  const file = join(work, 'mixed.m4a');
  execFileSync('ffmpeg', [...args, '-filter_complex', f.filter(Boolean).join(';'), '-map', '[out]', '-t', D, '-ar', '44100', '-c:a', 'aac', '-b:a', '192k', file]);
  return { file, note: null, words };
}

export async function renderPromo(browser, html, out, { voice } = {}) {
  const work = mkdtempSync(join(tmpdir(), 'promo-'));
  const { page, info, errs } = await open(browser, html), notes = [];
  try {
    const wav = soundtrack(html, info, work);
    const vo = await voiceover(info, wav, work, voice);
    notes.push(...(vo?.note ? [vo.note] : []));
    if (vo?.words) await page.evaluate(w => { window.VW = w; }, vo.words);   // captions follow the real word times
    // without a voice the effects that were split off still belong in the video
    let bed = vo?.file || wav;
    if (!vo?.file && info.split) {
      bed = join(work, 'bed.wav');
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', wav, '-i', `${wav}.fx.wav`, '-filter_complex', 'amix=inputs=2:normalize=0', bed]);
    }
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', bed,
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', ...(vo?.file ? [] : ['-af', 'loudnorm=I=-23:TP=-2']), '-ar', '44100', '-c:a', 'aac', '-b:a', '192k',
      '-shortest', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < Math.floor(info.seconds * FPS); i++) {
      await page.evaluate(t => { R(t); }, i / FPS);
      if (!ff.stdin.write(await page.screenshot({ type: 'jpeg', quality: 92 }))) await once(ff.stdin, 'drain');
    }
    ff.stdin.end();
    const [code] = await once(ff, 'close');
    if (code) throw new Error(`ffmpeg stopped with ${code}`);
    if (errs.length) throw new Error(errs.join(' | '));
  } finally { await page.close(); }
  return { notes };
}

/** One picture with 8 moments side by side, to check a change; also runs sound.py so a broken one shows. */
export async function promoStills(browser, html, out) {
  const work = mkdtempSync(join(tmpdir(), 'promo-'));
  const { page, info, errs } = await open(browser, html);
  soundtrack(html, info, work);
  const at = [.06, .18, .3, .42, .54, .66, .8, .985].map(f => f * info.seconds);
  for (const [i, t] of at.entries()) { await page.evaluate(t => { R(t); }, t); await page.screenshot({ path: join(work, `${i}.jpg`), type: 'jpeg', quality: 80 }); }
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', join(work, '%d.jpg'), '-vf', 'scale=360:640,tile=4x2', '-frames:v', '1', out]);
  await page.close();
  if (errs.length) throw new Error(errs.join(' | '));
  return { seconds: info.seconds, at: at.map(t => +t.toFixed(1)) };
}
