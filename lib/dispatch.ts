import { getSharedDb } from './mongo';
import { open } from './crypto';

// Starts a workflow of the engine right now, with the GitHub token Alex saved in the studio (Instellingen >
// Sleutels, "Actions: read and write") or GITHUB_DISPATCH_TOKEN. False = not possible; the Publish
// workflow then starts it at its next run.
export async function startWorkflow(file: string, project: string, inputs: Record<string, string> = {}): Promise<boolean> {
  try {
    let token = process.env.GITHUB_DISPATCH_TOKEN;
    if (!token) {
      const d = await (await getSharedDb()).collection('secrets').findOne({ _id: 'GITHUB_DISPATCH_TOKEN' as any });
      if (d?.value) token = open<string>(d.value);
    }
    if (!token) return false;
    const repo = process.env.GITHUB_REPO || 'AlexLamper/marketing-engine';
    const r = await fetch(`https://api.github.com/repos/${repo}/actions/workflows/${file}/dispatches`, {
      method: 'POST', headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' },
      body: JSON.stringify({ ref: 'main', inputs: { project, ...inputs } }),
    });
    if (!r.ok) console.error(`start ${file}: ${r.status}`);
    return r.ok;
  } catch (e: any) { console.error(`start ${file}: ${e.message}`); return false; }
}
