'use client';
import { useState } from 'react';
import Link from 'next/link';
import { routes } from '@/lib/routes';
import { useDemoView } from '@/components/app-shell';
import { useDemoActions } from '@/components/demo-action-provider';
import { localDoneIds, personalSnoozedIds } from '@/domain/demo-actions';
import { Badge, Button, FilterChip, SelectField, Skeleton, StatePanel } from '@/components/ui/primitives';
import { PriorityResultCard } from './priority-result-card';
import { SNAPSHOT_AT } from '@/domain/work-items/canonical';
import { CANONICAL_PRIORITY_PROFILES } from '@/domain/priority/canonical-profile';
import { EVIDENCE_FIXTURES } from '@/adapters/synthetic/fixtures/evidence';
import { buildDemoReadModel, DEFAULT_FILTERS, filterRanked, type FeedFilters } from '@/application/demo-read-model';
import type { PriorityCategory } from '@/domain/priority/factors';

const CATEGORIES:readonly PriorityCategory[]=['Critical','High','Medium','Low'];
const SOURCES=['Jira','Azure DevOps','Outlook','Excel','GitHub','Confluence','PagerDuty','Design Sample'] as const;
export function PriorityFeedScreen({reviewState='ready'}:{reviewState?:'ready'|'loading'|'empty'|'error'}) {
  const {actor}=useDemoView(); const actions=useDemoActions(); const snoozed=personalSnoozedIds(actions.state,actor,actions.now); const [filters,setFilters]=useState<FeedFilters>(DEFAULT_FILTERS);
  const result=buildDemoReadModel(actor,reviewState==='empty'?[]:actions.items,CANONICAL_PRIORITY_PROFILES,reviewState==='empty'?[]:EVIDENCE_FIXTURES,SNAPSHOT_AT,snoozed,localDoneIds(actions.state));
  if(!actions.ready)return <div className="app-page" role="status">Loading local demo state…</div>;
  if(!result.ok) return <StatePanel kind="error" title="Demo view unavailable">Choose one of the approved fictional personas.</StatePanel>;
  const model=result.model; const visible=filterRanked(model,filters,[...model.historicalEvidence,...model.laterEvidence]).filter(row=>!snoozed.has(row.item.id));
  const set=<K extends keyof FeedFilters>(key:K,value:FeedFilters[K])=>setFilters(current=>({...current,[key]:value}));
  const owners=[...new Set(model.ranked.map(row=>row.item.owner))]; const stages=[...new Set(model.ranked.map(row=>row.item.stage))];
  return <div className="app-page feed-page"><div className="page-heading"><div><p className="eyebrow">SYNTHETIC DEMO · CALIBRATED PRIORITIES</p><h1>Ranked Priority Workspace</h1><p>Evidence-supported ranges and verified overrides, scoped to {actor}.</p></div><div className="snapshot-pill"><strong>16 December 2026 · 09:00 PST</strong><span>{model.mode==='manager'?'Manager demo view':'Contributor demo view'} · Historical snapshot</span></div></div>
    {reviewState==='error'?<StatePanel kind="error" title="Priority feed unavailable">The synthetic view could not be displayed. Reload to retry; no live source was contacted.</StatePanel>:reviewState==='loading'?<section aria-label="Loading priority feed"><h2>Loading priorities</h2><Skeleton label="Loading ranked cards"/><Skeleton label="Loading ranked cards"/></section>:<>
    <section aria-label="Priority category summaries"><div className="category-grid">{model.categories.map(summary=><div key={summary.category} className={`category-tile cat-${summary.category.toLowerCase()}`}><span>{summary.category}</span><strong>{summary.confirmed} confirmed</strong><small>+{summary.additionalPossible} additional possible</small></div>)}</div><p className="count-note">Possible counts overlap across categories and must not be added together.</p></section>
    <section className="filter-panel" aria-label="Priority filters"><div className="filter-chips"><FilterChip selected={filters.category==='All'} onToggle={()=>set('category','All')}>All ({model.ranked.length})</FilterChip>{CATEGORIES.map(category=><FilterChip key={category} selected={filters.category===category} onToggle={()=>set('category',category)}>{category}</FilterChip>)}</div><div className="filter-fields"><SelectField label="Owner" value={filters.owner} onChange={event=>set('owner',event.target.value)}><option value="All">All permitted owners</option>{owners.map(owner=><option key={owner}>{owner}</option>)}</SelectField><SelectField label="Stage" value={filters.stage} onChange={event=>set('stage',event.target.value)}><option value="All">All stages</option>{stages.map(stage=><option key={stage}>{stage}</option>)}</SelectField><SelectField label="Synthetic source" value={filters.source} onChange={event=>set('source',event.target.value)}><option value="All">All sources</option>{SOURCES.map(source=><option key={source}>{source}</option>)}</SelectField><Button onClick={()=>setFilters(DEFAULT_FILTERS)}>Clear filters</Button></div></section>
    {model.attention.some(row=>snoozed.has(row.item.id))&&<section className="snoozed-escalation" aria-label="Critical escalation remains visible"><h2>Critical escalation remains visible</h2><p>Personal Snooze hides ordinary feed placement only.</p>{model.attention.filter(row=>snoozed.has(row.item.id)).map(row=><p key={row.item.id}><Link href={routes.workItem(row.item.id)}>{row.item.id} · {row.item.title}</Link></p>)}</section>}<div className="feed-grid"><section aria-label="Ranked work items"><div className="section-heading"><div><h2>Priority Feed</h2><p>{visible.length} of {model.ranked.length} eligible active items · Calibrated order</p></div><Badge tone="low">Browser-local demo</Badge></div>{visible.length?<div className="work-list">{visible.map(row=><PriorityResultCard key={row.item.id} row={row} evidence={model.historicalEvidence} laterEvidence={model.laterEvidence}/>)}</div>:<StatePanel kind="empty" title={model.ranked.length?'No priorities match these filters':'No work in this demo view'}>{model.ranked.length?'Clear the presentation filters or wait for a personal Snooze to expire.':'No eligible active synthetic items are available.'}</StatePanel>}</section><aside aria-label="Evidence and scoring context"><div className="context-card"><h2>How to read this feed</h2><p><Badge tone="critical">Critical Override</Badge> Verified historical incident; no numeric score.</p><p><Badge tone="warning">Possibly Critical</Badge> Upper bound reaches Critical, but the lower bound does not confirm it.</p><p>Ranges are possible priority scores from incomplete evidence, not AI confidence, completion percentages or performance ratings.</p><p className="quiet">Evidence IDs and times are synthetic design references. Upstream IDs, versions and live freshness are unknown.</p>{model.laterEvidence.length>0&&<p className="quiet">Later activity after 09:00: {model.laterEvidence.map(row=>row.fixtureId).join(' · ')}. Excluded from this historical ranking.</p>}</div></aside></div></>}
  </div>;
}




