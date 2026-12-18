import type { WorkItem } from '../domain/work-items/canonical';
import type { Evidence } from '../domain/sources/evidence';
import { evidenceAtSnapshot } from '../domain/sources/evidence';
import { evidenceForActor } from '../domain/work-items/scope';
import { blockedTeammates, confirmedBlockedItems, focusToday, immediateAttention, potentiallyCritical, rankedPriorityFeed, type PriorityProfile, type RankedWorkItem } from '../domain/priority/ranking';
import type { PriorityCategory } from '../domain/priority/factors';

export interface CategorySummary { category:PriorityCategory; confirmed:number; additionalPossible:number }
export interface DemoReadModel {
  actor:string; mode:'manager'|'contributor'; snapshot:string; ranked:readonly RankedWorkItem[];
  focus:readonly RankedWorkItem[]; attention:readonly RankedWorkItem[]; possibleCritical:readonly RankedWorkItem[];
  blocked:readonly RankedWorkItem[]; blockedOwners:readonly string[];
  categories:readonly CategorySummary[]; historicalEvidence:readonly Evidence[]; laterEvidence:readonly Evidence[];
}
export type DemoReadResult={ok:true;model:DemoReadModel}|{ok:false;code:'UNKNOWN_ACTOR'};
const CATEGORIES:readonly PriorityCategory[]=['Critical','High','Medium','Low'];
export function buildDemoReadModel(actor:string,items:readonly WorkItem[],profiles:Readonly<Record<string,PriorityProfile>>,evidence:readonly Evidence[],snapshot:string,personalSnoozedIds:ReadonlySet<string>=new Set(),localDoneIds:ReadonlySet<string>=new Set()):DemoReadResult {
  const ranked=rankedPriorityFeed(actor,items,profiles,snapshot);
  if(!ranked.ok) return {ok:false,code:'UNKNOWN_ACTOR'};
  const scopedEvidence=evidenceForActor(actor,evidence,items);
  if(!scopedEvidence.ok) return {ok:false,code:'UNKNOWN_ACTOR'};
  const visibleRanked=ranked.value.filter(row=>!localDoneIds.has(row.item.id));
  const categories=CATEGORIES.map(category=>({
    category,
    confirmed:visibleRanked.filter(row=>row.priority.kind==='override'?category==='Critical':row.priority.score.confirmedCategory===category).length,
    additionalPossible:visibleRanked.filter(row=>row.priority.kind==='calculated' && row.priority.score.confirmedCategory!==category && row.priority.score.possibleCategories.includes(category)).length,
  }));
  return {ok:true,model:{actor,mode:actor==='Jordan Taylor'?'manager':'contributor',snapshot,ranked:visibleRanked,focus:focusToday(visibleRanked,personalSnoozedIds),attention:immediateAttention(visibleRanked),possibleCritical:potentiallyCritical(visibleRanked),blocked:confirmedBlockedItems(visibleRanked),blockedOwners:blockedTeammates(visibleRanked),categories,historicalEvidence:evidenceAtSnapshot(scopedEvidence.value,snapshot),laterEvidence:scopedEvidence.value.filter(row=>row.documentedAt.kind==='known'&&Date.parse(row.documentedAt.value)>Date.parse(snapshot))}};
}
export interface FeedFilters {category:PriorityCategory|'All';owner:string;stage:string;source:string}
export const DEFAULT_FILTERS:FeedFilters={category:'All',owner:'All',stage:'All',source:'All'};
export function filterRanked(model:DemoReadModel,filters:FeedFilters,evidence:readonly Evidence[]):readonly RankedWorkItem[] {
  const sourceIds=new Set(evidence.filter(row=>filters.source==='All'||row.source===filters.source).map(row=>row.workItemId));
  return model.ranked.filter(row=>{
    if(filters.category!=='All') {
      const isConfirmed=row.priority.kind==='override'?filters.category==='Critical':row.priority.score.confirmedCategory===filters.category;
      const isPossible=row.priority.kind==='calculated'&&row.priority.score.confirmedCategory!==filters.category&&row.priority.score.possibleCategories.includes(filters.category);
      if(!isConfirmed&&!isPossible) return false;
    }
    return (filters.owner==='All'||row.item.owner===filters.owner) && (filters.stage==='All'||row.item.stage===filters.stage) && (filters.source==='All'||sourceIds.has(row.item.id)||(filters.source==='Design Sample'&&row.item.sourceReferences.includes('Design Sample')));
  });
}
