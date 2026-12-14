import type { Db } from 'mongodb';
import { startWorkflow } from './dispatch';

/** Sends everything marked for changes to Claude. True = the run started now; false = at the next Publish run. */
export async function sendToClaude(db: Db, project: string): Promise<boolean> {
  const at = new Date();
  const started = await startWorkflow('revise.yml', project);
  await db.collection('settings').updateOne({ _id: 'revise' as any },
    { $set: started ? { requested: false, startedAt: at } : { requested: true, requestedAt: at } }, { upsert: true });
  return started;
}
