import type { WorkItem } from '../../src/domain/work-items/canonical';
import { FACTORS, type FactorInputs, type FactorName, type Proof } from '../../src/domain/priority/factors';
export const TEST_CUTOFF='2026-12-16T17:00:00.000Z';
export const TEST_PROOF:Proof={source:'Synthetic Test',reference:'SC-12 synthetic calibration case',observedAt:'2026-12-16T16:00:00.000Z',revision:1};
export function numericFactors(values:readonly number[]):FactorInputs {
  if(values.length!==6) throw new Error('Six values required');
  return Object.fromEntries(FACTORS.map((name,index)=>[name,{kind:'verified',value:values[index],proof:TEST_PROOF}])) as FactorInputs;
}
export function withFactor(inputs:FactorInputs,name:FactorName,value:FactorInputs[FactorName]):FactorInputs { return {...inputs,[name]:value}; }
export function testItem(id:`DEMO-${number}`,deadline:WorkItem['deadline']={precision:'date',date:'2026-12-18'},owner:WorkItem['owner']='Maya Patel'):WorkItem {
  return {id,title:'Synthetic calibration item',owner,priority:'Low',score:{kind:'provisional',value:0},deadline,stage:'Test',activity:'active',lifecycleStatus:'unknown',blocker:{confirmed:false,description:null},sourceReferences:['Design Sample'],fixtureRevision:1};
}
