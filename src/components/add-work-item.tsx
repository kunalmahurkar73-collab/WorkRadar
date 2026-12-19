'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/primitives';
import { Dialog } from '@/components/ui/overlays';
import { useDemoActions } from '@/components/demo-action-provider';
import { useDemoView } from '@/components/app-shell';
import { allowedOwners, CUSTOM_ERROR_TEXT, DUE_MAX, DUE_MIN, IMPACT_CHOICES, MAX_CUSTOM_ITEMS, validateCustomItem, type CustomItemInput } from '@/domain/work-items/custom-item';
import { routes } from '@/lib/routes';
import { useRouter } from 'next/navigation';

export function AddWorkItem() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState('');
  useEffect(() => { if (!toast) return; const timer = setTimeout(() => setToast(''), 4000); return () => clearTimeout(timer); }, [toast]);
  return <>
    <button type="button" className="add-fab" onClick={() => setOpen(true)}><span className="add-fab-plus" aria-hidden="true">+</span><span className="add-fab-text">Add work item</span></button>
    {open && <AddWorkItemDialog onClose={() => setOpen(false)} onAdded={title => setToast(`Added “${title}” — ranked with the same scoring as every item`)} />}
    {toast && <div className="add-toast toast-in" role="status">{toast}</div>}
  </>;
}

function AddWorkItemDialog({ onClose, onAdded }: { onClose: () => void; onAdded: (title: string) => void }) {
  const { actor } = useDemoView();
  const actions = useDemoActions();
  const router = useRouter();
  const owners = allowedOwners(actor);
  const [title, setTitle] = useState('');
  const [chosenOwner, setOwner] = useState(owners[0]);
  const owner = owners.includes(chosenOwner) ? chosenOwner : owners[0]; // the demo view can change while the dialog is open
  const [dueDate, setDueDate] = useState('2026-12-18');
  const [impact, setImpact] = useState('');
  const [blocked, setBlocked] = useState(false);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const used = actions.customItems.length;

  async function submit(event: FormEvent) {
    event.preventDefault();
    const input: CustomItemInput = { title: title.trim(), owner, dueDate, impact: impact === '' ? null : (Number(impact) as 25 | 50 | 75 | 100), blocked, blockerNote: blocked && note.trim() ? note.trim() : null };
    const problem = validateCustomItem(input, actor);
    if (problem) { setError(CUSTOM_ERROR_TEXT[problem]); return; }
    setBusy(true);
    const result = await actions.createItem(actor, input);
    setBusy(false);
    if (!result.ok) { setError(result.code === 'LIMIT' ? `You can add up to ${MAX_CUSTOM_ITEMS} items. Use Reset Demo to start over.` : 'The item could not be saved. Please try again.'); return; }
    onAdded(result.item.title);
    onClose();
    router.push(`${routes.priority}`);
  }

  return <Dialog title="Add a work item" open onClose={onClose}>
    <form className="stack add-item-form" onSubmit={event => void submit(event)} noValidate>
      <p className="add-item-warning" role="note"><strong>Made-up items only.</strong> Do not enter real names, company data, customer data, links or secrets. This is a public demo and items expire after 24 hours of inactivity.</p>
      <div className="field"><label htmlFor="new-item-title">Title</label><input id="new-item-title" value={title} maxLength={80} onChange={event => setTitle(event.target.value)} aria-invalid={!!error} placeholder="e.g. Book venue for team offsite" autoComplete="off" /></div>
      <div className="field"><label htmlFor="new-item-owner">Owner</label><select id="new-item-owner" value={owner} onChange={event => setOwner(event.target.value as typeof owner)}>{owners.map(person => <option key={person} value={person}>{person}</option>)}</select></div>
      <div className="field"><label htmlFor="new-item-due">Due date</label><input id="new-item-due" type="date" min={DUE_MIN} max={DUE_MAX} value={dueDate} onChange={event => setDueDate(event.target.value)} /></div>
      <div className="field"><label htmlFor="new-item-impact">Impact</label><select id="new-item-impact" value={impact} onChange={event => setImpact(event.target.value)}>{IMPACT_CHOICES.map(choice => <option key={choice.label} value={choice.value ?? ''}>{choice.label}</option>)}</select></div>
      <label className="add-item-check"><input type="checkbox" checked={blocked} onChange={event => setBlocked(event.target.checked)} /> This item is blocked</label>
      {blocked && <div className="field"><label htmlFor="new-item-note">What is blocking it? (optional)</label><input id="new-item-note" value={note} maxLength={80} onChange={event => setNote(event.target.value)} autoComplete="off" /></div>}
      {error && <p role="alert" className="add-item-error">{error}</p>}
      <p className="storage-note" data-storage={actions.storage}>{actions.storage==='supabase'?'Saved to the Supabase cloud database (anonymous, expires after 24 hours).':'Saved in this browser only. Not connected to Supabase in this environment.'}</p>
      <p className="muted">{used} of {MAX_CUSTOM_ITEMS} added. It is ranked by the same deterministic scoring as every other item.</p>
      <div className="row"><Button onClick={onClose}>Cancel</Button><Button variant="primary" type="submit" loading={busy} disabled={!actions.ready || actions.error}>Add item</Button></div>
    </form>
  </Dialog>;
}
