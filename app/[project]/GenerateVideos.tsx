'use client';
import { useState } from 'react';
import { Button, Card } from '@/components/ui';
import { toast } from '@/components/Toast';

export default function GenerateVideos({ project }: { project: string }) {
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);

  async function generate(count: number) {
    setBusy(true);
    try {
      const r = await fetch(`/api/${project}/generate`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ count, note }) });
      const j = await r.json().catch(() => ({}));
      toast(j.message || j.error || 'Starten lukte niet.');
      if (r.ok) setNote('');
    } finally { setBusy(false); }
  }

  return (
    <Card className="mt-6 flex flex-wrap items-center gap-3 p-4">
      <input value={note} onChange={e => setNote(e.target.value)} maxLength={500} aria-label="Wens voor deze video's"
        placeholder="Wens (optioneel), bijv. iets over Samen spelen"
        className="h-11 min-w-56 flex-1 rounded-lg border border-line-strong bg-surface px-3 text-sm text-ink" />
      <Button variant="primary" disabled={busy} onClick={() => generate(3)}>Genereer 3 video&apos;s</Button>
      <Button disabled={busy} onClick={() => generate(5)}>Genereer 5 video&apos;s</Button>
    </Card>
  );
}
