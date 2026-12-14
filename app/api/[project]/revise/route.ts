import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongo';
import { getProject } from '@/lib/projects';
import { sendToClaude } from '@/lib/revise';

// "Aanpassingen naar Claude": the button to send it again. Saving a comment already does this by itself.
export async function POST(_req: Request, { params }: { params: Promise<{ project: string }> }) {
  const { project } = await params;
  if (!getProject(project)) return NextResponse.json({ error: 'unknown project' }, { status: 404 });
  const db = await getDb(project);
  const n = await db.collection('items').countDocuments({ status: 'changes' });
  if (!n) return NextResponse.json({ ok: true, message: 'Geen items met aanpassingen.' });
  const now = await sendToClaude(db, project);
  return NextResponse.json({ ok: true, message: now ? `${n} ${n === 1 ? 'item gaat' : 'items gaan'} nu naar Claude.` : `${n} ${n === 1 ? 'item gaat' : 'items gaan'} binnen een uur naar Claude.` });
}
