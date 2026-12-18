import { CANONICAL_WORK_ITEMS, PERSONAS, type Persona, type WorkItem } from './canonical';
import type { Evidence } from '../sources/evidence';
export type ScopeResult<T> = {ok:true; value:T} | {ok:false; code:'UNKNOWN_ACTOR'|'UNAUTHORIZED'};
export function actorScope(actor:string, items:readonly WorkItem[]=CANONICAL_WORK_ITEMS): ScopeResult<readonly WorkItem[]> {
  if (!PERSONAS.some(person=>person===actor)) return {ok:false,code:'UNKNOWN_ACTOR'};
  return {ok:true,value:actor==='Jordan Taylor'?items:items.filter(item=>item.owner===actor)};
}
export function itemForActor(actor:string,id:string,items:readonly WorkItem[]=CANONICAL_WORK_ITEMS): ScopeResult<WorkItem> {
  const scope=actorScope(actor,items); if (!scope.ok) return scope;
  const item=scope.value.find(candidate=>candidate.id===id);
  return item?{ok:true,value:item}:{ok:false,code:'UNAUTHORIZED'};
}
export function evidenceForActor(actor:string,evidence:readonly Evidence[],items:readonly WorkItem[]=CANONICAL_WORK_ITEMS): ScopeResult<readonly Evidence[]> {
  const scope=actorScope(actor,items); if (!scope.ok) return scope;
  const ids=new Set(scope.value.map(item=>item.id));
  return {ok:true,value:evidence.filter(row=>ids.has(row.workItemId as WorkItem['id']))};
}
export const eligibleDeliveryOwner = (actor:string): actor is Persona => actor!=='Jordan Taylor' && PERSONAS.some(person=>person===actor);
