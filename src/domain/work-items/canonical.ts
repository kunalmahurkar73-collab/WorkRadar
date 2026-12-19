export const SNAPSHOT_AT = '2026-12-16T17:00:00.000Z' as const;
export const PERSONAS = ['Jordan Taylor', 'Maya Patel', 'Kenji Sato', 'Marcus Chen', 'Sara Al-Mansoor', 'Elena Rostova', 'Devon Brooks'] as const;
export type Persona = (typeof PERSONAS)[number];
export const PERSONA_ROLES: Readonly<Record<Persona, { title: string; focus: string }>> = Object.freeze({
  'Jordan Taylor': { title: 'Engineering Manager', focus: 'Approves, assigns and unblocks the team' },
  'Kenji Sato': { title: 'Backend Engineer', focus: 'Checkout API and release train' },
  'Marcus Chen': { title: 'Security & Mobile Engineer', focus: 'Auth, token rotation and Mobile QA' },
  'Sara Al-Mansoor': { title: 'Product Designer', focus: 'Onboarding design and handoff' },
  'Elena Rostova': { title: 'UX Researcher', focus: 'Beta feedback and research synthesis' },
  'Devon Brooks': { title: 'Data Engineer', focus: 'Warehouse access and backfills' },
  'Maya Patel': { title: 'Technical Writer', focus: 'API docs and changelogs' },
});
export type Priority = 'Critical' | 'High' | 'Medium' | 'Low';
export type Activity = 'active' | 'inactive' | 'unknown';
export type Deadline = { precision: 'exact'; at: string } | { precision: 'date'; date: string };
export type Score = { kind: 'override'; value: null } | { kind: 'provisional'; value: number };
export interface WorkItem {
  id: `DEMO-${number}`; title: string; owner: Persona; priority: Priority; score: Score;
  deadline: Deadline; stage: string; activity: Activity; lifecycleStatus: 'unknown';
  blocker: { confirmed: boolean; description: string | null }; sourceReferences: readonly string[];
  fixtureRevision: number;
}
const items: readonly WorkItem[] = [
  { id:'DEMO-402',title:'Checkout API p95 latency crossed 480ms in staging',owner:'Kenji Sato',priority:'Critical',score:{kind:'override',value:null},deadline:{precision:'exact',at:'2026-12-17T00:00:00.000Z'},stage:'Staging Triage',activity:'active',lifecycleStatus:'unknown',blocker:{confirmed:false,description:'Blocks release train; Kenji is not confirmed blocked'},sourceReferences:['PD-8841','GH-819','JIRA-402'],fixtureRevision:1 },
  { id:'DEMO-398',title:'Approve OAuth token rotation PR #814',owner:'Marcus Chen',priority:'Critical',score:{kind:'provisional',value:84},deadline:{precision:'exact',at:'2026-12-17T01:30:00.000Z'},stage:'Review Gate',activity:'active',lifecycleStatus:'unknown',blocker:{confirmed:true,description:'Blocked 3h (Mobile QA)'},sourceReferences:['GH-814','ADO-398'],fixtureRevision:1 },
  { id:'DEMO-391',title:'Finalize Q1 onboarding copy & illustration pack',owner:'Sara Al-Mansoor',priority:'High',score:{kind:'provisional',value:72},deadline:{precision:'exact',at:'2026-12-17T20:00:00.000Z'},stage:'Design Review',activity:'active',lifecycleStatus:'unknown',blocker:{confirmed:false,description:'Potential handoff risk; no confirmed blocker'},sourceReferences:['CONF-391'],fixtureRevision:1 },
  { id:'DEMO-385',title:'Review 12 synthetic beta notes on export flow',owner:'Elena Rostova',priority:'Medium',score:{kind:'provisional',value:54},deadline:{precision:'date',date:'2026-12-18'},stage:'Research Synthesis',activity:'active',lifecycleStatus:'unknown',blocker:{confirmed:false,description:null},sourceReferences:['XLS-385'],fixtureRevision:1 },
  { id:'DEMO-374',title:'Provision staging warehouse read key for cohort backfill',owner:'Devon Brooks',priority:'Medium',score:{kind:'provisional',value:48},deadline:{precision:'date',date:'2026-12-18'},stage:'Access Pending',activity:'active',lifecycleStatus:'unknown',blocker:{confirmed:true,description:'Blocked 1h (Key from Kenji); ETA unknown'},sourceReferences:['OUT-374'],fixtureRevision:1 },
  { id:'DEMO-360',title:'Update partner API changelog draft for Q1',owner:'Maya Patel',priority:'Low',score:{kind:'provisional',value:32},deadline:{precision:'date',date:'2026-12-22'},stage:'Drafting',activity:'active',lifecycleStatus:'unknown',blocker:{confirmed:false,description:null},sourceReferences:['Design Sample'],fixtureRevision:1 },
];
function deepFreeze<T>(value: T): T { if (value && typeof value === 'object' && !Object.isFrozen(value)) { Object.freeze(value); Object.values(value).forEach(deepFreeze); } return value; }
export const CANONICAL_WORK_ITEMS: readonly WorkItem[] = deepFreeze(items);
export const DELIVERY_OWNER_CANDIDATES: readonly Persona[] = deepFreeze(PERSONAS.filter(person => person !== 'Jordan Taylor'));
