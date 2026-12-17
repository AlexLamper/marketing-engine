import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongo';
import { getProject } from '@/lib/projects';
import { startWorkflowChecked, latestRun, isHeld } from '@/lib/dispatch';

const WAIT_MIN = 15;
export const maxDuration = 30;

const HELD = "GitHub houdt de Generate-run vast en wacht op jouw goedkeuring (Approve and run). Er gebeurt niets totdat je die goedkeurt.";

// GET - what the last "Genereer video's" batch is doing, straight from GitHub (so a stuck run is visible).
export async function GET(_req: Request, { params }: { params: Promise<{ project: string }> }) {
  const { project } = await params;
  if (!getProject(project)?.generate) return NextResponse.json({ error: 'unknown project' }, { status: 404 });
  const db = await getDb(project);
  const last = await db.collection('settings').findOne({ _id: 'generate' as any });
  if (!last?.startedAt) return NextResponse.json({ state: 'idle' });
  const run = await latestRun('generate.yml');
  const fresh = run && new Date(run.createdAt).getTime() >= new Date(last.startedAt).getTime() - 60e3;
  if (!run || !fresh) return NextResponse.json({ state: 'starting', count: last.count });
  if (isHeld(run)) return NextResponse.json({ state: 'held', url: run.url, message: HELD });
  if (run.status !== 'completed') return NextResponse.json({ state: 'running', url: run.url, count: last.count });
  return NextResponse.json(run.conclusion === 'success'
    ? { state: 'done', url: run.url, count: last.count }
    : { state: 'failed', url: run.url, message: `De run is mislukt (${run.conclusion}). Zie GitHub voor de log.` });
}

// POST { count: 3 | 5, note? } - "Genereer video's": starts the Generate workflow (planner/GENERATE.md).
export async function POST(req: Request, { params }: { params: Promise<{ project: string }> }) {
  const { project } = await params;
  if (!getProject(project)?.generate) return NextResponse.json({ error: 'unknown project' }, { status: 404 });
  const body = await req.json().catch(() => ({}));
  const count = Number(body.count);
  if (![3, 5].includes(count)) return NextResponse.json({ error: 'Kies 3 of 5.' }, { status: 400 });
  const note = String(body.note ?? '').trim().slice(0, 500);
  const db = await getDb(project);
  const last = await db.collection('settings').findOne({ _id: 'generate' as any });
  // Only block while a run really is busy - a held, failed or finished run never blocks a new try.
  if (last?.startedAt && Date.now() - new Date(last.startedAt).getTime() < WAIT_MIN * 60e3) {
    const run = await latestRun('generate.yml');
    if (run && run.status !== 'completed' && !isHeld(run))
      return NextResponse.json({ error: `Er worden al video's gemaakt. Probeer het over ${WAIT_MIN} minuten weer.` }, { status: 409 });
  }
  const start = await startWorkflowChecked('generate.yml', project, { count: String(count), note });
  if (start.held) return NextResponse.json({ error: HELD, url: start.url, held: true }, { status: 409 });
  if (!start.ok)
    return NextResponse.json({ error: start.reason === 'no-token'
      ? 'Geen GitHub-token. Plak er een bij Instellingen > Sleutels (Actions: read and write).'
      : 'Starten lukte niet. Controleer het GitHub-token bij Instellingen.' }, { status: 502 });
  await db.collection('settings').updateOne({ _id: 'generate' as any }, { $set: { startedAt: new Date(), count, note } }, { upsert: true });
  return NextResponse.json({ ok: true, url: start.url, message: `Claude maakt ${count} video's. Ze staan over ongeveer een half uur bij Te beoordelen. Hieronder zie je de voortgang.` });
}
