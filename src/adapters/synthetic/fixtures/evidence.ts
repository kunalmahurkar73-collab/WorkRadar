import { KNOWN, UNKNOWN, type Evidence, type Source } from '../../../domain/sources/evidence';
const time = (hhmm:string) => KNOWN(`2026-12-16T${hhmm}:00.000-08:00`);
const row = (fixtureId:string, source:Source, workItemId:string, hhmm:string, summary:string, uncertainty:string|null): Evidence => ({fixtureId,source,workItemId,documentedAt:time(hhmm),externalId:UNKNOWN,externalVersion:UNKNOWN,fixtureRevision:1,summary,uncertainty});
const fixtures: readonly Evidence[] = [
  row('PD-8841','PagerDuty','DEMO-402','07:45','Retry loops in staging v2.14; verified critical override.','Warehouse key ETA unknown.'),
  row('JIRA-402','Jira','DEMO-402','07:50','Release train gate; critical override verified due to 4:00 PM deadline.',null),
  row('GH-819','GitHub','DEMO-402','08:05','Kenji opened PR capping retry backoff at 3; unit tests pass.','Staging load pending; conflicting signal.'),
  row('GH-814','GitHub','DEMO-398','06:15','Marcus requested manager sign-off; security checklist #14 complete; Mobile QA paused 3h.','Post-merge QA duration unknown.'),
  row('ADO-398','Azure DevOps','DEMO-398','08:30','Security checklist #14 passed; awaits Jordan Taylor human approval; provisional 84.',null),
  row('CONF-391','Confluence','DEMO-391','09:12','Sara published 6 frames and microcopy for localization handoff; provisional 72.',null),
  row('XLS-385','Excel','DEMO-385','08:40','Elena grouped 12 synthetic beta notes into 3 export themes; provisional 54.',null),
  row('OUT-374','Outlook','DEMO-374','08:00','Devon requested read-only staging warehouse key from Kenji.','ETA unknown.'),
];
export const EVIDENCE_FIXTURES: readonly Evidence[] = Object.freeze(fixtures.map(evidence => Object.freeze({...evidence,documentedAt:Object.freeze(evidence.documentedAt),externalId:UNKNOWN,externalVersion:UNKNOWN})));
