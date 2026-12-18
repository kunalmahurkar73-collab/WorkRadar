import type { WorkItem } from '../domain/work-items/canonical';
import { actorScope } from '../domain/work-items/scope';
import type { Evidence } from '../domain/sources/evidence';

export interface SearchFilters { owner:string; source:string; stage:string }
export const EMPTY_SEARCH_FILTERS:SearchFilters={owner:'',source:'',stage:''};
export interface SearchOptions {owners:readonly string[];sources:readonly string[];stages:readonly string[]}
export type SearchResult={ok:true;items:readonly WorkItem[];total:number;page:number;pages:number;options:SearchOptions;query:string}|{ok:false;code:'UNKNOWN_ACTOR'|'INVALID_QUERY'|'QUERY_TOO_LONG'};
const PAGE_SIZE=25;
const invalidControl=/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
export function searchWorkItems(actor:string,items:readonly WorkItem[],evidence:readonly Evidence[],input:string,filters:SearchFilters=EMPTY_SEARCH_FILTERS,requestedPage=1):SearchResult {
  const scoped=actorScope(actor,items);if(!scoped.ok)return {ok:false,code:'UNKNOWN_ACTOR'};
  if(invalidControl.test(input))return {ok:false,code:'INVALID_QUERY'};
  if(input.length>200)return {ok:false,code:'QUERY_TOO_LONG'};
  const query=input.trim();
  const permitted=scoped.value;
  const allowedIds=new Set(permitted.map(item=>item.id));
  const sources=new Map<string,Set<string>>();
  for(const item of permitted)if(item.sourceReferences.includes('Design Sample'))sources.set(item.id,new Set(['Design Sample']));
  for(const row of evidence)if(allowedIds.has(row.workItemId as WorkItem['id'])){const set=sources.get(row.workItemId)??new Set<string>();set.add(row.source);sources.set(row.workItemId,set);}
  const options={owners:[...new Set(permitted.map(item=>item.owner))].sort(),sources:[...new Set([...sources.values()].flatMap(set=>[...set]))].sort(),stages:[...new Set(permitted.map(item=>item.stage))].sort()};
  if(!query)return {ok:true,items:[],total:0,page:1,pages:0,options,query};
  const needle=query.toLocaleLowerCase('en-US');
  const rank=(item:WorkItem)=>item.id.toLocaleLowerCase('en-US')===needle?0:item.title.toLocaleLowerCase('en-US').startsWith(needle)?1:item.title.toLocaleLowerCase('en-US').includes(needle)?2:3;
  const matches=permitted.filter(item=>rank(item)<3&&(filters.owner===''||item.owner===filters.owner)&&(filters.stage===''||item.stage===filters.stage)&&(filters.source===''||sources.get(item.id)?.has(filters.source))).sort((a,b)=>rank(a)-rank(b)||a.id.localeCompare(b.id));
  const pages=Math.ceil(matches.length/PAGE_SIZE);
  const page=pages?Math.min(Math.max(1,Number.isFinite(requestedPage)?Math.trunc(requestedPage):1),pages):1;
  return {ok:true,items:matches.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE),total:matches.length,page,pages,options,query};
}
