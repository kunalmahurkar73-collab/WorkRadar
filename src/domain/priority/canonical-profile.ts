import { CANONICAL_WORK_ITEMS, SNAPSHOT_AT, type WorkItem } from '../work-items/canonical';
import { UNKNOWN_FACTOR, type FactorInput, type FactorInputs, type Proof } from './factors';
import { deadlineUrgency } from './time-factors';
import type { PriorityProfile } from './ranking';

const BASELINE_PROOF:Proof=Object.freeze({source:'Canonical',reference:'Approved synthetic baseline at 2026-12-16 09:00 PST',observedAt:SNAPSHOT_AT,revision:1});
function deadlineInput(item:WorkItem):FactorInput {
  const result=deadlineUrgency(item.deadline,SNAPSHOT_AT,'America/Los_Angeles');
  return result.lower===result.upper?{kind:'verified',value:result.lower,proof:BASELINE_PROOF}:{kind:'range',lower:result.lower,upper:result.upper,proof:BASELINE_PROOF};
}
export function canonicalProfile(item:WorkItem):PriorityProfile {
  const explicitlyNoBlocker=['DEMO-391','DEMO-385','DEMO-360'].includes(item.id);
  const factors:FactorInputs={impact:UNKNOWN_FACTOR,deadline:deadlineInput(item),blocker:explicitlyNoBlocker?{kind:'absent',proof:BASELINE_PROOF}:UNKNOWN_FACTOR,lifecycle:UNKNOWN_FACTOR,escalation:UNKNOWN_FACTOR,age:UNKNOWN_FACTOR};
  return {factors,historicalD71Override:item.id==='DEMO-402'};
}
export const CANONICAL_PRIORITY_PROFILES:Readonly<Record<string,PriorityProfile>>=Object.freeze(Object.fromEntries(CANONICAL_WORK_ITEMS.map(item=>[item.id,canonicalProfile(item)])));
