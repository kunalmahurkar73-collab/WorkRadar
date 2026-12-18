import type { WorkItem } from '../work-items/canonical';
import { actorScope, type ScopeResult } from '../work-items/scope';
import { calculatePriority, type FactorInputs, type ScoreRange } from './factors';
import { evaluateIncidentOverride, historicalCanonicalOverride, type IncidentVerification } from './override';
import { localCalendarDate } from './time-factors';

export interface PriorityProfile { factors:FactorInputs; incident?:IncidentVerification|null; historicalD71Override?:boolean }
export type CalculatedPriority = {kind:'override';category:'Critical';score:null;range:null} | {kind:'calculated';score:ScoreRange};
export interface RankedWorkItem {item:WorkItem;priority:CalculatedPriority;overrideRevalidation:boolean}
export function evaluateWorkItem(item:WorkItem,profile:PriorityProfile,cutoff:string):RankedWorkItem {
  const incident=evaluateIncidentOverride(profile.incident??null,item.id,cutoff);
  if(historicalCanonicalOverride(item.id,cutoff,!!profile.historicalD71Override)||incident.kind==='valid') return {item,priority:{kind:'override',category:'Critical',score:null,range:null},overrideRevalidation:false};
  return {item,priority:{kind:'calculated',score:calculatePriority(profile.factors,cutoff)},overrideRevalidation:!!profile.incident && incident.kind==='revalidation' || !!profile.historicalD71Override};
}
function dueKey(item:WorkItem):{date:string;precision:number;instant:number} {
  if(!item.deadline) return {date:'9999-99-99',precision:2,instant:Infinity};
  if(item.deadline.precision==='date') return {date:item.deadline.date,precision:1,instant:Infinity};
  return {date:localCalendarDate(item.deadline.at,'America/Los_Angeles'),precision:0,instant:Date.parse(item.deadline.at)};
}
export function compareRanked(a:RankedWorkItem,b:RankedWorkItem):number {
  if(a.priority.kind!==b.priority.kind) return a.priority.kind==='override'?-1:1;
  if(a.priority.kind==='calculated'&&b.priority.kind==='calculated') {
    const lower=b.priority.score.roundedLower-a.priority.score.roundedLower;
    if(lower) return lower;
    const upper=b.priority.score.roundedUpper-a.priority.score.roundedUpper;
    if(upper) return upper;
  }
  const dueA=dueKey(a.item),dueB=dueKey(b.item);
  return dueA.date.localeCompare(dueB.date)||dueA.precision-dueB.precision||dueA.instant-dueB.instant||a.item.id.localeCompare(b.item.id);
}
export function rankedPriorityFeed(actor:string,items:readonly WorkItem[],profiles:Readonly<Record<string,PriorityProfile>>,cutoff:string):ScopeResult<readonly RankedWorkItem[]> {
  const scoped=actorScope(actor,items); if(!scoped.ok) return scoped;
  const ranked=scoped.value.filter(item=>item.activity==='active').map(item=>evaluateWorkItem(item,profiles[item.id]??{factors:missingFactors()},cutoff));
  return {ok:true,value:ranked.sort(compareRanked)};
}
function missingFactors():FactorInputs { return {impact:{kind:'unknown'},deadline:{kind:'unknown'},blocker:{kind:'unknown'},lifecycle:{kind:'unknown'},escalation:{kind:'unknown'},age:{kind:'unknown'}}; }
export function rankedItemForActor(actor:string,id:string,items:readonly WorkItem[],profiles:Readonly<Record<string,PriorityProfile>>,cutoff:string):ScopeResult<RankedWorkItem> {
  const result=rankedPriorityFeed(actor,items,profiles,cutoff); if(!result.ok) return result;
  const item=result.value.find(row=>row.item.id===id); return item?{ok:true,value:item}:{ok:false,code:'UNAUTHORIZED'};
}
// Approved (18 Dec 2026, decision 4): a personal Snooze hides non-Critical items only; Critical override items stay visible.
export const focusToday=(ranked:readonly RankedWorkItem[],personalSnoozedIds:ReadonlySet<string>=new Set()):readonly RankedWorkItem[]=>ranked.filter(row=>row.priority.kind==='override'||!personalSnoozedIds.has(row.item.id)).slice(0,4);
export const immediateAttention=(ranked:readonly RankedWorkItem[]):readonly RankedWorkItem[]=>ranked.filter(row=>row.item.activity==='active'&&(row.priority.kind==='override'||row.priority.score.roundedLower>=80));
export const potentiallyCritical=(ranked:readonly RankedWorkItem[]):readonly RankedWorkItem[]=>ranked.filter(row=>row.priority.kind==='calculated'&&row.priority.score.roundedLower<80&&row.priority.score.roundedUpper>=80);
export const overrideRevalidations=(ranked:readonly RankedWorkItem[]):readonly RankedWorkItem[]=>ranked.filter(row=>row.overrideRevalidation);
export const confirmedBlockedItems=(ranked:readonly RankedWorkItem[]):readonly RankedWorkItem[]=>ranked.filter(row=>row.item.activity==='active'&&row.item.blocker.confirmed);
export const blockedTeammates=(ranked:readonly RankedWorkItem[]):readonly string[]=>[...new Set(confirmedBlockedItems(ranked).map(row=>row.item.owner))];
