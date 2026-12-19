'use client';
import { useId, useRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type KeyboardEvent } from 'react';
export type Tone = 'critical' | 'high' | 'medium' | 'low' | 'success' | 'blocked' | 'warning';
export function Icon({ name, size = 20 }: { name: 'search' | 'spark' | 'menu' | 'alert' | 'check' | 'layers'; size?: number }) { const paths = { search: <><circle cx="11" cy="11" r="6" /><path d="m16 16 5 5" /></>, spark: <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Zm7 14 .6 2.4L22 19l-2.4.6L19 22l-.6-2.4L16 19l2.4-.6L19 16Z" />, menu: <path d="M4 6h16M4 12h16M4 18h16" />, alert: <><path d="M12 3 2 21h20L12 3Z" /><path d="M12 9v5m0 3v.1" /></>, check: <path d="m4 12 5 5L20 6" />, layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></> }; return <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>; }
export function Button({ variant = 'secondary', loading = false, children, disabled, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary'; loading?: boolean }) { return <button type="button" className={`button ${variant}`} disabled={disabled || loading} aria-busy={loading} {...props}>{loading ? <span role="status">Loading…</span> : children}</button>; }
export function IconButton({ label, children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) { return <button type="button" className="button" aria-label={label} {...props}>{children}</button>; }
export function Card({ title, children, bento = false, state = 'default' }: { title: string; children: ReactNode; bento?: boolean; state?: 'default' | 'selected' | 'blocked' }) { return <section className={`card ${bento ? 'bento' : ''} card-${state}`} aria-label={title}><h3>{title}</h3>{children}</section>; }
export function Badge({ tone, children }: { tone: Tone; children: ReactNode }) { return <span className={`badge ${tone}`}>{children}</span>; }
export function NumericBadge({ value, label }: { value: number; label: string }) { return <span className="badge mono" aria-label={`${label}: ${value}`}>{value} <span>{label}</span></span>; }
export function StatusDot({ tone, label }: { tone: Tone; label: string }) { return <span className="row"><span className={`status-dot ${tone}`} aria-hidden="true" />{label}</span>; }
export function EvidenceChip({ count }: { count: number }) { return <span className="badge low">{count} evidence {count === 1 ? 'source' : 'sources'}</span>; }
type Look = { skin: string; hair: string; shirt: string; bg: string; style: 'short' | 'bob' | 'long' | 'bun' | 'curly' | 'spiky'; glasses?: boolean; beard?: boolean };
// Fictional, code-drawn characters (no photos, no third-party assets): one distinct look per persona.
const LOOKS: Readonly<Record<string, Look>> = {
  'Jordan Taylor': { skin: '#C68642', hair: '#2B1B12', shirt: '#5200B5', bg: '#CDB8FF', style: 'short', beard: true },
  'Maya Patel': { skin: '#A9704F', hair: '#1A1A1A', shirt: '#FF6B8B', bg: '#FFD0DB', style: 'bob' },
  'Kenji Sato': { skin: '#F1C7A0', hair: '#111111', shirt: '#1F7A8C', bg: '#BFEFF5', style: 'spiky', glasses: true },
  'Marcus Chen': { skin: '#E8B98A', hair: '#222222', shirt: '#2E4057', bg: '#C9D6EA', style: 'short' },
  'Sara Al-Mansoor': { skin: '#D9A27C', hair: '#3B2314', shirt: '#9B5DE5', bg: '#E6D4FF', style: 'long' },
  'Elena Rostova': { skin: '#F4D3B5', hair: '#A0522D', shirt: '#2FBF71', bg: '#CFF5DF', style: 'bun' },
  'Devon Brooks': { skin: '#8D5524', hair: '#1A1209', shirt: '#F2C94C', bg: '#FFF0B8', style: 'curly', glasses: true },
};
function Hair({ look }: { look: Look }) {
  const c = look.hair;
  switch (look.style) {
    case 'bob': return <><path d="M16 34c0-14 7-20 16-20s16 6 16 20v10c0 2-3 3-5 1l-1-14H22l-1 14c-2 2-5 1-5-1z" fill={c} /><path d="M20 27c5-2 11-6 13-10 3 4 8 8 11 10-1-9-6-13-12-13s-11 4-12 13z" fill={c} /></>;
    case 'long': return <><path d="M15 36c0-15 7-22 17-22s17 7 17 22v16c0 2-4 3-6 0l-2-18H23l-2 18c-2 3-6 2-6 0z" fill={c} /><path d="M20 27c5-3 10-6 12-11 3 5 8 8 12 11-1-9-6-13-12-13s-11 4-12 13z" fill={c} /></>;
    case 'bun': return <><circle cx="32" cy="10" r="6" fill={c} /><path d="M19 28c0-9 5-14 13-14s13 5 13 14c-5-1-9-4-13-8-3 4-8 7-13 8z" fill={c} /></>;
    case 'curly': return <><circle cx="21" cy="22" r="6" fill={c} /><circle cx="28" cy="16" r="6" fill={c} /><circle cx="37" cy="16" r="6" fill={c} /><circle cx="44" cy="22" r="6" fill={c} /><circle cx="19" cy="30" r="4" fill={c} /><circle cx="45" cy="30" r="4" fill={c} /></>;
    case 'spiky': return <path d="M18 27l2-12 6 6 3-10 5 9 5-9 3 10 6-6 2 12c-5-3-9-5-14-5s-13 2-18 5z" fill={c} />;
    default: return <path d="M18 29c0-10 6-16 14-16s14 6 14 16c-4-3-9-6-14-6s-10 3-14 6z" fill={c} />;
  }
}
export function Avatar({ name }: { name: string }) {
  const look = LOOKS[name];
  const initials = name.split(' ').map(part => part[0]).slice(0, 2).join('').toUpperCase();
  if (!look) return <span className="avatar" role="img" aria-label={name}>{initials}</span>;
  const delay = `${(name.length * 370) % 4000}ms`;
  return <span className="avatar avatar-art" role="img" aria-label={name} style={{ background: look.bg, ['--blink-delay' as string]: delay }}>
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <path d="M8 64c0-13 10-19 24-19s24 6 24 19z" fill={look.shirt} />
      <rect x="27" y="38" width="10" height="9" rx="4" fill={look.skin} />
      <ellipse cx="32" cy="29" rx="13" ry="14.5" fill={look.skin} />
      <Hair look={look} />
      {look.beard && <path d="M20 31c0 11 6 15 12 15s12-4 12-15c-2 5-6 7-12 7s-10-2-12-7z" fill={look.hair} opacity=".92" />}
      <g className="avatar-eyes"><ellipse className="avatar-eye" cx="26.5" cy="30" rx="1.7" ry="2.2" fill="#1b1030" /><ellipse className="avatar-eye" cx="37.5" cy="30" rx="1.7" ry="2.2" fill="#1b1030" /></g>
      {look.glasses && <g fill="none" stroke="#1b1030" strokeWidth="1.4"><circle cx="26.5" cy="30" r="4.6" /><circle cx="37.5" cy="30" r="4.6" /><path d="M31 30h2" /></g>}
      <path d="M27.5 37.5c2.5 2.2 6.5 2.2 9 0" fill="none" stroke="#1b1030" strokeWidth="1.5" strokeLinecap="round" opacity={look.beard ? 0.0 : 1} />
      {look.beard && <path d="M28 38.5c2.5 1.6 5.5 1.6 8 0" fill="none" stroke="#f7e8d8" strokeWidth="1.3" strokeLinecap="round" />}
    </svg>
  </span>;
}
export function AvatarGroup({ names }: { names: string[] }) { return <div className="avatar-group" aria-label="Fictional team members">{names.map(name => <Avatar key={name} name={name} />)}</div>; }
export function Field({ label, error, id, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) { const generated = useId(); const fieldId = id ?? generated; return <div className="field"><label htmlFor={fieldId}>{label}</label><input {...props} id={fieldId} aria-invalid={Boolean(error)} aria-describedby={error ? `${fieldId}-error` : undefined} />{error && <span id={`${fieldId}-error`} role="alert">{error}</span>}</div>; }
export function SelectField({ label, children, id, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string; children: ReactNode }) { const generated = useId(); const fieldId = id ?? generated; return <div className="field"><label htmlFor={fieldId}>{label}</label><select {...props} id={fieldId}>{children}</select></div>; }
export function StatePanel({ kind, title, children }: { kind: 'empty' | 'error' | 'unavailable'; title: string; children: ReactNode }) { return <section className="card" role={kind === 'error' ? 'alert' : undefined} aria-label={title}><h3>{title}</h3><p>{children}</p></section>; }
export function Skeleton({ label }: { label: string }) { return <div role="status" aria-label={label} className="skeleton" />; }
export function RadarCompanion({ state }: { state: 'Scanning' | 'Focused' | 'Alert' | 'Calm' }) { return <div className="radar-stack"><div className={`radar radar-${state.toLowerCase()}`} role="img" aria-label={`Radar companion: ${state}`}><span className="radar-core" aria-hidden="true" /></div><span className="radar-label">{state}</span></div>; }
export function TeamPulseTile({ name, status, role, state = 'default' }: { name: string; status: string; role?: string; state?: 'default' | 'selected' | 'blocked' }) { return <Card title={name} state={state}>{role&&<p className="role-line">{role}</p>}<div className="row"><Avatar name={name} /><StatusDot tone={state === 'blocked' ? 'blocked' : 'success'} label={status} /></div></Card>; }
export function BriefingCard({ title, summary, unavailable = false }: { title: string; summary: string; unavailable?: boolean }) { return <Card title={title} bento><span className="eyebrow"><Icon name="spark" size={16} /> Advisory preview</span><p>{summary}</p>{unavailable && <Badge tone="warning">AI unavailable</Badge>}</Card>; }
export function PriorityCard({ title, summary, tone, illustrativeScore, criticalOverride = false, evidenceCount = 0 }: { title: string; summary: string; tone: Tone; illustrativeScore?: number; criticalOverride?: boolean; evidenceCount?: number }) { return <Card title={title}><div className="row"><Badge tone={tone}>{tone} priority</Badge>{criticalOverride && <Badge tone="critical">Critical override</Badge>}</div><p>{summary}</p><div className="row">{illustrativeScore !== undefined && <span className="score"><strong>{illustrativeScore}</strong><small>Illustrative score</small></span>}<EvidenceChip count={evidenceCount} /></div></Card>; }
export function BlockerCard({ title, summary, dependency }: { title: string; summary: string; dependency?: string }) { return <Card title={title} state="blocked"><Badge tone="blocked">Blocked</Badge><p>{summary}</p>{dependency && <p className="dependency">Depends on: {dependency}</p>}</Card>; }
export function Tabs({ labels, selected, onSelect, label = 'Preview tabs' }: { labels: string[]; selected: string; onSelect: (value: string) => void; label?: string }) { const id = useId(); const refs = useRef<Array<HTMLButtonElement | null>>([]); const key = (event: KeyboardEvent<HTMLButtonElement>, index: number) => { let next = index; if (event.key === 'ArrowRight') next = (index + 1) % labels.length; else if (event.key === 'ArrowLeft') next = (index - 1 + labels.length) % labels.length; else if (event.key === 'Home') next = 0; else if (event.key === 'End') next = labels.length - 1; else return; event.preventDefault(); onSelect(labels[next]); refs.current[next]?.focus(); }; return <><div role="tablist" aria-label={label} className="row">{labels.map((value, index) => <button key={value} ref={element => { refs.current[index] = element; }} id={`${id}-tab-${index}`} role="tab" aria-controls={`${id}-panel`} aria-selected={selected === value} tabIndex={selected === value ? 0 : -1} className="tab" onClick={() => onSelect(value)} onKeyDown={event => key(event, index)}>{value}</button>)}</div><div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${labels.indexOf(selected)}`} tabIndex={0}>{selected} presentation</div></>; }
export function FilterChip({ selected, onToggle, children }: { selected: boolean; onToggle: () => void; children: ReactNode }) { return <button type="button" className="chip" aria-pressed={selected} onClick={onToggle}>{children}</button>; }
export function Sidebar({ links }: { links: Array<{ href: string; label: string; active?: boolean }> }) { return <nav className="sidebar" aria-label="Preview sidebar">{links.map(link => <a key={link.href} href={link.href} aria-current={link.active ? 'page' : undefined}><Icon name={link.label === 'Buttons' ? 'layers' : 'menu'} size={18} />{link.label}</a>)}</nav>; }
