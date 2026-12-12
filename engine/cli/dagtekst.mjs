// The daily verse ("dagtekst") exactly as the website and the app show it (bijbelstudie.io/api/bible/daytext,
// Statenvertaling), as a verse-still, made and posted without review (Alex, 12 Dec 2026: "elke dag 1 dagtekst
// posten ... automatisch, zonder dat ik iets hoef te doen"). Nothing a model writes: the verse comes from the
// platform, the caption is fixed text below. Runs in the Publish workflow before publish-due, for projects with
// project.json `dagtekst`. Makes at most one item per day (id <date>-dagtekst); render-pending renders it and
// puts it on the pile approved (item.autoApprove), the 07:00 posting time posts it on instagram + facebook.
import '../env.mjs';
import { project } from '../project.mjs';
import { db, close, STATUS, heartbeat } from '../db.mjs';
import { prepare, PHOTO_COUNT } from '../spec.mjs';
import { localDate, zonedTime, isoWithOffset, isoWeekOf } from '../slots.mjs';
import { getVerse } from '../verses.mjs';

const P = project();
if (!P.dagtekst) { console.log(`[${P.id}] no dagtekst`); process.exit(0); }
const tz = P.timezone || 'Europe/Amsterdam';
const today = localDate(new Date(), tz);                       // { y, m, d }
const date = `${today.y}-${String(today.m).padStart(2, '0')}-${String(today.d).padStart(2, '0')}`;
const id = `${date}-dagtekst`;
const d = await db();
// A dagtekst that never got posted on its own day is dropped: left on the pile it would go out a day late and
// every later verse would follow one day behind the website.
const dayStart = zonedTime(today, '00:00', tz);
const stale = await d.collection('items').updateMany({ _id: { $regex: /-dagtekst$/ }, slot: { $lt: dayStart }, status: { $in: [STATUS.QUEUED, STATUS.RENDERING, STATUS.REVIEW, STATUS.APPROVED] }, postAt: null },
  { $set: { status: STATUS.REJECTED, updatedAt: new Date() }, $push: { history: { at: new Date(), event: 'reject', note: 'dagtekst of a past day, not posted' } } });
if (stale.modifiedCount) console.log(`[${P.id}] dropped ${stale.modifiedCount} old dagtekst item(s)`);
// Today's posting time (+ its 3 h window) is over: make nothing, tomorrow's verse is made after midnight.
if (Date.now() >= zonedTime(today, (P.dagtekst.time || '07:00'), tz).getTime() + 3 * 3600e3 && !(await d.collection('items').findOne({ _id: id }))) { console.log(`[${P.id}] too late for ${id}, waiting for tomorrow`); await close(); process.exit(0); }
if (await d.collection('items').findOne({ _id: id })) { console.log(`[${P.id}] ${id} exists`); await close(); process.exit(0); }

const r = await fetch(P.dagtekst.url || `https://www.${P.web}/api/bible/daytext`, { headers: { 'User-Agent': 'marketing-engine' } });
const v = r.ok ? await r.json() : null;
if (!v?.reference || !v.text) { console.error(`[${P.id}] dagtekst: website gave no verse (${r.status})`); await close(); process.exit(1); }   // next run tries again
if (v.versionId && v.versionId !== 'statenvertaling') { console.error(`[${P.id}] dagtekst: unexpected translation ${v.versionId}`); await close(); process.exit(1); }

const photo = 1 + (Number(date.replace(/\D/g, '')) * 7919) % Math.max(1, PHOTO_COUNT || 365);   // varies per day
const book = v.reference.split(' ').slice(0, -1).join(' ');
const slotAt = zonedTime(today, (P.dagtekst.time || '07:00'), tz);
const raw = {
  id, kind: 'verse-still', week: isoWeekOf(today), slot: isoWithOffset(slotAt, tz),
  platforms: P.platforms.filter(p => p === 'instagram' || p === 'facebook'),
  caption: `Dagtekst.\n\nWil je weten wat hier echt staat? Lees ${book} ${v.chapter} met uitleg naast de tekst in BijbelStudie - gratis.`,
  hashtags: ['#dagtekst', '#versvandedag', '#bijbel', '#bijbelstudie'],
  ref: v.reference, photo, basedOn: `Dagtekst van ${P.web}, zoals de website en de app hem tonen (Statenvertaling)`, experiment: {},
};
const spec = await prepare(raw);
const engineText = (() => { try { return getVerse(spec.ref).text; } catch { return null; } })();
const norm = s => String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
if (engineText && norm(engineText) !== norm(v.text)) console.warn(`[${P.id}] dagtekst: text of the engine's data differs from the website for ${spec.ref}; the engine's data is used`);
await d.collection('items').updateOne({ _id: id }, { $set: { spec, kind: spec.kind, week: spec.week, slot: new Date(spec.slot), status: STATUS.QUEUED, autoApprove: true, aiLabel: false, renderAttempts: 0, updatedAt: new Date() },
  $setOnInsert: { createdAt: new Date(), history: [{ at: new Date(), event: 'dagtekst', note: spec.ref }] } }, { upsert: true });
console.log(`[${P.id}] dagtekst ${spec.ref} queued as ${id}`);
await heartbeat('dagtekst', { ref: spec.ref });
await close();
