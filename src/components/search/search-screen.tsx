'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useDemoView } from '@/components/app-shell';
import { useDemoActions } from '@/components/demo-action-provider';
import { Avatar, Button, Field, SelectField, Skeleton, StatePanel } from '@/components/ui/primitives';
import { EVIDENCE_FIXTURES } from '@/adapters/synthetic/fixtures/evidence';
import { EMPTY_SEARCH_FILTERS, searchWorkItems, type SearchFilters } from '@/application/work-search';
import { routes } from '@/lib/routes';
import { actorScope } from '@/domain/work-items/scope';
import { PERSONA_ROLES, type WorkItem } from '@/domain/work-items/canonical';

function SearchSuggestions({items,onPick}:{items:readonly WorkItem[];onPick:(query:string)=>void}){
  const tries=['staging','checkout','OAuth','DEMO-402'];
  return <section className="search-suggest" aria-label="Search suggestions">
    <h2>Not sure what to type?</h2>
    <div className="suggest-chips">{tries.map(value=><button key={value} type="button" className="button" onClick={()=>onPick(value)}>{value}</button>)}</div>
    {items.length>0&&<><h3>Or browse your work</h3><ul className="browse-list">{items.map(item=><li key={item.id}><Avatar name={item.owner}/><Link href={routes.workItem(item.id)}><strong>{item.id}</strong> {item.title}</Link><small>{item.owner} · {PERSONA_ROLES[item.owner].title}</small></li>)}</ul></>}
  </section>;
}
export function SearchScreen({reviewState='ready'}:{reviewState?:'ready'|'loading'|'error'}){
  const {actor,searchQuery,setSearchQuery,searchFilters,setSearchFilters}=useDemoView(); const actions=useDemoActions();
  const [page,setPage]=useState(1);
  const result=searchWorkItems(actor,actions.items,EVIDENCE_FIXTURES,searchQuery,searchFilters,page);
  const options=searchWorkItems(actor,actions.items,EVIDENCE_FIXTURES,'',EMPTY_SEARCH_FILTERS);
  const change=(key:keyof SearchFilters,value:string)=>{setSearchFilters({...searchFilters,[key]:value});setPage(1);};
  const reset=()=>{setSearchQuery('');setSearchFilters(EMPTY_SEARCH_FILTERS);setPage(1);};
  if(!actions.ready)return <div className="app-page" role="status">Loading local demo state…</div>;
  return <div className="app-page search-page"><div className="page-heading"><div><p className="eyebrow">SYNTHETIC DEMO · WORK ITEMS ONLY</p><h1>Global Search</h1><p>Find permitted canonical work by ID or title. No live source is queried.</p></div><div className="snapshot-pill"><strong>16 December 2026 · 09:00 PST</strong><span>Historical synthetic snapshot · {actor}</span></div></div>
    <section className="search-panel" aria-label="Search canonical work items"><Field label="Search canonical work items" placeholder="Try DEMO-402, checkout or OAuth…" value={searchQuery} maxLength={201} onChange={event=>{setSearchQuery(event.target.value);setPage(1);}} error={!result.ok&&result.code==='INVALID_QUERY'?'Control characters are not allowed.':!result.ok&&result.code==='QUERY_TOO_LONG'?'Query must be 200 characters or fewer.':undefined}/><div className="search-filters"><SelectField label="Owner" value={searchFilters.owner} onChange={event=>change('owner',event.target.value)}><option value="">All permitted owners</option>{options.ok&&options.options.owners.map(value=><option key={value}>{value}</option>)}</SelectField><SelectField label="Synthetic source" value={searchFilters.source} onChange={event=>change('source',event.target.value)}><option value="">All permitted sources</option>{options.ok&&options.options.sources.map(value=><option key={value}>{value}</option>)}</SelectField><SelectField label="Lifecycle stage" value={searchFilters.stage} onChange={event=>change('stage',event.target.value)}><option value="">All permitted stages</option>{options.ok&&options.options.stages.map(value=><option key={value}>{value}</option>)}</SelectField><Button onClick={reset}>Clear search and filters</Button></div></section>
    {reviewState==='loading'?<section aria-label="Loading search"><h2>Loading synthetic search</h2><Skeleton label="Loading search results"/></section>:reviewState==='error'?<StatePanel kind="error" title="Search unavailable">The local presentation could not be shown. No external search service was contacted.</StatePanel>:!result.ok?<StatePanel kind="error" title="Search input unavailable">Correct the query to continue.</StatePanel>:!result.query?<><StatePanel kind="empty" title="Search permitted work">Enter a canonical ID or title. Results and filter options are scoped to this Demo view.</StatePanel><SearchSuggestions items={actorScope(actor,actions.items).ok?(actorScope(actor,actions.items) as {ok:true;value:readonly WorkItem[]}).value:[]} onPick={value=>{setSearchQuery(value);setPage(1);}}/></>:<section aria-label="Search results" className="search-results"><h2>Search results</h2><p role="status">{result.total} permitted {result.total===1?'item':'items'} found</p>{result.items.length?<><ol className="search-result-list">{result.items.map(item=><li key={item.id}><Link href={routes.workItem(item.id)}><strong>{item.title}</strong><span className="mono">{item.id}</span><small>{item.owner} · {item.stage}</small></Link></li>)}</ol><div className="row"><Button disabled={result.page<=1} onClick={()=>setPage(value=>value-1)}>Previous page</Button><span>Page {result.page} of {result.pages}</span><Button disabled={result.page>=result.pages} onClick={()=>setPage(value=>value+1)}>Next page</Button></div></>:<StatePanel kind="empty" title="No matching work items">Try another ID or title, or clear the filters.</StatePanel>}</section>}
  </div>;
}


