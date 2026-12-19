import { CANONICAL_WORK_ITEMS } from '../../domain/work-items/canonical';
import { EVIDENCE_FIXTURES } from './fixtures/evidence';
import { SOURCES, validateEvidence, type Evidence, type Source } from '../../domain/sources/evidence';
import type { SyntheticSourceAdapter } from '../../application/ports/synthetic-source';
const validIds = new Set(CANONICAL_WORK_ITEMS.map(item=>item.id));
export function createSyntheticAdapter(source: Source): SyntheticSourceAdapter {
  return Object.freeze({ source, read(input?:unknown, previous:readonly Evidence[]=[]){
    const rows=input===undefined?EVIDENCE_FIXTURES.filter(row=>row.source===source):input;
    return validateEvidence(rows,source,validIds,previous);
  }});
}
export const jiraAdapter=createSyntheticAdapter('Jira');
export const azureDevOpsAdapter=createSyntheticAdapter('Azure DevOps');
export const outlookAdapter=createSyntheticAdapter('Outlook');
export const excelAdapter=createSyntheticAdapter('Excel');
export const githubAdapter=createSyntheticAdapter('GitHub');
export const confluenceAdapter=createSyntheticAdapter('Confluence');
export const pagerDutyAdapter=createSyntheticAdapter('PagerDuty');
export const slackAdapter=createSyntheticAdapter('Slack');
export const SYNTHETIC_ADAPTERS: readonly SyntheticSourceAdapter[] = Object.freeze(SOURCES.map(createSyntheticAdapter));
