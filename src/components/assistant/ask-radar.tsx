'use client';
import { useFeedback } from '@/components/feedback/use-feedback';
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useDemoView } from '@/components/app-shell';
import { useDemoActions } from '@/components/demo-action-provider';
import { Badge, Icon } from '@/components/ui/primitives';
import { buildDemoReadModel } from '@/application/demo-read-model';
import { answerQuestion, STARTER_QUESTIONS, type AssistantLink } from '@/application/radar-assistant';
import { localDoneIds, personalSnoozedIds } from '@/domain/demo-actions';
import { SNAPSHOT_AT } from '@/domain/work-items/canonical';
import { EVIDENCE_FIXTURES } from '@/adapters/synthetic/fixtures/evidence';
import { routes } from '@/lib/routes';

// Simulated assistant (D77): answers come from deterministic code over the actor-scoped synthetic read model.
// It is always labelled as simulated, never calls a model and never changes rankings or records.
interface Message { readonly id: number; readonly role: 'user' | 'radar'; readonly words: readonly string[]; readonly shown: number; readonly links: readonly AssistantLink[] }
const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Thumbs() {
  const send = useFeedback();
  const [vote, setVote] = useState<'answer_helpful' | 'answer_unhelpful' | null>(null);
  const { actor } = useDemoView();
  async function cast(kind: 'answer_helpful' | 'answer_unhelpful') { if (vote) return; setVote(kind); const result = await send({ kind, area: 'ask_radar', rating: null, comment: null, actor }); if (!result.ok) setVote(null); }
  return <div className="thumbs" role="group" aria-label="Was this answer helpful?">{vote ? <span role="status">Thanks for the feedback</span> : <><button type="button" onClick={() => void cast('answer_helpful')} aria-label="Helpful answer">👍</button><button type="button" onClick={() => void cast('answer_unhelpful')} aria-label="Not helpful answer">👎</button></>}</div>;
}
export function AskRadar() {
  // Remount per demo view so a conversation never carries answers across actors (scope isolation).
  const { actor } = useDemoView();
  return <AskRadarPanel key={actor} />;
}

function AskRadarPanel() {
  const { actor } = useDemoView();
  const actions = useDemoActions();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<readonly Message[]>([]);
  const [thinking, setThinking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState('');
  const [suggestions, setSuggestions] = useState<readonly string[]>(STARTER_QUESTIONS);
  const nextId = useRef(1);
  const timers = useRef<{ delay?: ReturnType<typeof setTimeout>; stream?: ReturnType<typeof setInterval> }>({});
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);

  const context = useMemo(() => {
    const snoozed = personalSnoozedIds(actions.state, actor, actions.now);
    const done = localDoneIds(actions.state);
    const result = buildDemoReadModel(actor, actions.items, actions.profiles, EVIDENCE_FIXTURES, SNAPSHOT_AT, snoozed, done);
    return result.ok ? { actor, model: result.model, localDone: done, snoozed } : null;
  }, [actor, actions.items, actions.profiles, actions.state, actions.now]);

  const stopTimers = useCallback(() => { clearTimeout(timers.current.delay); clearInterval(timers.current.stream); timers.current = {}; }, []);
  useEffect(() => stopTimers, [stopTimers]);
  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [messages, thinking]);

  const send = useCallback((raw: string) => {
    const question = raw.trim();
    if (!question || busy || !context) return;
    setDraft('');
    setBusy(true);
    setMessages(current => [...current, { id: nextId.current++, role: 'user', words: [question], shown: 1, links: [] }]);
    setThinking(true);
    const instant = reduced();
    timers.current.delay = setTimeout(() => {
      const reply = answerQuestion(question, context);
      const words = reply.text.split(' ');
      const id = nextId.current++;
      setThinking(false);
      if (instant) {
        setMessages(current => [...current, { id, role: 'radar', words, shown: words.length, links: reply.links }]);
        setSuggestions(reply.suggestions);
        setBusy(false);
        return;
      }
      setMessages(current => [...current, { id, role: 'radar', words, shown: 0, links: reply.links }]);
      let shown = 0;
      timers.current.stream = setInterval(() => {
        shown = Math.min(shown + 2, words.length);
        const visible = shown;
        setMessages(current => current.map(message => (message.id === id ? { ...message, shown: visible } : message)));
        if (shown >= words.length) { clearInterval(timers.current.stream); setSuggestions(reply.suggestions); setBusy(false); }
      }, 32);
    }, instant ? 0 : 520 + Math.min(question.length * 9, 640));
  }, [busy, context]);

  const close = () => { setOpen(false); fabRef.current?.focus(); };
  return (
    <>
      {open && (
        <aside className="radar-chat" aria-label="Ask Radar assistant" onKeyDown={event => { if (event.key === 'Escape') close(); }}>
          <div className="radar-chat-head">
            <span className="radar-avatar" aria-hidden="true"><span className="radar-core" /></span>
            <h2>Ask Radar</h2>
            <Badge tone="warning">Simulated AI</Badge>
            <button type="button" className="button" aria-label="Close Ask Radar" onClick={close}>Close</button>
          </div>
          <div className="radar-chat-log" ref={logRef} role="log" aria-live="polite" aria-label="Conversation with Radar">
            {messages.length === 0 && <div className="msg bot">Hey {actor.split(' ')[0]}! I&apos;m Radar, a simulated assistant for this synthetic demo. Ask me about priorities, blockers, owners, deadlines or the evidence behind any item.</div>}
            {messages.map(message => {
              const text = message.words.slice(0, message.shown).join(' ');
              const streaming = message.role === 'radar' && message.shown < message.words.length;
              return (
                <div key={message.id} className={`msg ${message.role === 'user' ? 'user' : 'bot'}`}>
                  {text}{streaming && <span className="cursor" aria-hidden="true" />}
                  {message.role === 'radar' && !streaming && <Thumbs />}
                  {message.role === 'radar' && !streaming && message.links.length > 0 && (
                    <div className="msg-links" aria-label="Related work items">{message.links.map((link, index) => <Link key={link.id} href={routes.workItem(link.id)} style={{ ['--i' as string]: index }}>{link.label}</Link>)}</div>
                  )}
                </div>
              );
            })}
            {thinking && <div className="thinking" role="status"><i /><i /><i /><span>Radar is scanning the 09:00 snapshot…</span></div>}
          </div>
          {!busy && <div className="radar-chips" aria-label="Suggested questions">{suggestions.map((suggestion, index) => <button key={suggestion} type="button" style={{ ['--i' as string]: index }} onClick={() => send(suggestion)}>{suggestion}</button>)}</div>}
          <form className="radar-form" onSubmit={event => { event.preventDefault(); send(draft); }}>
            <input ref={inputRef} value={draft} onChange={event => setDraft(event.target.value)} placeholder="Ask about this demo…" aria-label="Ask Radar a question" maxLength={200} autoComplete="off" />
            <button type="submit" className="button primary" disabled={busy || !draft.trim()}>Send</button>
          </form>
          <p className="radar-chat-foot">Simulated assistant · answers are generated from synthetic demo data · no AI model is called.</p>
        </aside>
      )}
      <button ref={fabRef} type="button" className="radar-fab" aria-label="Ask Radar" aria-expanded={open} onClick={() => setOpen(current => !current)}>
        {!open && <span className="radar-fab-label" aria-hidden="true">Ask Radar</span>}
        <span className="radar-fab-inner"><Icon name="spark" size={28} /></span>
      </button>
    </>
  );
}
