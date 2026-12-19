import { DELIVERY_OWNER_CANDIDATES, PERSONAS, SNAPSHOT_AT, type Persona, type WorkItem } from './canonical';
import { UNKNOWN_FACTOR, type FactorInputs, type Proof } from '../priority/factors';
import { deadlineUrgency } from '../priority/time-factors';
import type { PriorityProfile } from '../priority/ranking';

// D79: user-added items are made-up demo items only (D66). They are scored by the same deterministic rules.
export const MAX_CUSTOM_ITEMS = 20;
export const DUE_MIN = '2026-12-16';
export const DUE_MAX = '2027-03-31';
export const IMPACT_CHOICES = [{value:null,label:'Not sure'},{value:25,label:'Low'},{value:50,label:'Medium'},{value:75,label:'High'},{value:100,label:'Very high'}] as const;
const SAFE_CHARS = /^[A-Za-z0-9 .,'&:/#()_-]+$/;
const LINKISH = /https?:|www\./i;
export const SAFE_TEXT = { test:(value:string)=>SAFE_CHARS.test(value)&&!LINKISH.test(value) };
export interface CustomItemInput { title:string; owner:Persona; dueDate:string; impact:25|50|75|100|null; blocked:boolean; blockerNote:string|null }
export interface CustomItemRecord extends CustomItemInput { id:`DEMO-${number}` }
export type CustomItemError = 'TITLE'|'OWNER'|'DUE'|'IMPACT'|'NOTE';
export function allowedOwners(actor:string):readonly Persona[] { return actor==='Jordan Taylor'?DELIVERY_OWNER_CANDIDATES:PERSONAS.filter(person=>person===actor); }
export function validateCustomItem(input:CustomItemInput, actor:string):CustomItemError|null {
  const title=input.title.trim();
  if(title.length<3||title.length>80||!SAFE_TEXT.test(title)||!/[A-Za-z0-9]/.test(title))return 'TITLE';
  if(!allowedOwners(actor).includes(input.owner))return 'OWNER';
  if(!/^\d{4}-\d{2}-\d{2}$/.test(input.dueDate)||Number.isNaN(Date.parse(input.dueDate))||input.dueDate<DUE_MIN||input.dueDate>DUE_MAX)return 'DUE';
  if(input.impact!==null&&![25,50,75,100].includes(input.impact))return 'IMPACT';
  if(input.blocked&&input.blockerNote){const note=input.blockerNote.trim();if(note.length>80||!SAFE_TEXT.test(note))return 'NOTE';}
  return null;
}
export const CUSTOM_ERROR_TEXT:Readonly<Record<CustomItemError,string>>={TITLE:'Enter a title of 3 to 80 characters using letters, numbers and basic punctuation only.',OWNER:'Choose an owner you are allowed to assign.',DUE:'Choose a due date between 16 Dec 2026 and 31 Mar 2027.',IMPACT:'Choose a valid impact.',NOTE:'Blocker note: up to 80 characters, letters, numbers and basic punctuation only.'};
export function customItemToWorkItem(record:CustomItemRecord):WorkItem {
  return {id:record.id,title:record.title,owner:record.owner,priority:'Medium',score:{kind:'provisional',value:0},deadline:{precision:'date',date:record.dueDate},stage:'Triage',activity:'active',lifecycleStatus:'unknown',blocker:{confirmed:record.blocked,description:record.blocked?(record.blockerNote?.trim()||'Blocked (added by you)'):null},sourceReferences:['User Added'],fixtureRevision:1};
}
const PROOF:Proof=Object.freeze({source:'Canonical',reference:'User-added synthetic item',observedAt:SNAPSHOT_AT,revision:1});
export function customItemProfile(record:CustomItemRecord):PriorityProfile {
  const deadline=deadlineUrgency({precision:'date',date:record.dueDate},SNAPSHOT_AT,'America/Los_Angeles');
  const factors:FactorInputs={
    impact:record.impact===null?UNKNOWN_FACTOR:{kind:'verified',value:record.impact,proof:PROOF},
    deadline:deadline.lower===deadline.upper?{kind:'verified',value:deadline.lower,proof:PROOF}:{kind:'range',lower:deadline.lower,upper:deadline.upper,proof:PROOF},
    blocker:record.blocked?{kind:'verified',value:75,proof:PROOF}:{kind:'absent',proof:PROOF},
    lifecycle:UNKNOWN_FACTOR,escalation:UNKNOWN_FACTOR,age:UNKNOWN_FACTOR,
  };
  return {factors};
}
