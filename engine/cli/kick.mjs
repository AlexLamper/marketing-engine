// Runs inside the Publish workflow (every 30 min), per project. The studio has no GitHub token,
// so what it asks for is a flag or a status in Mongo; this script starts the matching workflow:
//   - items with a new comment (changes) -> Revise workflow (the studio starts it at once; this is the safety net)
//   - "Opnieuw renderen" / new or failed items waiting for a render -> Render workflow
//   - review comments not yet turned into lessons -> Learn workflow (Plan day and Revise learn too, first)
// Uses the workflow's GITHUB_TOKEN (permission actions: write).
import '../env.mjs';
import { db, close, STATUS } from '../db.mjs';
import { project } from '../project.mjs';

const d = await db(); const P = project();
const { GITHUB_REPOSITORY } = process.env;
// Alex's own token (studio key GITHUB_DISPATCH_TOKEN) first: a run started with the workflow's GITHUB_TOKEN
// counts as github-actions[bot], and on this public repo GitHub held every such Render run as "Action
// required" (11-16 Nov 2026: no render ran). Runs started with his token run as him.
const GITHUB_TOKEN = process.env.GITHUB_DISPATCH_TOKEN || process.env.GITHUB_TOKEN;

async function dispatch(workflow) {
  if (!GITHUB_TOKEN || !GITHUB_REPOSITORY) return 'no GitHub token (not in Actions)';
  try {
    const r = await fetch(`https://api.github.com/repos/${GITHUB_REPOSITORY}/actions/workflows/${workflow}/dispatches`, {
      method: 'POST', headers: { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: 'application/vnd.github+json' },
      body: JSON.stringify({ ref: process.env.GITHUB_REF_NAME || 'main', inputs: { project: P.id } }),
    });
    return r.ok ? '' : `${r.status} ${await r.text()}`;
  } catch (e) { return e.message; }
}
const problems = [];
/** A planner run (Plan day, Revise, Learn) that is running or waiting, or ''. */
async function plannerBusy() {
  if (!GITHUB_TOKEN || !GITHUB_REPOSITORY) return '';
  for (const st of ['in_progress', 'queued', 'pending', 'waiting']) {
    const r = await fetch(`https://api.github.com/repos/${GITHUB_REPOSITORY}/actions/runs?status=${st}&per_page=50`, { headers: { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: 'application/vnd.github+json' } }).catch(() => null);
    const runs = r?.ok ? (await r.json()).workflow_runs || [] : [];
    const hit = runs.find(x => ['Plan day', 'Revise', 'Learn', 'Generate'].includes(x.name));
    if (hit) return `${hit.name} (${st})`;
  }
  return '';
}

// 1. revise: the studio starts it itself when a comment is saved; this is the safety net (no token there, a
// comment saved in Life OS, or the button's flag). Only for a comment newer than the last start, so an item
// Claude could not change does not start a run every hour.
let revising = false;
const revise = await d.collection('settings').findOne({ _id: 'revise' });
const open = await d.collection('items').find({ status: STATUS.CHANGES }).project({ reviewComments: 1, updatedAt: 1 }).toArray();
const changes = open.length;
const fresher = open.some(it => !revise?.startedAt || new Date(it.reviewComments?.at(-1)?.at || it.updatedAt) > revise.startedAt);
if (changes && (revise?.requested || fresher)) {
  const busy = await plannerBusy();
  if (busy) console.log(`[${P.id}] ${changes} items to revise - waiting for ${busy}`);
  else {
    const err = await dispatch('revise.yml');
    if (err) problems.push(`revise: ${err}`);
    else { revising = true; await d.collection('settings').updateOne({ _id: 'revise' }, { $set: { requested: false, startedAt: new Date() } }, { upsert: true }); console.log(`[${P.id}] revise started for ${changes} items`); }
  }
}

// 2. render (at most once per 40 minutes, so a running render is not stacked)
const waiting = await d.collection('items').countDocuments({ $or: [{ status: STATUS.QUEUED }, { status: STATUS.FAILED, renderAttempts: { $not: { $gte: 3 } } }] });
if (waiting) {
  const last = await d.collection('settings').findOne({ _id: 'render-kick' });
  if (!last || Date.now() - new Date(last.at).getTime() > 40 * 60e3) {
    const err = await dispatch('render.yml');
    if (err) problems.push(`render: ${err}`);
    else { await d.collection('settings').updateOne({ _id: 'render-kick' }, { $set: { at: new Date(), items: waiting } }, { upsert: true }); console.log(`[${P.id}] render started for ${waiting} items`); }
  } else console.log(`[${P.id}] ${waiting} items wait for the render that was started ${Math.round((Date.now() - new Date(last.at)) / 60e3)} min ago`);
}
// 3. learn: Alex's review comments become lessons (brand/lessons.md) within the hour, also when he only
// approves or rejects with a comment. Not while a planner run (Plan day, Revise, Learn) is busy or waiting:
// those learn first themselves, and one waiting run would cancel another in the shared queue.
const { newFeedback } = await import('../lessons.mjs');
const fresh = revising ? 0 : (await newFeedback(d)).length;
if (fresh) {
  const busy = await plannerBusy();
  const last = await d.collection('settings').findOne({ _id: 'learn-kick' });
  if (busy) console.log(`[${P.id}] ${fresh} comments to learn from - waiting for ${busy}`);
  else if (last && Date.now() - new Date(last.at).getTime() < 50 * 60e3) console.log(`[${P.id}] ${fresh} comments to learn from - Learn started ${Math.round((Date.now() - new Date(last.at)) / 60e3)} min ago`);
  else {
    const err = await dispatch('learn.yml');
    if (err) problems.push(`learn: ${err}`);
    else { await d.collection('settings').updateOne({ _id: 'learn-kick' }, { $set: { at: new Date(), comments: fresh } }, { upsert: true }); console.log(`[${P.id}] learn started for ${fresh} comments`); }
  }
}
// 4. quiz runs: keep the channel stocked (quizrun.yml also has its own schedule; this makes sure it runs)
let quiz = 0;
if (P.quizrun) {
  const now = new Date();
  const ahead = await d.collection('items').countDocuments({ kind: 'reel-quizrun', $or: [
    { status: { $in: [STATUS.QUEUED, STATUS.RENDERING, STATUS.REVIEW] } }, { status: STATUS.FAILED, renderAttempts: { $not: { $gte: 3 } } },
    { status: STATUS.APPROVED, $or: [{ postAt: null }, { postAt: { $gt: now } }] }] });
  const target = (P.quizrun.perDay || 2) * (P.quizrun.daysAhead || 2);
  const last = await d.collection('settings').findOne({ _id: 'quizrun-kick' });
  if (ahead < target && (!last || Date.now() - new Date(last.at).getTime() > 3 * 3600e3)) {
    const err = await dispatch('quizrun.yml');
    if (err) problems.push(`quizrun: ${err}`);
    else { quiz = 1; await d.collection('settings').updateOne({ _id: 'quizrun-kick' }, { $set: { at: new Date(), ahead } }, { upsert: true }); console.log(`[${P.id}] quiz runs started (${ahead}/${target} ahead)`); }
  }
}
if (!waiting && !changes && !fresh && !quiz) console.log(`[${P.id}] nothing to start`);
await close();
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
