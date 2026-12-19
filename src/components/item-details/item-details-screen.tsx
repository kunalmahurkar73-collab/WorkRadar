'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useDemoView } from '@/components/app-shell';
import { useDemoActions } from '@/components/demo-action-provider';
import { ActionPanel } from './action-panel';
import { Avatar, Badge, Button, StatePanel } from '@/components/ui/primitives';
import { EvidenceInspector } from './evidence-inspector';
import { itemDetailForActor } from '@/application/item-detail-read-model';
import { PERSONA_ROLES, SNAPSHOT_AT } from '@/domain/work-items/canonical';
import { EVIDENCE_FIXTURES } from '@/adapters/synthetic/fixtures/evidence';
import { routes } from '@/lib/routes';

export function ItemDetailsScreen({id}:{id:string}){
  const {actor}=useDemoView(); const actions=useDemoActions();
  const [inspectorOpen,setInspectorOpen]=useState(false);
  const result=itemDetailForActor(actor,id,actions.items,actions.profiles,EVIDENCE_FIXTURES,SNAPSHOT_AT);
  if(!actions.ready)return <div className="app-page detail-page" role="status">Loading local demo state…</div>;
  if(!result.ok)return <div className="app-page detail-page"><h1>Work Item Details</h1><StatePanel kind="unavailable" title="Work item unavailable">This item is unavailable in the current Demo view.</StatePanel><Link href={routes.priority}>Back to Priority Feed</Link></div>;
  const model=result.model,item=model.row.item,priority=model.row.priority;
  const due=item.deadline.precision==='exact'?new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'}).format(new Date(item.deadline.at)):`${item.deadline.date} · date only; time unknown`;
  return <div className="app-page detail-page"><div className="page-heading"><div><p className="eyebrow">SYNTHETIC DEMO · HISTORICAL ITEM</p><h1>Work Item Details</h1><p>{item.id} · {item.title}</p></div><div className="snapshot-pill"><strong>16 December 2026 · 09:00 PST</strong><span>{actor} · Historical synthetic snapshot</span></div></div><div className="detail-grid"><section className="detail-hero"><p className="mono">{item.id}</p><h2>{item.title}</h2><div className="row"><Badge tone={priority.kind==='override'?'critical':'warning'}>{priority.kind==='override'?'Critical Override':'Priority uncertain'}</Badge>{item.blocker.confirmed&&<Badge tone="blocked">Confirmed incoming blocker</Badge>}</div><div className="glance" aria-label="At a glance"><span className="glance-item"><Avatar name={item.owner}/><span><small>Owner</small><strong>{item.owner}</strong><em>{PERSONA_ROLES[item.owner].title}</em></span></span><span className="glance-item"><small>Due</small><strong>{due}</strong></span><span className="glance-item" data-blocked={item.blocker.confirmed}><small>Blocker</small><strong>{item.blocker.confirmed?item.blocker.description:'None confirmed'}</strong></span></div><p className="detail-score">{priority.kind==='override'?'No numerical priority score assigned':`Possible priority score range ${priority.score.roundedLower}–${priority.score.roundedUpper}`}</p><p>{priority.kind==='override'?'Verified historical critical incident.':priority.score.complete?'Complete factor evidence.':'Incomplete factor evidence; range is not a probability or exact score.'}</p></section><ActionPanel item={item}/><section className="detail-facts" aria-label="Canonical work-item fields"><h2>Canonical work context</h2><dl><div><dt>Owner</dt><dd>{item.owner}</dd></div><div><dt>Activity classification</dt><dd>{item.activity}</dd></div><div><dt>Detailed lifecycle status</dt><dd>{item.lifecycleStatus}</dd></div><div><dt>Lifecycle stage</dt><dd>{item.stage}</dd></div><div><dt>Deadline</dt><dd>{due}</dd></div><div><dt>Incoming blocker</dt><dd>{item.blocker.confirmed?item.blocker.description:'No confirmed incoming blocker; further information may be unknown.'}</dd></div><div><dt>Outgoing dependency</dt><dd>{item.id==='DEMO-402'?'Blocks the release train; owner is not confirmed blocked.':'No documented outgoing dependency in the canonical fixture.'}</dd></div></dl></section><section className="detail-evidence" aria-label="Evidence overview"><h2>Evidence and provenance</h2><p>Snapshot evidence: {model.historical.length} · Later activity: {model.later.length}</p><p>Canonical source references: {item.sourceReferences.join(' · ')}</p><p className="quiet">Documented synthetic evidence times are not verified upstream occurrence times. Upstream IDs, versions and freshness remain unknown.</p><Button onClick={()=>setInspectorOpen(true)}>Inspect evidence</Button></section></div><p><Link href={routes.priority}>Back to Priority Feed</Link></p><EvidenceInspector key={`${actor}:${item.id}`} model={model} open={inspectorOpen} onClose={()=>setInspectorOpen(false)}/></div>;
}


