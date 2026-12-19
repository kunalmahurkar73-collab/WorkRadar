import { KNOWN, UNKNOWN, type Evidence, type Source } from '../../../domain/sources/evidence';
const time = (hhmm:string) => KNOWN(`2026-12-16T${hhmm}:00.000-08:00`);
const row = (fixtureId:string, source:Source, workItemId:string, hhmm:string, summary:string, uncertainty:string|null, origin:string): Evidence => ({fixtureId,source,workItemId,documentedAt:time(hhmm),externalId:UNKNOWN,externalVersion:UNKNOWN,fixtureRevision:1,summary,uncertainty,origin});
const fixtures: readonly Evidence[] = [
  row('PD-8841','PagerDuty','DEMO-402','07:45','Retry loops in staging v2.14; verified critical override.','Warehouse key ETA unknown.','PagerDuty · Checkout incident'),
  row('JIRA-402','Jira','DEMO-402','07:50','Release train gate; critical override verified due to 4:00 PM deadline.',null,'Jira · Release board'),
  row('GH-819','GitHub','DEMO-402','08:05','Kenji opened PR capping retry backoff at 3; unit tests pass.','Staging load pending; conflicting signal.','GitHub · Pull request #819'),
  row('GH-814','GitHub','DEMO-398','06:15','Marcus requested manager sign-off; security checklist #14 complete; Mobile QA paused 3h.','Post-merge QA duration unknown.','GitHub · Pull request #814'),
  row('ADO-398','Azure DevOps','DEMO-398','08:30','Security checklist #14 passed; awaits Jordan Taylor human approval; provisional 84.',null,'Azure DevOps · Security review queue'),
  row('CONF-391','Confluence','DEMO-391','09:12','Sara published 6 frames and microcopy for localization handoff; provisional 72.',null,'Confluence · Design space'),
  row('XLS-385','Excel','DEMO-385','08:40','Elena grouped 12 synthetic beta notes into 3 export themes; provisional 54.',null,'Excel · Beta feedback workbook'),
  row('OUT-374','Outlook','DEMO-374','08:00','Devon requested read-only staging warehouse key from Kenji.','ETA unknown.','Outlook · Email thread Devon to Kenji'),
  row('SLK-402','Slack','DEMO-402','08:10','Kenji in #release-train: retry cap PR is up; asking for a staging load-test slot.','Slot not yet confirmed.','Slack · #release-train'),
  row('SLK-398','Slack','DEMO-398','08:50','Marcus in #mobile-qa: Mobile QA stays paused until the token rotation PR is approved and merged.',null,'Slack · #mobile-qa'),
  row('OUT-398','Outlook','DEMO-398','07:30','Marcus emailed Jordan the security checklist summary and asked for sign-off before noon.',null,'Outlook · Email Marcus to Jordan'),
  row('SLK-374','Slack','DEMO-374','08:20','Devon in #data-platform: still waiting on the read-only warehouse key from Kenji.','No reply recorded yet.','Slack · #data-platform'),
  row('SLK-391','Slack','DEMO-391','08:25','Sara in #design: onboarding illustrations exported; copy review still pending.',null,'Slack · #design'),
  row('JIRA-385','Jira','DEMO-385','08:15','Ticket moved to Research Synthesis; 12 beta notes linked.',null,'Jira · UX research board'),
  row('JIRA-360','Jira','DEMO-360','08:45','Changelog draft assigned to Maya; due 22 December.',null,'Jira · Docs board'),
  row('SLK-1402','Slack','DEMO-402','09:30','Kenji in #release-train: staging load test scheduled for 10:00.','Later activity; not part of the 09:00 scoring snapshot.','Slack · #release-train'),
];
export const EVIDENCE_FIXTURES: readonly Evidence[] = Object.freeze(fixtures.map(evidence => Object.freeze({...evidence,documentedAt:Object.freeze(evidence.documentedAt),externalId:UNKNOWN,externalVersion:UNKNOWN})));
