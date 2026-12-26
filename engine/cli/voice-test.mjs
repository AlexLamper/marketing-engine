// Voice test (9 Nov, Alex: questions did not rise at the end, "dengenen" misspoken): voices the same few
// lines with several models/settings, uploads each take and prints a speech-to-text transcript, so takes
// can be compared (pitch at the end of a question, how a word was heard) before the engine changes.
// Run through the Samples workflow with filter "voice-test" (render-samples.mjs hands over to this file).
// Costs about 200 ElevenLabs characters per variant.
import '../env.mjs';
import { readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { project } from '../project.mjs';
import { resolveVoice, voiceLibrary, synthesize, elevenlabsBudget } from '../tts/index.mjs';
import { speakable, pronunciations } from '../render/render.mjs';
import { upload } from '../storage/index.mjs';

const Q = 'Als God alles al weet, waarom zou je dan nog bidden?';
const ASK = 'Wanneer heb jij voor het laatst iets aan je Vader gevraagd?';
const V = w => `Hoeveel te meer zal uw Vader, Die in de hemelen is, goede gaven geven ${w}, die ze van Hem bidden!`;
const v2 = { stability: 0.55, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true };
const v3n = { stability: 0.5, similarity_boost: 0.8, use_speaker_boost: true };
// Round 2 (only the two questions): audio tags and punctuation, since no model/setting rose by itself.
const ROUND2 = [
  ['v3-curious', 'eleven_v3', v3n, null, ['[curious] ' + Q, '[curious] ' + ASK]],
  ['v3-wondering', 'eleven_v3', v3n, null, ['[wondering] ' + Q, '[wondering] ' + ASK]],
  ['v3-qq', 'eleven_v3', v3n, null, [Q + '?', ASK + '?']],
  ['v2-qq', 'eleven_multilingual_v2', v2, null, [Q + '?', ASK + '?']],
];
// Round 3: "goede gaven" was heard as "goede graven" in every multilingual_v2 take (9 Nov).
const G = w => `Hoeveel te meer zal uw Vader goede ${w} geven.`;
const ROUND3 = [['g-plain', 'gaven'], ['g-hyphen', 'ga-ven'], ['g-long', 'gaaven'], ['g-accent', 'gáven']]
  .map(([n, w]) => [n, 'eleven_multilingual_v2', v2, null, [G(w)]]);
const ROUND1 = [
  ['v2-now', 'eleven_multilingual_v2', v2, 'dengenen'],
  ['v2-now-alias', 'eleven_multilingual_v2', v2, 'den-genen'],
  ['v2-loose', 'eleven_multilingual_v2', { stability: 0.35, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true }, 'den-genen'],
  ['v3-natural', 'eleven_v3', { stability: 0.5, similarity_boost: 0.8, use_speaker_boost: true }, 'den-genen'],
  ['v3-robust', 'eleven_v3', { stability: 1.0, similarity_boost: 0.8, use_speaker_boost: true }, 'den-genen'],
];

/** Filter "voice-test-all": the same lines by every voice the project can use, so Alex can pick one (26 Dec). */
const CAST = 'Dit is geen boek. Het is een kast, met zesenzestig boeken. Dag één. De Bijbel leren kennen, vanaf nul. Dus waar begin je dan wel??';
export async function castTest() {
  const stamp = Date.now();
  const all = [{ key: 'male', name: 'standaard man' }, { key: 'female', name: 'standaard vrouw' }, ...voiceLibrary()];
  for (const v of all) {
    try {
      const file = join(tmpdir(), `cast-${v.key}.mp3`); writeFileSync(file, (await synthesize(CAST, v.key, { style: 'rustig', seed: 11 })).audio);
      console.log(`CAST ${v.key} | ${v.name || ''} | ${v.gender || ''} | ${await upload(file, `${project().id}/samples/voice-test/${stamp}-cast-${v.key}.mp3`)}`);
    } catch (e) { console.log(`CAST ${v.key} | failed: ${e.message.slice(0, 160)}`); }
  }
}

export async function voiceTest(voiceKey = 'male', round = '3') {   // round: the latest unless asked
  const VARIANTS = { 1: ROUND1, 2: ROUND2, 3: ROUND3 }[round] || ROUND3;
  const key = process.env.ELEVENLABS_API_KEY; if (!key) throw new Error('no ELEVENLABS_API_KEY');
  const voice = resolveVoice(voiceKey); const stamp = Date.now();
  for (const [name, model, settings, word, lines] of VARIANTS) {
    const text = (lines || [Q, V(word), ASK]).join('\n\n');
    const body = { text, model_id: model, voice_settings: settings, seed: 11 };
    if (!model.startsWith('eleven_multilingual_v2')) body.language_code = 'nl';
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice.id}?output_format=mp3_44100_128`, {
      method: 'POST', headers: { 'xi-api-key': key, 'content-type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) { console.log(`${name}: ElevenLabs ${r.status} ${(await r.text()).slice(0, 200)}`); continue; }
    const audio = Buffer.from(await r.arrayBuffer()); const file = join(tmpdir(), `vt-${name}.mp3`); writeFileSync(file, audio);
    console.log(`${name}: ${await upload(file, `${project().id}/samples/voice-test/${stamp}-${name}.mp3`)}`);
    // (speech-to-text: the studio key lacks that permission; transcribe the uploaded takes elsewhere)
  }
}

/** Filter "voice-takes-<promo name>": the whole script of an own video voiced several times by its own voice, each
 *  take uploaded with its timings, so the one whose questions rise well can be kept (window.VOICE.take, promo/voice/).
 *  26 Dec, Alex: "de vraagzinnen klinken niet goed omdat de stem niet correct omhoog gaat". */
export async function voiceTakes(name) {
  const html = readFileSync(join(project().dir, 'promo', `${name}.html`), 'utf8');
  const voiceKey = html.match(/window\.VOICE=\{voice:'([^']+)'/)?.[1], lines = [...(html.match(/window\.VOICE=[\s\S]*?\]\}/)?.[0] || '').matchAll(/text:'([^']+)'/g)].map(m => speakable(m[1], pronunciations()));
  if (!voiceKey || !lines.length) throw new Error(`no window.VOICE lines in ${name}.html`);
  const script = lines.slice(0, -1).join('\n\n') + '\n\n<break time="0.9s" />\n\n' + lines.at(-1), voice = resolveVoice(voiceKey), stamp = Date.now();
  const steady = v2, open = { ...v2, stability: 0.4 }, loose = { ...v2, stability: 0.32, style: 0.3 };
  const takes = [[steady, 202], [open, 404], [open, 11], [open, 707], [open, 808], [open, 909], [loose, 606]];   // 0.4 rose best on Thomas (day 1)
  const budget = await elevenlabsBudget(); console.log(`TAKES ${takes.length} x ${script.length} characters, left this month: ${budget?.left ?? 'unknown'}`);
  if (budget && budget.left < takes.length * script.length * 3) throw new Error('too little voice budget left for a test');
  for (const [i, [voice_settings, seed]] of takes.entries()) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice.id}/with-timestamps?output_format=mp3_44100_128`, { method: 'POST', headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY, 'content-type': 'application/json' }, body: JSON.stringify({ text: script, model_id: 'eleven_multilingual_v2', voice_settings, seed }) });
    if (!r.ok) { console.log(`TAKE ${i} | ElevenLabs ${r.status} ${(await r.text()).slice(0, 200)}`); continue; }
    const j = await r.json(), mp3 = join(tmpdir(), `take-${i}.mp3`), json = join(tmpdir(), `take-${i}.json`);
    writeFileSync(mp3, Buffer.from(j.audio_base64, 'base64')); writeFileSync(json, JSON.stringify({ voice: voiceKey, settings: voice_settings, seed, script, alignment: j.alignment }));
    const at = `${project().id}/samples/voice-test/${stamp}-${name}-take${i}`;
    console.log(`TAKE ${i} | ${voice_settings.stability}/${voice_settings.style} seed ${seed} | ${await upload(mp3, `${at}.mp3`)} | ${await upload(json, `${at}.json`)}`);
  }
}
