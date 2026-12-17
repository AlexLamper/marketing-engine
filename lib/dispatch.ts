import { getSharedDb } from './mongo';
import { open } from './crypto';

// Starts a workflow of the engine right now, with the GitHub token Alex saved in the studio (Instellingen >
// Sleutels, "Actions: read and write") or GITHUB_DISPATCH_TOKEN. False = not possible; the Publish
// workflow then starts it at its next run.

export type Start = {
  ok: boolean;
  /** GitHub accepted the dispatch but holds the run ("Approve and run" needed): nothing will happen until Alex approves it. */
  held?: boolean;
  /** Link to the run on GitHub (when known). */
  url?: string;
  reason?: 'no-token' | 'rejected' | 'held' | 'error';
};

async function githubToken(): Promise<string | undefined> {
  let token = process.env.GITHUB_DISPATCH_TOKEN;
  if (!token) {
    const d = await (await getSharedDb()).collection('secrets').findOne({ _id: 'GITHUB_DISPATCH_TOKEN' as any });
    if (d?.value) token = open<string>(d.value);
  }
  return token;
}

const repo = () => process.env.GITHUB_REPO || 'AlexLamper/marketing-engine';
const headers = (token: string) => ({ Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' });
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

export type RunInfo = { id: number; status: string; conclusion: string | null; url: string; createdAt: string };

/** The newest manually started run of a workflow (null = none found). */
export async function latestRun(file: string, token?: string): Promise<RunInfo | null> {
  try {
    token ??= await githubToken();
    if (!token) return null;
    const r = await fetch(`https://api.github.com/repos/${repo()}/actions/workflows/${file}/runs?event=workflow_dispatch&per_page=1`,
      { headers: headers(token), cache: 'no-store' });
    if (!r.ok) return null;
    const run = (await r.json()).workflow_runs?.[0];
    return run ? { id: run.id, status: run.status, conclusion: run.conclusion, url: run.html_url, createdAt: run.created_at } : null;
  } catch { return null; }
}

/** A run GitHub has not started: it waits for "Approve and run" (action_required) and has no jobs. */
export const isHeld = (r: RunInfo | null) => !!r && (r.conclusion === 'action_required' || r.status === 'waiting');

/** Starts the workflow and checks that GitHub really started it (a held run is reported, never ignored). */
export async function startWorkflowChecked(file: string, project: string, inputs: Record<string, string> = {}): Promise<Start> {
  try {
    const token = await githubToken();
    if (!token) return { ok: false, reason: 'no-token' };
    const before = await latestRun(file, token);
    const r = await fetch(`https://api.github.com/repos/${repo()}/actions/workflows/${file}/dispatches`, {
      method: 'POST', headers: headers(token),
      body: JSON.stringify({ ref: 'main', inputs: { project, ...inputs } }),
    });
    if (!r.ok) { console.error(`start ${file}: ${r.status}`); return { ok: false, reason: 'rejected' }; }
    // The run shows up after a moment; look a few times for one newer than the run from before the dispatch.
    for (let i = 0; i < 4; i++) {
      await sleep(i === 0 ? 2500 : 2000);
      const run = await latestRun(file, token);
      if (run && run.id !== before?.id) {
        if (isHeld(run)) { console.error(`start ${file}: run ${run.id} is held (action_required)`); return { ok: false, held: true, url: run.url, reason: 'held' }; }
        return { ok: true, url: run.url };
      }
    }
    return { ok: true }; // dispatched, run not listed yet; the status endpoint keeps watching it
  } catch (e: any) { console.error(`start ${file}: ${e.message}`); return { ok: false, reason: 'error' }; }
}

export async function startWorkflow(file: string, project: string, inputs: Record<string, string> = {}): Promise<boolean> {
  return (await startWorkflowChecked(file, project, inputs)).ok;
}
