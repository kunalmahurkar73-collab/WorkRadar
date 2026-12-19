'use client';
import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/primitives';
import { Dialog } from '@/components/ui/overlays';
import { useDemoView } from '@/components/app-shell';
import { COMMENT_MAX, FEEDBACK_AREAS, FEEDBACK_ERROR_TEXT, validateFeedback, type FeedbackArea } from '@/domain/feedback';
import { useFeedback } from './use-feedback';

export function FeedbackButton() {
  const [open, setOpen] = useState(false);
  return <>
    <button type="button" className="feedback-link" onClick={() => setOpen(true)}>Give feedback</button>
    {open && <FeedbackDialog onClose={() => setOpen(false)} />}
  </>;
}

function FeedbackDialog({ onClose }: { onClose: () => void }) {
  const { actor } = useDemoView();
  const send = useFeedback();
  const [area, setArea] = useState<FeedbackArea>('dashboard');
  const [rating, setRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState<'cloud' | 'device' | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const input = { kind: 'general' as const, area, rating, comment: comment.trim() || null, actor, device: 'desktop' as const };
    const problem = validateFeedback(input);
    if (problem) { setError(FEEDBACK_ERROR_TEXT[problem]); return; }
    setBusy(true);
    const result = await send({ kind: 'general', area, rating, comment: comment.trim() || null, actor });
    setBusy(false);
    if (!result.ok) { setError('Your feedback could not be saved. Please try again.'); return; }
    setDone(result.where);
  }

  return <Dialog title="Give feedback" open onClose={onClose}>
    {done ? <div className="stack feedback-done" role="status">
      <p className="feedback-thanks">Thank you! 🎉</p>
      <p>{done === 'cloud' ? 'Your feedback was saved.' : 'Your feedback was saved on this device only (this environment is not connected to the feedback database).'}</p>
      <div className="row"><Button variant="primary" onClick={onClose}>Done</Button></div>
    </div> : <form className="stack feedback-form" onSubmit={event => void submit(event)} noValidate>
      <p className="add-item-warning" role="note"><strong>No personal or company data.</strong> This is a synthetic demo. Please do not enter real names, links, email addresses or confidential information.</p>
      <div className="field"><label htmlFor="fb-area">What is your feedback about?</label><select id="fb-area" value={area} onChange={event => setArea(event.target.value as FeedbackArea)}>{FEEDBACK_AREAS.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}</select></div>
      <fieldset className="rating-group"><legend>How easy was it to use? (1 = very hard, 5 = very easy)</legend>
        <div className="rating-row">{[1, 2, 3, 4, 5].map(value => <label key={value} className="rating-pill" data-on={rating === value}><input type="radio" name="fb-rating" value={value} checked={rating === value} onChange={() => setRating(value)} /><span>{value}</span></label>)}</div>
      </fieldset>
      <div className="field"><label htmlFor="fb-comment">What worked, what confused you? (optional)</label><input id="fb-comment" value={comment} maxLength={COMMENT_MAX} onChange={event => setComment(event.target.value)} autoComplete="off" /></div>
      <p className="muted">{comment.length}/{COMMENT_MAX}</p>
      {error && <p role="alert" className="add-item-error">{error}</p>}
      <div className="row"><Button onClick={onClose}>Cancel</Button><Button variant="primary" type="submit" loading={busy}>Send feedback</Button></div>
    </form>}
  </Dialog>;
}
