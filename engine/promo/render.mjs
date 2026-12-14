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
  const info = await page.evaluate(() => ({ seconds: window.D, music: window.MUSIC, sfx: window.SFX }));
  if (errs.length || !(info.seconds > 0)) throw new Error(`promo ${html.split('/').pop()}: ${errs.join(' | ') || 'window.D is not set'}`);
  return { page, info, errs };
}

function soundtrack(html, info, work) {
  python();
  const spec = join(work, 'sound.json'), wav = join(work, 'sound.wav');
  writeFileSync(spec, JSON.stringify(info));
  execFileSync('python3', ['-B', join(dirname(html), 'sound.py'), spec, wav], { env: CLEAN(), stdio: 'inherit', timeout: 300e3 });
  return wav;
}

export async function renderPromo(browser, html, out) {
  const work = mkdtempSync(join(tmpdir(), 'promo-'));
  const { page, info, errs } = await open(browser, html);
  try {
    const wav = soundtrack(html, info, work);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', wav,
      '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-af', 'loudnorm=I=-23:TP=-2', '-ar', '44100', '-c:a', 'aac', '-b:a', '192k',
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
