# Functional requirements v3.0
R1 assignment; R2 enterprise MVP; R3 pilot; R4 commercial. All mandatory within assigned release, not all mandatory for R1.

| ID | Requirement | Release | Positive acceptance | Negative / boundary acceptance |
|---|---|---|---|---|
| FR-001 | Authentication | R2 | Invalid session denied; valid scoped session opens dashboard. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-002 | Role-scoped access | R2 | Unauthorized item absent from UI, search and API. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-003 | Team hierarchy | R2 | Two teams share one member; hierarchy lists both memberships without duplicate person. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-004 | Multiple reporting relationships | R2 | One contributor appears in two authorized manager views without duplicate identity. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-005 | Shared resource visibility | R2 | Shared manager sees permitted commitment dates and hours, not restricted customer title. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-006 | Daily overview | R1 | Today view shows top work, changes, attention and blockers for selected local date. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-007 | Role KPIs | R2 | Counts equal distinct authorized open items; no denominator from hidden items. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-008 | AI daily briefing | R1 | Generate real model output from authorized synthetic records; fallback explicitly labeled. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-009 | Weekly summary | R2 | Weekly report includes only selected period and authorized scope. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-010 | Source-backed explanations | R1 | Each factual claim links to a supporting authorized record version. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-011 | Recommended actions | R2 | Recommendation identifies next step and evidence; no automatic action. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-012 | Priority scoring | R1 | Known factors reproduce score and missing factors display uncertainty. | Missing factors produce range, not invented score. |
| FR-013 | Ranked feed | R1 | Sort by override, score, due date and ID; closed excluded. | Equal scores sort stably; snooze cannot hide critical team risk. |
| FR-014 | Conflict detection | R2 | Overlapping deadlines with unknown effort yield potential conflict, not confirmed overload. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-015 | Portfolio | R2 | Portfolio groups engagements by category and health without duplicate counts. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-016 | Lifecycle stages | R2 | Stage change follows pinned template and records transition. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-017 | Engagement details | R2 | Details show milestones, owners, commercial state and dependencies. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-018 | Unified work items | R1 | Seven synthetic sources normalize to same schema with source IDs. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-019 | Item details | R1 | Detail shows owner, status, evidence, blocker and available actions. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-020 | Assign | R1 | Eligible assignee updated once; unauthorized actor denied. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-021 | Mark Done | R1 | Item done persists; parent remains open unless separately closed. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-022 | Snooze | R1 | Snooze until chosen time; critical item remains visible. | Past expiry rejected; other users unaffected. |
| FR-023 | Persist and audit | R2 | Successful action creates one audit event and survives reload in R2. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-024 | Blocked work and people | R1 | Unresolved dependency lists affected item and owner; unknown owner shown unknown. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-025 | Internal/customer dependencies | R2 | Dependency type distinguishes customer and internal; cycles rejected. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-026 | Search | R1 | Exact ID ranks first; case-insensitive title match; unauthorized result absent. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-027 | Filters | R1 | Combined team/source/status filters intersect and reset clears them. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-028 | Activity timeline | R1 | Today timeline uses event occurrence time and selected timezone. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-029 | My Work | R2 | Own commitments across teams appear once; personal snooze respected. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-030 | Cross-team commitments | R2 | Overlapping commitments show potential conflict if effort unknown. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-031 | Connector interface | R1 | Replace fixture adapter without changing priority module. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-032 | Synthetic adapters | R1 | Seven fixture adapters return deterministic normalized records. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-033 | Source traceability | R1 | Source badge shows origin, timestamp and authorized link or synthetic ID. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-034 | Empty/loading/error | R1 | Empty, loading, failure and retry states distinct; no fabricated data. | Retry failure retains last authorized snapshot with stale label. |
| FR-035 | Responsive UI | R1 | At 360 and 1440 px core actions accessible without horizontal page scroll. | Keyboard and 200% zoom preserve core controls. |
| FR-036 | Discovery pipeline | R3 | Discovery pipeline shows SOW revisions and pending authorization. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-037 | Collaboration requests | R3 | Request acceptance creates scoped assignment only after approval if required. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-038 | Report export | R3 | Export respects current permissions and selected period. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-039 | Connector administration | R3 | Admin can disable connector without exposing credential. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-040 | Live connectors | R3 | Read-only sandbox sync handles cursor, duplicate, revocation and retry. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-041 | Customer/internal classification | R2 | Customer and internal category filter separates items correctly. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-042 | Configurable templates | R2 | Config version validates unique stages and pins existing engagement; UI builder R3. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-043 | Initiative stages | R2 | Newsletter stage uses newsletter template, not software template. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-044 | Parent-child work | R2 | Parent closure blocked by mandatory open child; cycle rejected. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-045 | Initiative roles | R2 | Coordinator can edit assigned initiative but not unrelated customer work. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-046 | Virtual teams | R2 | Temporary membership expiry removes access. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-047 | Delegation | R2 | Delegation has scope, expiry and accountable owner unchanged. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-048 | Contributor progress | R2 | Contributor progress counts distinct child items and unknown states. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-049 | Submission dependencies | R2 | Missing required submission blocks aggregation until resolved or waived. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-050 | Recurring initiatives | R2 | H1 closed and H2 active have distinct IDs and periods. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-051 | Event readiness | R2 | Event readiness lists unmet mandatory milestones. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-052 | Dashboard maintenance | R2 | Published dashboard can enter maintenance without losing publication history. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-053 | Consolidated commitments | R2 | Customer and internal commitments appear once in personal view. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-054 | Initiative summaries | R2 | Summary cites initiative records and excludes other initiatives. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-055 | Category filters | R2 | Category filters reflect configured categories. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-056 | Employee create/edit | R2 | Contributor creates and edits own item; other tenant edit denied. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-057 | SOW and PO authorization gate | R2 | Attempt delivery assignment before recorded PO authorization rejected; discovery allowed. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-058 | Billing classification | R2 | Three billing categories and unknown accepted; no real rates. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-059 | Availability and leave | R2 | Leave reduces available capacity; missing effort yields unknown. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-060 | Project health | R2 | Blocked stage remains unchanged; health changes with evidence. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-061 | Notification preferences and in-app alerts | R2 | Read/dismiss affects only recipient; duplicate event does not duplicate alert. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-062 | Email delivery | R3 | Email opt-in and sandbox delivery tested; no public demo external sends. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-063 | Working hours and timezone | R2 | UTC instant displays in chosen zone; DST ambiguity requires explicit offset. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
| FR-064 | Commercial handoff visibility | R2 | Director receives permitted regional assignment metadata; acknowledgment is not approval. | Reject unauthorized scope; no mutation or disclosure; verify empty/invalid input where applicable. |
