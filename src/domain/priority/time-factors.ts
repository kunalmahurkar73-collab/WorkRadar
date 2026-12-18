import type { Deadline } from '../work-items/canonical';

const HOUR=3_600_000, DAY=24*HOUR;
function instant(value:string):number { const parsed=Date.parse(value); if(!Number.isFinite(parsed)||!/(Z|[+-]\d{2}:\d{2})$/.test(value)) throw new Error('Explicit timezone required'); return parsed; }
function dateParts(value:string):[number,number,number] { if(!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('Invalid local date'); const [year,month,day]=value.split('-').map(Number); const date=new Date(Date.UTC(year,month-1,day)); if(date.getUTCFullYear()!==year||date.getUTCMonth()+1!==month||date.getUTCDate()!==day) throw new Error('Invalid local date'); return [year,month,day]; }
function localParts(at:number,timeZone:string):[number,number,number,number,number,number] {
  const parts=new Intl.DateTimeFormat('en-US',{timeZone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date(at));
  const field=(name:string)=>Number(parts.find(part=>part.type===name)?.value);
  return [field('year'),field('month'),field('day'),field('hour'),field('minute'),field('second')];
}
export function localMidnight(date:string,timeZone:string):number {
  const [year,month,day]=dateParts(date); const desired=Date.UTC(year,month-1,day);
  let guess=desired;
  for(let step=0;step<4;step++) { const [y,m,d,h,min,sec]=localParts(guess,timeZone); const shown=Date.UTC(y,m-1,d,h,min,sec); const next=guess+(desired-shown); if(next===guess) break; guess=next; }
  const [y,m,d,h,min,sec]=localParts(guess,timeZone);
  if(y!==year||m!==month||d!==day||h!==0||min!==0||sec!==0) throw new Error('Local midnight unavailable');
  return guess;
}
export function nextLocalDate(date:string):string { const [y,m,d]=dateParts(date); return new Date(Date.UTC(y,m-1,d+1)).toISOString().slice(0,10); }
export function urgencyAt(deadlineMs:number,referenceMs:number):number { const hours=(deadlineMs-referenceMs)/HOUR; return hours<=4?100:hours<=24?75:hours<=72?50:hours<=168?25:0; }
export function deadlineUrgency(deadline:Deadline|null|'none',reference:string,timeZone?:string):{lower:number;upper:number;state:'exact'|'date-range'|'absent'|'unknown'} {
  const ref=instant(reference); if(deadline===null) return {lower:0,upper:100,state:'unknown'};
  if(deadline==='none') return {lower:0,upper:0,state:'absent'};
  if(deadline.precision==='exact') return {lower:urgencyAt(instant(deadline.at),ref),upper:urgencyAt(instant(deadline.at),ref),state:'exact'};
  if(!timeZone) return {lower:0,upper:100,state:'unknown'};
  const start=localMidnight(deadline.date,timeZone),end=localMidnight(nextLocalDate(deadline.date),timeZone);
  return {lower:urgencyAt(end-1,ref),upper:urgencyAt(start,ref),state:'date-range'};
}
export function ageAt(createdMs:number,referenceMs:number):number { const days=(referenceMs-createdMs)/DAY; if(days<0) throw new RangeError('Future creation timestamp'); return days>=15?100:days>=8?75:days>=4?50:days>=1?25:0; }
export function workItemAge(created:{precision:'exact';at:string}|{precision:'date';date:string}|null,reference:string,timeZone?:string):{lower:number;upper:number;state:'exact'|'date-range'|'unknown'} {
  const ref=instant(reference); if(!created) return {lower:0,upper:100,state:'unknown'};
  if(created.precision==='exact') { const value=ageAt(instant(created.at),ref); return {lower:value,upper:value,state:'exact'}; }
  if(!timeZone) return {lower:0,upper:100,state:'unknown'};
  const start=localMidnight(created.date,timeZone),end=localMidnight(nextLocalDate(created.date),timeZone);
  if(start>ref) throw new RangeError('Future creation date');
  return {lower:ageAt(Math.min(end-1,ref),ref),upper:ageAt(start,ref),state:'date-range'};
}
export function localCalendarDate(at:string,timeZone:string):string { const [y,m,d]=localParts(instant(at),timeZone); return `${y.toString().padStart(4,'0')}-${m.toString().padStart(2,'0')}-${d.toString().padStart(2,'0')}`; }
