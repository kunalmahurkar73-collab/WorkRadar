import { describe,expect,it } from 'vitest';
import { BANDS, FACTORS, WEIGHTS, calculatePriority, category, resolveFactor, roundHalfUpDecimal, type FactorInputs } from '../src/domain/priority/factors';
import { deadlineUrgency, localMidnight, workItemAge } from '../src/domain/priority/time-factors';
import { evaluateIncidentOverride, historicalCanonicalOverride, type IncidentVerification } from '../src/domain/priority/override';
import { blockerFactor, escalationFactor } from '../src/domain/priority/evidence-factors';
import { CANONICAL_WORK_ITEMS, SNAPSHOT_AT } from '../src/domain/work-items/canonical';
import { CANONICAL_PRIORITY_PROFILES } from '../src/domain/priority/canonical-profile';
import { blockedTeammates, confirmedBlockedItems, evaluateWorkItem, focusToday, immediateAttention, overrideRevalidations, potentiallyCritical, rankedItemForActor, rankedPriorityFeed, type PriorityProfile } from '../src/domain/priority/ranking';
import { EVIDENCE_FIXTURES } from '../src/adapters/synthetic/fixtures/evidence';
import { evidenceAtSnapshot } from '../src/domain/sources/evidence';
import { TEST_CUTOFF, TEST_PROOF, numericFactors, testItem, withFactor } from './support/priority-fixtures';

