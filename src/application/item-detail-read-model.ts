import type { WorkItem } from '../domain/work-items/canonical';
import { itemForActor, evidenceForActor } from '../domain/work-items/scope';
import { evaluateWorkItem, type PriorityProfile, type RankedWorkItem } from '../domain/priority/ranking';
import { evidenceAtSnapshot, type Evidence } from '../domain/sources/evidence';

export interface ItemDetailModel { row:RankedWorkItem;historical:readonly Evidence[];later:readonly Evidence[];snapshot:string }
export type ItemDetailResult={ok:true;model:ItemDetailModel}|{ok:false;code:'UNAVAILABLE'};
export function itemDetailForActor(actor:string,id:string,items:readonly WorkItem[],profiles:Readonly<Record<string,PriorityProfile>>,evidence:readonly Evidence[],snapshot:string):ItemDetailResult {
  if(!/^DEMO-\d+$/.test(id))return {ok:false,code:'UNAVAILABLE'};
  const item=itemForActor(actor,id,items);if(!item.ok)return {ok:false,code:'UNAVAILABLE'};
  const ranked=evaluateWorkItem(item.value,profiles[id]??{factors:{impact:{kind:'unknown'},deadline:{kind:'unknown'},blocker:{kind:'unknown'},lifecycle:{kind:'unknown'},escalation:{kind:'unknown'},age:{kind:'unknown'}}},snapshot);
  const scoped=evidenceForActor(actor,evidence,items);if(!scoped.ok)return {ok:false,code:'UNAVAILABLE'};
  const linked=scoped.value.filter(row=>row.workItemId===item.value.id);
  const historical=evidenceAtSnapshot(linked,snapshot);
  const later=linked.filter(row=>row.documentedAt.kind==='known'&&Date.parse(row.documentedAt.value)>Date.parse(snapshot));
  return {ok:true,model:{row:ranked,historical,later,snapshot}};
}
