'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useDemoView } from '@/components/app-shell';
import { useDemoActions } from '@/components/demo-action-provider';
import { Dialog } from '@/components/ui/overlays';
import { Field } from '@/components/ui/primitives';
import { EVIDENCE_FIXTURES } from '@/adapters/synthetic/fixtures/evidence';
import { searchWorkItems, EMPTY_SEARCH_FILTERS } from '@/application/work-search';
import { routes } from '@/lib/routes';

export function SearchPalette({open,onClose}:{open:boolean;onClose:()=>void}) {
  const {actor,searchQuery,setSearchQuery}=useDemoView(); const actions=useDemoActions();
  const [selected,setSelected]=useState(0);
  const router=useRouter();
  const result=searchWorkItems(actor,actions.ready?actions.items:[],EVIDENCE_FIXTURES,searchQuery,EMPTY_SEARCH_FILTERS);
  const suggestions=result.ok?result.items.slice(0,5):[];
  const navigate=(id:string)=>{onClose();router.push(routes.workItem(id));};
  return <Dialog title="Global Search" open={open} onClose={onClose}>
    <div className="palette-body"><Field label="Search canonical work items" value={searchQuery} maxLength={201} onChange={event=>{setSearchQuery(event.target.value);setSelected(0);}} onKeyDown={event=>{if(event.key==='ArrowDown'&&suggestions.length){event.preventDefault();setSelected(value=>(value+1)%suggestions.length);}else if(event.key==='ArrowUp'&&suggestions.length){event.preventDefault();setSelected(value=>(value-1+suggestions.length)%suggestions.length);}else if(event.key==='Enter'&&suggestions[selected]){event.preventDefault();navigate(suggestions[selected].id);}}} error={!result.ok&&result.code==='INVALID_QUERY'?'Control characters are not allowed.':!result.ok&&result.code==='QUERY_TOO_LONG'?'Query must be 200 characters or fewer.':undefined}/>
    <p className="quiet">Exact ID, title prefix, then title substring. Only permitted synthetic work appears.</p>
    <div className="palette-results" role="status" aria-live="polite">{suggestions.length?`${suggestions.length} suggestions`:'No suggestions'}</div>
    {suggestions.length>0&&<ul className="palette-list" aria-label="Search suggestions">{suggestions.map((item,index)=><li key={item.id}><button type="button" className={index===selected?'palette-selected':''} onClick={()=>navigate(item.id)}>{item.id} · {item.title}</button></li>)}</ul>}
    <Link href={routes.search} onClick={onClose}>View all search results</Link></div>
  </Dialog>;
}

