import type { Source } from '../sources/evidence';

export const FACTORS = ['impact', 'deadline', 'blocker', 'lifecycle', 'escalation', 'age'] as const;
export type FactorName = (typeof FACTORS)[number];
export const WEIGHTS: Readonly<Record<FactorName, number>> = Object.freeze({impact:25,deadline:25,blocker:20,lifecycle:15,escalation:10,age:5});
export const BANDS: Readonly<Record<FactorName, readonly number[]>> = Object.freeze({
  impact:[0,25,50,75,100], deadline:[0,25,50,75,100], blocker:[0,25,50,75,100],
  lifecycle:[0,25,50,75,100], escalation:[0,50,100], age:[0,25,50,75,100],
});
export type PriorityCategory = 'Critical'|'High'|'Medium'|'Low';
export interface Proof { source: Source|'Canonical'|'Synthetic Test'; reference:string; observedAt:string; revision:number }
export type FactorInput =
  | {kind:'verified'; value:number; proof:Proof}
  | {kind:'absent'; proof:Proof}
  | {kind:'range'; lower:number; upper:number; proof:Proof}
  | {kind:'unknown'}
  | {kind:'conflict'; candidates: readonly Exclude<FactorInput,{kind:'conflict'}>[]}
  | {kind:'invalid'; reason:string};
export type FactorInputs = Readonly<Record<FactorName,FactorInput>>;
export type FactorResolution = {lower:number;upper:number;complete:boolean;state:'verified'|'absent'|'range'|'unknown'|'conflict'|'invalid'|'ineligible'};
export const UNKNOWN_FACTOR: FactorInput = Object.freeze({kind:'unknown'});
export const UNKNOWN_FACTORS: FactorInputs = Object.freeze(Object.fromEntries(FACTORS.map(name=>[name,UNKNOWN_FACTOR])) as Record<FactorName,FactorInput>);
export function roundHalfUpHundredths(hundredths:number):number { if(!Number.isInteger(hundredths)||hundredths<0||hundredths>10000) throw new RangeError('Score hundredths outside 0..10000'); return Math.floor((hundredths+50)/100); }
export function roundHalfUpDecimal(value:number):number { if(!Number.isFinite(value)||value<0||value>100) throw new RangeError('Score outside 0..100'); return Math.floor(value+0.5); }
export function category(score:number):PriorityCategory { if(!Number.isInteger(score)||score<0||score>100) throw new RangeError('Invalid rounded score'); return score>=80?'Critical':score>=60?'High':score>=40?'Medium':'Low'; }
const validBand=(name:FactorName,value:number)=>Number.isInteger(value)&&BANDS[name].includes(value);
function eligibleProof(proof:Proof,cutoff:string):boolean {
  return !!proof.reference && Number.isInteger(proof.revision) && proof.revision>0 &&
    typeof proof.observedAt==='string' && Number.isFinite(Date.parse(proof.observedAt)) &&
    Date.parse(proof.observedAt)<=Date.parse(cutoff) &&
    ['Jira','Azure DevOps','Outlook','Excel','GitHub','Confluence','PagerDuty','Slack','Canonical','Synthetic Test'].includes(proof.source);
}
export function resolveFactor(name:FactorName,input:FactorInput,cutoff:string):FactorResolution {
  if(!Number.isFinite(Date.parse(cutoff))) throw new Error('Invalid snapshot cutoff');
  if(input.kind==='unknown') return {lower:0,upper:100,complete:false,state:'unknown'};
  if(input.kind==='invalid') return {lower:0,upper:100,complete:false,state:'invalid'};
  if(input.kind==='conflict') {
    const comparable=input.candidates.filter(candidate=>{
      if(!('proof' in candidate)) return true;
      return !input.candidates.some(other=>'proof' in other && other.proof.source===candidate.proof.source && other.proof.reference===candidate.proof.reference && other.proof.revision>candidate.proof.revision);
    });
    if(comparable.length===1) return resolveFactor(name,comparable[0],cutoff);
    const resolved=comparable.map(candidate=>resolveFactor(name,candidate,cutoff)).filter(candidate=>candidate.state!=='ineligible'&&candidate.state!=='invalid');
    if(!resolved.length) return {lower:0,upper:100,complete:false,state:'conflict'};
    return {lower:Math.min(...resolved.map(value=>value.lower)),upper:Math.max(...resolved.map(value=>value.upper)),complete:false,state:'conflict'};
  }
  if(!eligibleProof(input.proof,cutoff)) return {lower:0,upper:100,complete:false,state:'ineligible'};
  if(input.kind==='absent') return {lower:0,upper:0,complete:true,state:'absent'};
  if(input.kind==='verified') {
    if(!validBand(name,input.value)) throw new RangeError(`Invalid ${name} factor band`);
    return {lower:input.value,upper:input.value,complete:true,state:'verified'};
  }
  if(!validBand(name,input.lower)||!validBand(name,input.upper)||input.lower>input.upper) throw new RangeError(`Invalid ${name} factor range`);
  return {lower:input.lower,upper:input.upper,complete:input.lower===input.upper,state:'range'};
}
export interface ScoreRange { kind:'score'; lowerHundredths:number; upperHundredths:number; roundedLower:number; roundedUpper:number; possibleCategories:readonly PriorityCategory[]; confirmedCategory:PriorityCategory|null; complete:boolean; coverageWeight:number; factors:Readonly<Record<FactorName,FactorResolution>> }
export function calculatePriority(inputs:FactorInputs,cutoff:string):ScoreRange {
  const factors=Object.fromEntries(FACTORS.map(name=>[name,resolveFactor(name,inputs[name],cutoff)])) as Record<FactorName,FactorResolution>;
  const lowerHundredths=FACTORS.reduce((sum,name)=>sum+factors[name].lower*WEIGHTS[name],0);
  const upperHundredths=FACTORS.reduce((sum,name)=>sum+factors[name].upper*WEIGHTS[name],0);
  const roundedLower=roundHalfUpHundredths(lowerHundredths),roundedUpper=roundHalfUpHundredths(upperHundredths);
  const categories:PriorityCategory[]=['Low','Medium','High','Critical'];
  const possibleCategories=categories.filter(label=>categories.indexOf(label)>=categories.indexOf(category(roundedLower))&&categories.indexOf(label)<=categories.indexOf(category(roundedUpper)));
  const complete=FACTORS.every(name=>factors[name].complete);
  return {kind:'score',lowerHundredths,upperHundredths,roundedLower,roundedUpper,possibleCategories,confirmedCategory:possibleCategories.length===1?possibleCategories[0]:null,complete,coverageWeight:FACTORS.reduce((sum,name)=>sum+(factors[name].complete?WEIGHTS[name]:0),0),factors};
}
