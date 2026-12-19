import { describe,expect,it } from 'vitest';
import { buildDemoReadModel,DEFAULT_FILTERS,filterRanked } from '../src/application/demo-read-model';
import { CANONICAL_WORK_ITEMS,PERSONAS,SNAPSHOT_AT } from '../src/domain/work-items/canonical';
import { CANONICAL_PRIORITY_PROFILES } from '../src/domain/priority/canonical-profile';
import { EVIDENCE_FIXTURES } from '../src/adapters/synthetic/fixtures/evidence';

const read=(actor:string)=>buildDemoReadModel(actor,CANONICAL_WORK_ITEMS,CANONICAL_PRIORITY_PROFILES,EVIDENCE_FIXTURES,SNAPSHOT_AT);
describe('Step 5A.5 synthetic read model',()=>{
  it('derives manager metrics, rank and category summaries without hardcoded totals',()=>{
    const result=read('Jordan Taylor');expect(result.ok).toBe(true);if(!result.ok)return;
    const model=result.model;
    expect(model.ranked.map(row=>row.item.id)).toEqual(['DEMO-402','DEMO-398','DEMO-374','DEMO-391','DEMO-385','DEMO-360']);
    expect(model.focus.map(row=>row.item.id)).toEqual(['DEMO-402','DEMO-398','DEMO-374','DEMO-391']);
    expect(model.attention.map(row=>row.item.id)).toEqual(['DEMO-402']);
    expect(model.possibleCritical.map(row=>row.item.id)).toEqual(['DEMO-398','DEMO-374']);
    expect(model.blockedOwners).toEqual(['Marcus Chen','Devon Brooks']);
    expect(model.categories).toEqual([{category:'Critical',confirmed:1,additionalPossible:2},{category:'High',confirmed:0,additionalPossible:5},{category:'Medium',confirmed:0,additionalPossible:5},{category:'Low',confirmed:0,additionalPossible:5}]);
    expect(model.historicalEvidence.map(row=>row.fixtureId)).not.toContain('CONF-391');
    expect(model.laterEvidence.map(row=>row.fixtureId)).toEqual(['CONF-391','SLK-1402']);
  });
  it('scopes every contributor before counts, ranking and evidence',()=>{
    for(const actor of PERSONAS.filter(person=>person!=='Jordan Taylor')) {
      const result=read(actor);expect(result.ok).toBe(true);if(!result.ok)continue;
      expect(result.model.mode).toBe('contributor');expect(result.model.ranked).toHaveLength(1);
      expect(result.model.ranked[0].item.owner).toBe(actor);
      expect([...result.model.historicalEvidence,...result.model.laterEvidence].every(row=>row.workItemId===result.model.ranked[0].item.id)).toBe(true);
      expect(result.model.categories.reduce((sum,category)=>sum+category.confirmed,0)).toBeLessThanOrEqual(1);
    }
    expect(read('Unapproved Person')).toEqual({ok:false,code:'UNKNOWN_ACTOR'});
  });
  it('filters confirmed and possible category matches while retaining calibrated order',()=>{
    const result=read('Jordan Taylor');if(!result.ok)throw new Error('Manager fixture missing');
    expect(filterRanked(result.model,{...DEFAULT_FILTERS,category:'Critical'},EVIDENCE_FIXTURES).map(row=>row.item.id)).toEqual(['DEMO-402','DEMO-398','DEMO-374']);
    expect(filterRanked(result.model,{...DEFAULT_FILTERS,category:'High'},EVIDENCE_FIXTURES)).toHaveLength(5);
    expect(filterRanked(result.model,{...DEFAULT_FILTERS,owner:'Marcus Chen',source:'Confluence'},EVIDENCE_FIXTURES)).toEqual([]);
    expect(filterRanked(result.model,{...DEFAULT_FILTERS,source:'Design Sample'},EVIDENCE_FIXTURES).map(row=>row.item.id)).toEqual(['DEMO-360']);
    expect(filterRanked(result.model,DEFAULT_FILTERS,EVIDENCE_FIXTURES)).toEqual(result.model.ranked);
  });
  it('supports controlled empty fixture without inventing values',()=>{
    const result=buildDemoReadModel('Jordan Taylor',[],CANONICAL_PRIORITY_PROFILES,[],SNAPSHOT_AT);
    expect(result.ok).toBe(true);if(!result.ok)return;
    expect(result.model.ranked).toEqual([]);expect(result.model.focus).toEqual([]);expect(result.model.categories.every(category=>category.confirmed===0&&category.additionalPossible===0)).toBe(true);
  });
});
