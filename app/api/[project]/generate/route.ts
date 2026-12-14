import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongo';
import { getProject } from '@/lib/projects';
import { startWorkflow } from '@/lib/dispatch';

const WAIT_MIN = 15;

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
  if (last?.startedAt && Date.now() - new Date(last.startedAt).getTime() < WAIT_MIN * 60e3)
    return NextResponse.json({ error: `Er worden al video's gemaakt. Probeer het over ${WAIT_MIN} minuten weer.` }, { status: 409 });
  if (!(await startWorkflow('generate.yml', project, { count: String(count), note })))
    return NextResponse.json({ error: 'Starten lukte niet. Controleer het GitHub-token bij Instellingen.' }, { status: 502 });
  await db.collection('settings').updateOne({ _id: 'generate' as any }, { $set: { startedAt: new Date(), count, note } }, { upsert: true });
  return NextResponse.json({ ok: true, message: `Claude maakt ${count} video's. Ze staan over ongeveer een half uur bij Te beoordelen.` });
}
