import { describe,expect,it } from 'vitest';
import { searchWorkItems,EMPTY_SEARCH_FILTERS } from '../src/application/work-search';
import { itemDetailForActor } from '../src/application/item-detail-read-model';
import { CANONICAL_WORK_ITEMS,SNAPSHOT_AT,type WorkItem } from '../src/domain/work-items/canonical';
import { CANONICAL_PRIORITY_PROFILES } from '../src/domain/priority/canonical-profile';
import { EVIDENCE_FIXTURES } from '../src/adapters/synthetic/fixtures/evidence';

const search=(actor:string,q:string,filters=EMPTY_SEARCH_FILTERS,page=1,items:readonly WorkItem[]=CANONICAL_WORK_ITEMS)=>searchWorkItems(actor,items,EVIDENCE_FIXTURES,q,filters,page);
const detail=(actor:string,id:string)=>itemDetailForActor(actor,id,CANONICAL_WORK_ITEMS,CANONICAL_PRIORITY_PROFILES,EVIDENCE_FIXTURES,SNAPSHOT_AT);
describe('Step 5A.6 search contracts',()=>{
  it('ranks exact ID before title prefix and substring with stable ID ties',()=>{
    const base=CANONICAL_WORK_ITEMS[5];
    const items:WorkItem[]=[{...base,id:'DEMO-902',title:'Alpha end'},{...base,id:'DEMO-901',title:'Alpha start'},{...base,id:'DEMO-903',title:'An alpha middle'},{...base,id:'DEMO-904',title:'ALPHA tail'}];
    const result=search('Jordan Taylor','alpha',EMPTY_SEARCH_FILTERS,1,items);expect(result.ok).toBe(true);if(!result.ok)return;
    expect(result.items.map(item=>item.id)).toEqual(['DEMO-901','DEMO-902','DEMO-904','DEMO-903']);
    const exact=search('Jordan Taylor',' demo-902 ',EMPTY_SEARCH_FILTERS,1,items);expect(exact.ok&&exact.items.map(item=>item.id)).toEqual(['DEMO-902']);
  });
  it('enforces query boundaries and prompt state',()=>{
    const blank=search('Jordan Taylor','   ');expect(blank.ok&&blank.items).toEqual([]);
    expect(search('Jordan Taylor','a'.repeat(200)).ok).toBe(true);
    expect(search('Jordan Taylor','a'.repeat(201))).toEqual({ok:false,code:'QUERY_TOO_LONG'});
    expect(search('Jordan Taylor','DEMO-\u0001')).toEqual({ok:false,code:'INVALID_QUERY'});
    const none=search('Jordan Taylor','no matching canonical title');expect(none.ok&&none.total).toBe(0);
  });
  it('applies actor scope before results, options, counts and filters',()=>{
    const maya=search('Maya Patel','api');expect(maya.ok).toBe(true);if(!maya.ok)return;
    expect(maya.items.map(item=>item.id)).toEqual(['DEMO-360']);
    expect(maya.options.owners).toEqual(['Maya Patel']);expect(maya.options.stages).toEqual(['Drafting']);expect(maya.options.sources).toEqual(['Design Sample','Jira']);
    const deniedSearch=search('Maya Patel','DEMO-402');expect(deniedSearch.ok&&deniedSearch.total).toBe(0);
    expect(search('Unknown Actor','api')).toEqual({ok:false,code:'UNKNOWN_ACTOR'});
  });
  it('intersects owner, stage and source filters and resets',()=>{
    const filtered=search('Jordan Taylor','a',{owner:'Marcus Chen',stage:'Review Gate',source:'GitHub'});
    expect(filtered.ok&&filtered.items.map(item=>item.id)).toEqual(['DEMO-398']);
    const empty=search('Jordan Taylor','a',{owner:'Marcus Chen',stage:'Review Gate',source:'Confluence'});
    expect(empty.ok&&empty.total).toBe(0);
    const reset=search('Jordan Taylor','a');expect(reset.ok&&reset.total).toBeGreaterThan(1);
  });
  it('paginates 25 at a time and clamps a stale page',()=>{
    const base=CANONICAL_WORK_ITEMS[5];const items=Array.from({length:27},(_,i):WorkItem=>({...base,id:`DEMO-${100+i}` as WorkItem['id'],title:`Alpha ${i}`}));
    const first=search('Jordan Taylor','alpha',EMPTY_SEARCH_FILTERS,1,items),second=search('Jordan Taylor','alpha',EMPTY_SEARCH_FILTERS,2,items),stale=search('Jordan Taylor','alpha',EMPTY_SEARCH_FILTERS,9,items);
    expect(first.ok&&[first.items.length,first.pages,first.total]).toEqual([25,2,27]);expect(second.ok&&second.items).toHaveLength(2);expect(stale.ok&&stale.page).toBe(2);
  });
});
describe('Step 5A.6 detail and evidence contracts',()=>{
  it('returns neutral denial for malformed, nonexistent and out-of-scope IDs',()=>{
    expect(detail('Maya Patel','DEMO-402')).toEqual({ok:false,code:'UNAVAILABLE'});
    expect(detail('Jordan Taylor','DEMO-999')).toEqual({ok:false,code:'UNAVAILABLE'});
    expect(detail('Jordan Taylor','<script>')).toEqual({ok:false,code:'UNAVAILABLE'});
  });
  it('keeps active classification separate from unknown lifecycle status and stage',()=>{
    const result=detail('Jordan Taylor','DEMO-402');expect(result.ok).toBe(true);if(!result.ok)return;
    expect(result.model.row.item.activity).toBe('active');expect(result.model.row.item.lifecycleStatus).toBe('unknown');expect(result.model.row.item.stage).toBe('Staging Triage');
    expect(result.model.row.priority.kind).toBe('override');expect(result.model.historical).toHaveLength(4);
  });
  it('keeps later CONF-391 outside historical evidence and preserves exact/date precision',()=>{
    const sara=detail('Sara Al-Mansoor','DEMO-391');expect(sara.ok).toBe(true);if(!sara.ok)return;
    expect(sara.model.historical.map(row=>row.fixtureId)).toEqual(['SLK-391']);expect(sara.model.later.map(row=>row.fixtureId)).toEqual(['CONF-391']);expect(sara.model.row.item.deadline.precision).toBe('exact');
    const maya=detail('Maya Patel','DEMO-360');expect(maya.ok&&maya.model.row.item.deadline.precision).toBe('date');
  });
  it('preserves incomplete bounds, unknown upstream metadata and blocker direction',()=>{
    const marcus=detail('Marcus Chen','DEMO-398');if(!marcus.ok)throw new Error('fixture missing');
    expect(marcus.model.row.priority.kind).toBe('calculated');if(marcus.model.row.priority.kind==='calculated')expect([marcus.model.row.priority.score.roundedLower,marcus.model.row.priority.score.roundedUpper]).toEqual([19,94]);
    expect(marcus.model.row.item.blocker.confirmed).toBe(true);
    expect(marcus.model.historical.every(row=>row.externalId.kind==='unknown'&&row.externalVersion.kind==='unknown')).toBe(true);
    const kenji=detail('Kenji Sato','DEMO-402');expect(kenji.ok&&kenji.model.row.item.blocker.confirmed).toBe(false);
  });
});
