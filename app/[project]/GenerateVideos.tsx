'use client';
import { useCallback, useEffect, useState } from 'react';
import { Button, Card } from '@/components/ui';
import { toast } from '@/components/Toast';

type Status = { state: 'idle' | 'starting' | 'running' | 'held' | 'failed' | 'done'; url?: string; message?: string; count?: number };

const LINE: Record<Status['state'], (s: Status) => string> = {
  idle: () => '',
  starting: s => `Wordt gestart (${s.count ?? ''} video's)...`,
  running: s => `Claude maakt ${s.count ?? ''} video's. Ze komen bij Te beoordelen zodra ze klaar zijn (ongeveer een half uur).`,
  held: s => s.message || 'GitHub wacht op goedkeuring.',
  failed: s => s.message || 'Mislukt.',
  done: s => `Klaar: ${s.count ?? ''} video's worden gerenderd en staan zo bij Te beoordelen.`,
};

export default function GenerateVideos({ project }: { project: string }) {
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  const refresh = useCallback(async () => {
    try { setStatus(await (await fetch(`/api/${project}/generate`, { cache: 'no-store' })).json()); } catch { /* keep the last status */ }
  }, [project]);

  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => {
    if (!['starting', 'running'].includes(status.state)) return;
    const t = setInterval(refresh, 20000);
    return () => clearInterval(t);
  }, [status.state, refresh]);

  async function generate(count: number) {
    setBusy(true);
    setStatus({ state: 'starting', count });
    try {
      const r = await fetch(`/api/${project}/generate`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ count, note }) });
      const j = await r.json().catch(() => ({}));
      toast(j.message || j.error || 'Starten lukte niet.');
      if (r.ok) setNote('');
      if (j.held) setStatus({ state: 'held', url: j.url, message: j.error });
      else if (!r.ok) setStatus({ state: 'failed', message: j.error || 'Starten lukte niet.' });
      else await refresh();
    } catch {
      setStatus({ state: 'failed', message: 'Geen verbinding met de studio. Probeer het opnieuw.' });
    } finally { setBusy(false); }
  }

  const bad = status.state === 'held' || status.state === 'failed';
  return (
    <Card className="mt-6 flex flex-wrap items-center gap-3 p-4">
      <input value={note} onChange={e => setNote(e.target.value)} maxLength={500} aria-label="Wens voor deze video's"
        placeholder="Wens (optioneel), bijv. iets over Samen spelen"
        className="h-11 min-w-56 flex-1 rounded-lg border border-line-strong bg-surface px-3 text-sm text-ink" />
      <Button variant="primary" disabled={busy} onClick={() => generate(3)}>Genereer 3 video&apos;s</Button>
      <Button disabled={busy} onClick={() => generate(5)}>Genereer 5 video&apos;s</Button>
      {status.state !== 'idle' && (
        <p role="status" className={`basis-full text-sm ${bad ? 'font-semibold text-danger' : 'text-ink-muted'}`}>
          {LINE[status.state](status)}{' '}
          {status.url && <a href={status.url} target="_blank" rel="noreferrer" className="underline">{status.state === 'held' ? 'Open en keur goed' : 'Bekijk de run'}</a>}
        </p>
      )}
    </Card>
  );
}
