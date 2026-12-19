export const SOURCES = ['Jira','Azure DevOps','Outlook','Excel','GitHub','Confluence','PagerDuty','Slack'] as const;
export type Source = (typeof SOURCES)[number];
export type Unknownable<T> = { kind:'known'; value:T } | { kind:'unknown' };
export const UNKNOWN: Unknownable<never> = Object.freeze({kind:'unknown'});
export interface Evidence {
  fixtureId: string; source: Source; workItemId: string; documentedAt: Unknownable<string>;
  externalId: Unknownable<string>; externalVersion: Unknownable<string>; fixtureRevision: number;
  summary: string; uncertainty: string | null; origin?: string;
}
export type EvidenceErrorCode = 'MALFORMED'|'DUPLICATE'|'STALE_REVISION'|'DANGLING_LINK'|'SOURCE_MISMATCH'|'UNKNOWN_ACTOR'|'UNAUTHORIZED';
export interface EvidenceError { code: EvidenceErrorCode; fixtureId?: string; message: string }
export type EvidenceResult = { ok:true; records: readonly Evidence[] } | { ok:false; errors: readonly EvidenceError[] };
export const KNOWN = <T>(value:T): Unknownable<T> => ({kind:'known',value});
export function validateEvidence(input: unknown, source: Source, validIds: ReadonlySet<string>, previous: readonly Evidence[] = []): EvidenceResult {
  if (!Array.isArray(input)) return {ok:false,errors:[{code:'MALFORMED',message:'Expected evidence array'}]};
  const errors: EvidenceError[]=[]; const records: Evidence[]=[]; const seen=new Set<string>();
  const prior=new Map(previous.filter(record=>record.source===source).map(record=>[record.fixtureId,record]));
  for (const candidate of input) {
    if (!candidate || typeof candidate!=='object') { errors.push({code:'MALFORMED',message:'Expected evidence object'}); continue; }
    const row=candidate as Partial<Evidence>; const id=typeof row.fixtureId==='string'?row.fixtureId:undefined;
    if (!id || !/^[A-Z]+-\d+$/.test(id) || typeof row.workItemId!=='string' || !/^DEMO-\d+$/.test(row.workItemId) || typeof row.summary!=='string' || !row.summary || !Number.isInteger(row.fixtureRevision) || (row.fixtureRevision??0)<1 || !row.documentedAt || !row.externalId || !row.externalVersion || !['known','unknown'].includes(row.documentedAt.kind) || !['known','unknown'].includes(row.externalId.kind) || !['known','unknown'].includes(row.externalVersion.kind)) { errors.push({code:'MALFORMED',fixtureId:id,message:'Invalid evidence fields'}); continue; }
    if (row.source!==source) errors.push({code:'SOURCE_MISMATCH',fixtureId:id,message:'Adapter source differs'});
    if (!validIds.has(row.workItemId)) errors.push({code:'DANGLING_LINK',fixtureId:id,message:'Unknown work item'});
    if (seen.has(id)) errors.push({code:'DUPLICATE',fixtureId:id,message:'Duplicate fixture identity'});
    seen.add(id);
    if (prior.has(id) && row.fixtureRevision!<=prior.get(id)!.fixtureRevision) errors.push({code:'STALE_REVISION',fixtureId:id,message:'Stale comparable fixture revision'});
    if (row.documentedAt.kind==='known' && (typeof row.documentedAt.value!=='string' || !Number.isFinite(Date.parse(row.documentedAt.value)))) errors.push({code:'MALFORMED',fixtureId:id,message:'Invalid documented timestamp'});
    if (row.externalId.kind==='known' && typeof row.externalId.value!=='string') errors.push({code:'MALFORMED',fixtureId:id,message:'Invalid external ID'});
    if (row.externalVersion.kind==='known' && typeof row.externalVersion.value!=='string') errors.push({code:'MALFORMED',fixtureId:id,message:'Invalid external version'});
    records.push(row as Evidence);
  }
  return errors.length ? {ok:false,errors} : {ok:true,records:Object.freeze(records.map(row=>Object.freeze({...row})))};
}
export function evidenceAtSnapshot(records: readonly Evidence[], cutoff: string): readonly Evidence[] {
  const at=Date.parse(cutoff); if (!Number.isFinite(at)) throw new Error('Invalid cutoff');
  return records.filter(row=>row.documentedAt.kind==='known' && Date.parse(row.documentedAt.value)<=at);
}
export function freshnessMs(record: Evidence, reference: string): number | null {
  if (record.documentedAt.kind==='unknown') return null;
  const elapsed=Date.parse(reference)-Date.parse(record.documentedAt.value);
  return Number.isFinite(elapsed) && elapsed>=0 ? elapsed : null;
}