describe('SC-01 to SC-08 calibrated factors',()=>{
  it('uses exactly six approved weights and factor bands',()=>{
    expect(FACTORS).toEqual(['impact','deadline','blocker','lifecycle','escalation','age']);
    expect(FACTORS.reduce((sum,name)=>sum+WEIGHTS[name],0)).toBe(100);
    expect(BANDS.escalation).toEqual([0,50,100]);
  });
  it.each([
    [[50,50,50,50,50,50],5000,50,'Medium'],
    [[75,100,75,50,50,25],7250,73,'High'],
    [[0,0,0,0,0,0],0,0,'Low'],
    [[100,100,100,100,100,100],10000,100,'Critical'],
  ] as const)('calculates weighted exact arithmetic for %j',(values,raw,rounded,label)=>{
    const result=calculatePriority(numericFactors(values),TEST_CUTOFF);
    expect(result.lowerHundredths).toBe(raw);expect(result.upperHundredths).toBe(raw);
    expect(result.roundedLower).toBe(rounded);expect(result.confirmedCategory).toBe(label);expect(result.complete).toBe(true);
  });
  it.each([[39.49,39,'Low'],[39.5,40,'Medium'],[59.49,59,'Medium'],[59.5,60,'High'],[79.49,79,'High'],[79.5,80,'Critical']] as const)('rounds %s once to %s %s',(raw,rounded,label)=>{
    expect(roundHalfUpDecimal(raw)).toBe(rounded);expect(category(rounded)).toBe(label);
  });
  it('preserves unknown lower and upper bounds and incomplete evidence',()=>{
    const base=numericFactors([50,50,50,50,50,50]);
    const result=calculatePriority(withFactor(base,'impact',{kind:'unknown'}),TEST_CUTOFF);
    expect([result.lowerHundredths,result.upperHundredths,result.roundedLower,result.roundedUpper]).toEqual([3750,6250,38,63]);
    expect(result.complete).toBe(false);expect(result.confirmedCategory).toBeNull();
    const unknown=calculatePriority(Object.fromEntries(FACTORS.map(name=>[name,{kind:'unknown'}])) as FactorInputs,TEST_CUTOFF);
    expect([unknown.roundedLower,unknown.roundedUpper]).toEqual([0,100]);expect(unknown.confirmedCategory).toBeNull();
    const zero=calculatePriority(withFactor(base,'impact',{kind:'absent',proof:TEST_PROOF}),TEST_CUTOFF);
    expect(zero.upperHundredths).toBe(3750);expect(zero.complete).toBe(true);
  });
  it('retains a same-category incomplete range and rejects invalid bands',()=>{
    const base=numericFactors([50,50,50,50,50,50]);
    const result=calculatePriority(withFactor(base,'age',{kind:'unknown'}),TEST_CUTOFF);
    expect(result.complete).toBe(false);expect(result.confirmedCategory).toBe('Medium');
    expect(()=>calculatePriority(withFactor(base,'escalation',{kind:'verified',value:25,proof:TEST_PROOF}),TEST_CUTOFF)).toThrow();
    expect(()=>calculatePriority(withFactor(base,'impact',{kind:'verified',value:125,proof:TEST_PROOF}),TEST_CUTOFF)).toThrow();
  });
  it('retains conflicting ranges, ignores stale comparable revision and future evidence',()=>{
    const base=numericFactors([50,50,50,50,50,50]);
    const conflict=withFactor(base,'impact',{kind:'conflict',candidates:[{kind:'verified',value:25,proof:TEST_PROOF},{kind:'verified',value:75,proof:{...TEST_PROOF,source:'Jira'}}]});
    expect(calculatePriority(conflict,TEST_CUTOFF).factors.impact).toMatchObject({lower:25,upper:75,state:'conflict'});
    const revised=withFactor(base,'impact',{kind:'conflict',candidates:[{kind:'verified',value:25,proof:TEST_PROOF},{kind:'verified',value:75,proof:{...TEST_PROOF,revision:2}}]});
    expect(calculatePriority(revised,TEST_CUTOFF).factors.impact).toMatchObject({lower:75,upper:75,state:'verified'});
    const future=resolveFactor('impact',{kind:'verified',value:100,proof:{...TEST_PROOF,observedAt:'2026-12-16T17:01:00.000Z'}},TEST_CUTOFF);
    expect(future).toMatchObject({lower:0,upper:100,state:'ineligible'});
    expect(resolveFactor('impact',{kind:'invalid',reason:'Malformed'},TEST_CUTOFF).state).toBe('invalid');
  });
});
describe('SC-02 and SC-06 temporal boundaries',()=>{
  const ref='2026-12-16T17:00:00.000Z';
  it.each([[4,100],[24,75],[72,50],[168,25],[4+1/3600,75],[24+1/3600,50],[72+1/3600,25],[168+1/3600,0]] as const)('uses exact deadline boundary %s hours',(hours,expected)=>{
    expect(deadlineUrgency({precision:'exact',at:new Date(Date.parse(ref)+hours*3_600_000).toISOString()},ref).lower).toBe(expected);
  });
  it('handles overdue, date-only uncertainty and missing time zone',()=>{
    expect(deadlineUrgency({precision:'exact',at:'2026-12-16T16:00:00.000Z'},ref).lower).toBe(100);
    expect(deadlineUrgency({precision:'date',date:'2026-12-16'},ref,'America/Los_Angeles')).toMatchObject({lower:75,upper:100});
    expect(deadlineUrgency({precision:'date',date:'2026-12-18'},ref,'America/Los_Angeles')).toMatchObject({lower:50,upper:50});
    expect(deadlineUrgency('none',ref)).toMatchObject({lower:0,upper:0,state:'absent'});
    expect(deadlineUrgency(null,ref)).toMatchObject({lower:0,upper:100,state:'unknown'});
    expect(deadlineUrgency({precision:'date',date:'2026-12-18'},ref).state).toBe('unknown');
    expect(()=>deadlineUrgency({precision:'exact',at:'2026-12-18T12:00:00'},ref)).toThrow();
  });
  it('uses local day boundaries across DST',()=>{
    expect((localMidnight('2026-03-09','America/Los_Angeles')-localMidnight('2026-03-08','America/Los_Angeles'))/3_600_000).toBe(23);
    expect((localMidnight('2026-11-02','America/Los_Angeles')-localMidnight('2026-11-01','America/Los_Angeles'))/3_600_000).toBe(25);
  });
  it.each([[1,25],[4,50],[8,75],[15,100]] as const)('uses exact age boundary %s days',(days,expected)=>{
    expect(workItemAge({precision:'exact',at:new Date(Date.parse(ref)-days*86_400_000).toISOString()},ref).lower).toBe(expected);
    expect(workItemAge({precision:'exact',at:new Date(Date.parse(ref)-days*86_400_000+1).toISOString()},ref).lower).toBeLessThan(expected);
  });
  it('keeps missing age unknown and rejects future creation',()=>{
    expect(workItemAge(null,ref).state).toBe('unknown');
    expect(()=>workItemAge({precision:'exact',at:'2026-12-16T17:00:01.000Z'},ref)).toThrow();
    expect(workItemAge({precision:'date',date:'2026-12-16'},ref,'America/Los_Angeles')).toMatchObject({lower:0,upper:0});
  });
});
describe('SC-03, SC-09 to SC-12 override, blockers and ranking',()=>{
  const incident:IncidentVerification={source:'PagerDuty',incidentReference:'TEST-1',linkedWorkItemId:'DEMO-900',severity:'critical',verifiedAt:'2026-12-16T16:00:00.000Z',linkConfirmed:true};
  it('separates incoming blockers from outgoing dependencies, risk and duration',()=>{
    const signal={direction:'incoming' as const,confirmed:true,severity:'critical-path' as const,proof:TEST_PROOF,durationMinutes:180};
    expect(blockerFactor(signal)).toMatchObject({kind:'verified',value:75});
    expect(blockerFactor({...signal,durationMinutes:1})).toMatchObject({kind:'verified',value:75});
    expect(blockerFactor({...signal,direction:'outgoing'}).kind).toBe('unknown');
    expect(blockerFactor({...signal,direction:'possible-risk',confirmed:false}).kind).toBe('unknown');
    expect(blockerFactor(null,TEST_PROOF).kind).toBe('absent');
  });
  it('requires active escalation confirmation and revalidates at exactly 24 hours',()=>{
    const signal={kind:'manager' as const,active:true,confirmedAt:'2026-12-16T16:00:00.000Z',proof:TEST_PROOF};
    expect(escalationFactor(signal,TEST_CUTOFF)).toMatchObject({kind:'verified',value:50});
    expect(escalationFactor({...signal,kind:'critical'},TEST_CUTOFF)).toMatchObject({kind:'verified',value:100});
    expect(escalationFactor({...signal,kind:'signoff-request'},TEST_CUTOFF).kind).toBe('unknown');
    expect(escalationFactor({...signal,confirmedAt:null},TEST_CUTOFF).kind).toBe('unknown');
    expect(escalationFactor(signal,'2026-12-17T16:00:00.000Z').kind).toBe('unknown');
    expect(escalationFactor({...signal,expiresAt:TEST_CUTOFF},TEST_CUTOFF).kind).toBe('unknown');
    expect(escalationFactor({...signal,active:false,resolvedAt:'2026-12-16T16:30:00.000Z',resolutionProof:TEST_PROOF},TEST_CUTOFF).kind).toBe('absent');
  });
  it('requires verified authoritative critical linked incident and expiry',()=>{
    expect(evaluateIncidentOverride(incident,'DEMO-900',TEST_CUTOFF).kind).toBe('valid');
    expect(evaluateIncidentOverride({...incident,source:'Jira'},'DEMO-900',TEST_CUTOFF).kind).toBe('revalidation');
    expect(evaluateIncidentOverride({...incident,severity:'noncritical'},'DEMO-900',TEST_CUTOFF).kind).toBe('revalidation');
    expect(evaluateIncidentOverride({...incident,linkConfirmed:false},'DEMO-900',TEST_CUTOFF).kind).toBe('revalidation');
    expect(evaluateIncidentOverride({...incident,resolvedAt:'2026-12-16T16:30:00.000Z'},'DEMO-900',TEST_CUTOFF).kind).toBe('revalidation');
    expect(evaluateIncidentOverride({...incident,withdrawnAt:'2026-12-16T16:30:00.000Z'},'DEMO-900',TEST_CUTOFF).kind).toBe('revalidation');
    expect(evaluateIncidentOverride({...incident,verifiedAt:null},'DEMO-900',TEST_CUTOFF).kind).toBe('revalidation');
    expect(evaluateIncidentOverride({...incident,incidentReference:''},'DEMO-900',TEST_CUTOFF).kind).toBe('revalidation');
    expect(evaluateIncidentOverride(incident,'DEMO-900','2026-12-17T16:00:00.000Z').kind).toBe('revalidation');
    expect(evaluateIncidentOverride({...incident,expiresAt:TEST_CUTOFF},'DEMO-900',TEST_CUTOFF).kind).toBe('revalidation');
  });
  it('keeps D71 historical override without a score and excludes 09:12 evidence',()=>{
    expect(historicalCanonicalOverride('DEMO-402',SNAPSHOT_AT,true)).toBe(true);
    expect(historicalCanonicalOverride('DEMO-402','2026-12-16T17:01:00.000Z',true)).toBe(false);
    const result=evaluateWorkItem(CANONICAL_WORK_ITEMS[0],CANONICAL_PRIORITY_PROFILES['DEMO-402'],SNAPSHOT_AT);
    expect(result.priority).toEqual({kind:'override',category:'Critical',score:null,range:null});
    expect(evidenceAtSnapshot(EVIDENCE_FIXTURES,SNAPSHOT_AT).map(e=>e.fixtureId)).not.toContain('CONF-391');
  });
  it('derives canonical ranges without reverse engineering provisional scores',()=>{
    const result=rankedPriorityFeed('Jordan Taylor',CANONICAL_WORK_ITEMS,CANONICAL_PRIORITY_PROFILES,SNAPSHOT_AT);
    expect(result.ok).toBe(true);if(!result.ok)return;
    const byId=Object.fromEntries(result.value.map(row=>[row.item.id,row]));
    expect(byId['DEMO-402'].priority.kind).toBe('override');
    expect(byId['DEMO-398'].priority.kind).toBe('calculated');
    if(byId['DEMO-398'].priority.kind==='calculated') expect([byId['DEMO-398'].priority.score.lowerHundredths,byId['DEMO-398'].priority.score.upperHundredths]).toEqual([1875,9375]);
    const expected:Record<string,[number,number]>={'DEMO-398':[1875,9375],'DEMO-374':[1250,8750],'DEMO-391':[1250,6750],'DEMO-385':[1250,6750],'DEMO-360':[625,6125]};
    for(const [id,bounds] of Object.entries(expected)) {const priority=byId[id].priority;expect(priority.kind).toBe('calculated');if(priority.kind==='calculated')expect([priority.score.lowerHundredths,priority.score.upperHundredths]).toEqual(bounds);}
    expect(result.value.map(row=>row.item.id)).toEqual(['DEMO-402','DEMO-398','DEMO-374','DEMO-391','DEMO-385','DEMO-360']);
    expect(immediateAttention(result.value).map(row=>row.item.id)).toEqual(['DEMO-402']);
    expect(potentiallyCritical(result.value).map(row=>row.item.id)).toEqual(['DEMO-398','DEMO-374']);
    expect(focusToday(result.value).map(row=>row.item.id)).toEqual(['DEMO-402','DEMO-398','DEMO-374','DEMO-391']);
    expect(confirmedBlockedItems(result.value).map(row=>row.item.id)).toEqual(['DEMO-398','DEMO-374']);
    expect(blockedTeammates(result.value)).toEqual(['Marcus Chen','Devon Brooks']);
  });
  it('sorts override, lower/upper, deadlines and ID independent of input order',()=>{
    const score=(values:readonly number[]):PriorityProfile=>({factors:numericFactors(values)});
    const items=[testItem('DEMO-901'),testItem('DEMO-902'),testItem('DEMO-903')];
    const profiles:Record<string,PriorityProfile>={
      'DEMO-901':score([100,100,100,0,100,0]),
      'DEMO-902':{factors:withFactor(numericFactors([50,50,50,50,50,50]),'impact',{kind:'unknown'})},
      'DEMO-903':score([50,50,50,50,50,50]),
    };
    const one=rankedPriorityFeed('Jordan Taylor',items,profiles,TEST_CUTOFF),two=rankedPriorityFeed('Jordan Taylor',[...items].reverse(),profiles,TEST_CUTOFF);
    expect(one.ok&&one.value.map(row=>row.item.id)).toEqual(['DEMO-901','DEMO-903','DEMO-902']);
    expect(two).toEqual(one);
  });
  it('breaks equal lower bounds by upper bound and keeps unknown evidence below supported lower bounds',()=>{
    const base=numericFactors([50,50,50,50,50,50]);
    const profiles:Record<string,PriorityProfile>={
      'DEMO-910':{factors:withFactor(base,'impact',{kind:'range',lower:50,upper:100,proof:TEST_PROOF})},
      'DEMO-911':{factors:withFactor(base,'impact',{kind:'range',lower:50,upper:75,proof:TEST_PROOF})},
      'DEMO-912':{factors:Object.fromEntries(FACTORS.map(name=>[name,{kind:'unknown'}])) as FactorInputs},
    };
    const result=rankedPriorityFeed('Jordan Taylor',[testItem('DEMO-912'),testItem('DEMO-911'),testItem('DEMO-910')],profiles,TEST_CUTOFF);
    expect(result.ok&&result.value.map(row=>row.item.id)).toEqual(['DEMO-910','DEMO-911','DEMO-912']);
    if(result.ok) expect(potentiallyCritical(result.value).map(row=>row.item.id)).toContain('DEMO-912');
  });
  it('orders multiple valid overrides by due date without creating scores',()=>{
    const first=testItem('DEMO-920',{precision:'date',date:'2026-12-19'});
    const second=testItem('DEMO-921',{precision:'exact',at:'2026-12-18T20:00:00.000Z'});
    const incidentFor=(id:string):IncidentVerification=>({...incident,linkedWorkItemId:id});
    const profiles:Record<string,PriorityProfile>={
      'DEMO-920':{factors:numericFactors([0,0,0,0,0,0]),incident:incidentFor('DEMO-920')},
      'DEMO-921':{factors:numericFactors([0,0,0,0,0,0]),incident:incidentFor('DEMO-921')},
    };
    const result=rankedPriorityFeed('Jordan Taylor',[first,second],profiles,TEST_CUTOFF);
    expect(result.ok&&result.value.map(row=>row.item.id)).toEqual(['DEMO-921','DEMO-920']);
    if(result.ok) expect(result.value.every(row=>row.priority.kind==='override'&&row.priority.score===null)).toBe(true);
  });
  it('places unknown deadlines after known ones and reports expired override revalidation',()=>{
    const known=testItem('DEMO-930');
    const missing={...testItem('DEMO-931'),deadline:null as unknown as typeof known.deadline};
    const profile:PriorityProfile={factors:numericFactors([50,50,50,50,50,50])};
    const result=rankedPriorityFeed('Jordan Taylor',[missing,known],{'DEMO-930':profile,'DEMO-931':profile},TEST_CUTOFF);
    expect(result.ok&&result.value.map(row=>row.item.id)).toEqual(['DEMO-930','DEMO-931']);
    const expired=evaluateWorkItem(testItem('DEMO-932'),{...profile,incident:{...incident,linkedWorkItemId:'DEMO-932',verifiedAt:'2026-12-15T17:00:00.000Z'}},TEST_CUTOFF);
    expect(expired.overrideRevalidation).toBe(true);expect(expired.priority.kind).toBe('calculated');
  });
  it('uses exact-time precision then instant then stable ID and excludes inactive/unknown',()=>{
    const items=[testItem('DEMO-905',{precision:'date',date:'2026-12-18'}),testItem('DEMO-904',{precision:'exact',at:'2026-12-18T20:00:00.000Z'}),testItem('DEMO-906',{precision:'exact',at:'2026-12-18T18:00:00.000Z'}),testItem('DEMO-907',{precision:'date',date:'2026-12-18'}),{...testItem('DEMO-908'),activity:'inactive' as const},{...testItem('DEMO-909'),activity:'unknown' as const}];
    const profile={factors:numericFactors([50,50,50,50,50,50])};const profiles=Object.fromEntries(items.map(item=>[item.id,profile]));
    const result=rankedPriorityFeed('Jordan Taylor',items,profiles,TEST_CUTOFF);
    expect(result.ok&&result.value.map(row=>row.item.id)).toEqual(['DEMO-906','DEMO-904','DEMO-905','DEMO-907']);
  });
  it('scopes actors, rejects direct ID access and does not leak personal snooze into team attention',()=>{
    const result=rankedPriorityFeed('Maya Patel',CANONICAL_WORK_ITEMS,CANONICAL_PRIORITY_PROFILES,SNAPSHOT_AT);
    expect(result.ok&&result.value.map(row=>row.item.id)).toEqual(['DEMO-360']);
    expect(rankedItemForActor('Maya Patel','DEMO-402',CANONICAL_WORK_ITEMS,CANONICAL_PRIORITY_PROFILES,SNAPSHOT_AT).ok).toBe(false);
    const team=rankedPriorityFeed('Jordan Taylor',CANONICAL_WORK_ITEMS,CANONICAL_PRIORITY_PROFILES,SNAPSHOT_AT);
    if(!team.ok)return;expect(focusToday(team.value,new Set(['DEMO-402'])).map(row=>row.item.id)).toContain('DEMO-402');expect(focusToday(team.value,new Set(['DEMO-398'])).map(row=>row.item.id)).not.toContain('DEMO-398');
    expect(immediateAttention(team.value).map(row=>row.item.id)).toContain('DEMO-402');
    expect(overrideRevalidations(team.value)).toEqual([]);
  });
});
