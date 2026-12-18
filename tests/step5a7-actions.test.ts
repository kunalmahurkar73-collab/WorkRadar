import { describe,expect,it } from 'vitest';
import { CANONICAL_WORK_ITEMS } from '../src/domain/work-items/canonical';
import { applyAction,canAct,effectiveWorkItems,freshDemoState,localDoneIds,personalSnoozedIds,undoAction,visibleAfterActions } from '../src/domain/demo-actions';
import { buildDemoReadModel } from '../src/application/demo-read-model';
import { CANONICAL_PRIORITY_PROFILES } from '../src/domain/priority/canonical-profile';
import { EVIDENCE_FIXTURES } from '../src/adapters/synthetic/fixtures/evidence';
import { SNAPSHOT_AT } from '../src/domain/work-items/canonical';
const item=CANONICAL_WORK_ITEMS.find(row=>row.id==='DEMO-402')!;
const now=Date.parse('2026-12-18T12:00:00Z');
describe('Step 5A.7 browser-local action contracts',()=>{
  it('enforces synthetic demo eligibility and rejects invalid targets',()=>{
    expect(canAct('Jordan Taylor',item,'assign')).toBe(true);expect(canAct('Maya Patel',item,'done')).toBe(false);expect(canAct(item.owner,item,'done')).toBe(true);
    expect(applyAction(freshDemoState(now),item.owner,item,{kind:'assign',owner:'Maya Patel'},now,'x')).toEqual({ok:false,code:'INELIGIBLE'});
    expect(applyAction(freshDemoState(now),'Jordan Taylor',item,{kind:'assign',owner:'Jordan Taylor'},now,'x')).toEqual({ok:false,code:'INVALID'});
  });
  it('keeps local Done distinct from immutable upstream status and excludes from active projections',()=>{
    const result=applyAction(freshDemoState(now),'Jordan Taylor',item,{kind:'done'},now,'done-1');expect(result.ok).toBe(true);if(!result.ok)return;
    expect(item.lifecycleStatus).toBe('unknown');expect(item.activity).toBe('active');
    const effective=effectiveWorkItems([item],result.state)[0];expect(effective.activity).toBe('active');expect(effective.lifecycleStatus).toBe('unknown');
    expect(visibleAfterActions(item,result.state,'Jordan Taylor',now).done).toBe(true);
    const model=buildDemoReadModel('Jordan Taylor',CANONICAL_WORK_ITEMS,CANONICAL_PRIORITY_PROFILES,EVIDENCE_FIXTURES,SNAPSHOT_AT,new Set(),localDoneIds(result.state));expect(model.ok&&model.model.ranked.some(row=>row.item.id===item.id)).toBe(false);
    expect(result.state.history).toHaveLength(1);expect(result.state.history[0]).toMatchObject({operationId:'done-1',kind:'done',itemId:item.id,actor:'Jordan Taylor',revision:1});
  });
  it('keeps personal snooze separate and rejects past wake-up',()=>{
    expect(applyAction(freshDemoState(now),'Jordan Taylor',item,{kind:'snooze',until:new Date(now).toISOString()},now,'x')).toEqual({ok:false,code:'INVALID'});
    const result=applyAction(freshDemoState(now),'Jordan Taylor',item,{kind:'snooze',until:new Date(now+3600000).toISOString()},now,'s-1');expect(result.ok).toBe(true);if(!result.ok)return;
    expect(personalSnoozedIds(result.state,'Jordan Taylor',now).has(item.id)).toBe(true);expect(personalSnoozedIds(result.state,item.owner,now).has(item.id)).toBe(false);expect(personalSnoozedIds(result.state,'Jordan Taylor',now+3600000).has(item.id)).toBe(false);
  });
  it('reassigns only the effective owner, preserving canonical ownership',()=>{
    const result=applyAction(freshDemoState(now),'Jordan Taylor',item,{kind:'assign',owner:'Maya Patel'},now,'a-1');expect(result.ok).toBe(true);if(!result.ok)return;
    expect(effectiveWorkItems([item],result.state)[0].owner).toBe('Maya Patel');expect(item.owner).toBe('Kenji Sato');
  });
  it('undoes only the current original operation',()=>{
    const result=applyAction(freshDemoState(now),'Jordan Taylor',item,{kind:'done'},now,'d-1');expect(result.ok).toBe(true);if(!result.ok)return;
    expect(undoAction(result.state,'Maya Patel','d-1',now)).toEqual({ok:false,code:'STALE'});
    expect(undoAction(result.state,'Jordan Taylor','wrong',now)).toEqual({ok:false,code:'STALE'});
    const undone=undoAction(result.state,'Jordan Taylor','d-1',now);expect(undone.ok).toBe(true);if(!undone.ok)return;
    expect(undone.state.items[item.id]).toBeUndefined();expect(undone.state.history).toHaveLength(2);expect(undone.state.history[1]).toMatchObject({kind:'undo',undoes:'d-1',revision:2});expect(undoAction(undone.state,'Jordan Taylor','d-1',now)).toEqual({ok:false,code:'STALE'});
  });
});
