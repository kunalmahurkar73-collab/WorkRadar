import { describe, expect, it } from 'vitest';
import { CANONICAL_WORK_ITEMS, DELIVERY_OWNER_CANDIDATES, PERSONAS, SNAPSHOT_AT } from '../src/domain/work-items/canonical';
import { activeCount, blockedTeammateCount, categoryCounts, dueTodayCount, focusToday, immediateAttentionCount, isActive } from '../src/domain/work-items/selectors';
import { actorScope, evidenceForActor, itemForActor } from '../src/domain/work-items/scope';
import { EVIDENCE_FIXTURES } from '../src/adapters/synthetic/fixtures/evidence';
import { SYNTHETIC_ADAPTERS } from '../src/adapters/synthetic';
import { evidenceAtSnapshot, freshnessMs, KNOWN, UNKNOWN, validateEvidence } from '../src/domain/sources/evidence';
describe('canonical synthetic baseline',()=>{
  it('preserves exact six IDs, seven distinct personas and DC-13 without lifecycle invention',()=>{
    expect(CANONICAL_WORK_ITEMS.map(item=>item.id)).toEqual(['DEMO-402','DEMO-398','DEMO-391','DEMO-385','DEMO-374','DEMO-360']);
    expect(new Set(PERSONAS).size).toBe(7); expect(DELIVERY_OWNER_CANDIDATES).toHaveLength(6);
    expect(CANONICAL_WORK_ITEMS.every(item=>item.activity==='active' && item.lifecycleStatus==='unknown')).toBe(true);
    expect(CANONICAL_WORK_ITEMS[0].score).toEqual({kind:'override',value:null});
    expect(CANONICAL_WORK_ITEMS[2].score).toEqual({kind:'provisional',value:72});
    expect(CANONICAL_WORK_ITEMS.slice(3).every(item=>item.deadline.precision==='date')).toBe(true);
    expect(CANONICAL_WORK_ITEMS[5].sourceReferences).toEqual(['Design Sample']);
    expect(Object.isFrozen(CANONICAL_WORK_ITEMS[0].score)).toBe(true);
  });
  it('derives approved counts and respects inactive and unknown activity',()=>{
    expect(CANONICAL_WORK_ITEMS).toHaveLength(6); expect(activeCount(CANONICAL_WORK_ITEMS)).toBe(6);
    expect(categoryCounts(CANONICAL_WORK_ITEMS)).toEqual({Critical:2,High:1,Medium:2,Low:1});
    expect(immediateAttentionCount(CANONICAL_WORK_ITEMS)).toBe(2); expect(blockedTeammateCount(CANONICAL_WORK_ITEMS)).toBe(2);
    expect(dueTodayCount(CANONICAL_WORK_ITEMS,'2026-12-16')).toBe(2);
    const inactive={...CANONICAL_WORK_ITEMS[0],activity:'inactive' as const}; const unknown={...CANONICAL_WORK_ITEMS[1],activity:'unknown' as const};
    expect(isActive(inactive)).toBe(false); expect(isActive(unknown)).toBe(false);
    expect(activeCount([inactive,unknown])).toBe(0); expect(immediateAttentionCount([inactive,unknown])).toBe(0);
    expect([inactive,unknown].every(item=>item.lifecycleStatus==='unknown')).toBe(true);
  });
  it('requires approved ranking for Focus Today and caps at four eligible active records',()=>{
    expect(focusToday(CANONICAL_WORK_ITEMS,[])).toEqual([]);
    expect(focusToday(CANONICAL_WORK_ITEMS,CANONICAL_WORK_ITEMS.map(item=>item.id))).toHaveLength(4);
    const inactive={...CANONICAL_WORK_ITEMS[0],activity:'inactive' as const};
    expect(focusToday([inactive,...CANONICAL_WORK_ITEMS.slice(1)],['DEMO-402','DEMO-398']).map(item=>item.id)).toEqual(['DEMO-398']);
  });
});
describe('eight synthetic adapters',()=>{
  for (const adapter of SYNTHETIC_ADAPTERS) {
    it(`${adapter.source}: valid, empty, malformed, duplicate and stale`,()=>{
      const valid=adapter.read(); expect(valid.ok).toBe(true);
      expect(adapter.read([])).toEqual({ok:true,records:[]});
      expect(adapter.read([{}]).ok).toBe(false);
      if (!valid.ok || !valid.records.length) return;
      expect(adapter.read([valid.records[0],valid.records[0]]).ok).toBe(false);
      const stale=adapter.read([valid.records[0]],valid.records); expect(stale.ok).toBe(false);
      if (!stale.ok) expect(stale.errors[0].code).toBe('STALE_REVISION');
    });
  }
  it('maps exactly sixteen evidence entries (D80 added Slack and more mock data) and refuses invented upstream metadata',()=>{
    expect(EVIDENCE_FIXTURES).toHaveLength(16); expect(new Set(EVIDENCE_FIXTURES.map(row=>row.fixtureId)).size).toBe(16);
    expect(EVIDENCE_FIXTURES.every(row=>row.externalId.kind==='unknown' && row.externalVersion.kind==='unknown')).toBe(true);
    expect(SYNTHETIC_ADAPTERS.flatMap(adapter=>{const result=adapter.read();return result.ok?result.records:[]})).toHaveLength(16);
  });
  it('rejects source mismatch and dangling reference',()=>{
    const row=EVIDENCE_FIXTURES[0]; const validIds=new Set(CANONICAL_WORK_ITEMS.map(item=>item.id));
    const mismatch=validateEvidence([{...row,source:'Jira'}],'PagerDuty',validIds); expect(mismatch.ok).toBe(false);
    const dangling=validateEvidence([{...row,workItemId:'DEMO-999'}],'PagerDuty',validIds); expect(dangling.ok).toBe(false);
  });
});
describe('chronology and actor scope',()=>{
  it('excludes 09:12 from 09:00, includes exact cutoff, rejects unknown time',()=>{
    expect(evidenceAtSnapshot(EVIDENCE_FIXTURES,SNAPSHOT_AT).map(row=>row.fixtureId)).not.toContain('CONF-391');
    expect(evidenceAtSnapshot(EVIDENCE_FIXTURES,'2026-12-16T17:12:00.000Z').map(row=>row.fixtureId)).toContain('CONF-391');
    const base=EVIDENCE_FIXTURES[0]; const at={...base,documentedAt:KNOWN(SNAPSHOT_AT)}; const missing={...base,documentedAt:UNKNOWN};
    expect(evidenceAtSnapshot([at,missing],SNAPSHOT_AT)).toEqual([at]);
    expect(freshnessMs(base,SNAPSHOT_AT)).toBeGreaterThan(0); expect(freshnessMs(missing,SNAPSHOT_AT)).toBeNull();
  });
  it('limits contributor item, evidence and counts; rejects unknown direct lookup',()=>{
    expect(actorScope('Jordan Taylor').ok).toBe(true); expect(actorScope('stranger').ok).toBe(false);
    expect(itemForActor('Maya Patel','DEMO-402').ok).toBe(false);
    const maya=actorScope('Maya Patel'); expect(maya.ok&&maya.value.map(item=>item.id)).toEqual(['DEMO-360']);
    const evidence=evidenceForActor('Maya Patel',EVIDENCE_FIXTURES); expect(evidence.ok&&evidence.value.map(row=>row.fixtureId)).toEqual(['JIRA-360']);
    if(maya.ok) expect(immediateAttentionCount(maya.value)).toBe(0);
  });
});
