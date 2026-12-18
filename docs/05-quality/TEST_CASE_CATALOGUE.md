# Planned software tests
Each FR has positive and negative checks in FUNCTIONAL_REQUIREMENTS.md; test IDs T-FR-nnn-P/N, fixture synthetic tenant A and denied tenant B, precondition scoped actor and known record version, expected as stated; record actual result, evidence and date only after execution.

- T-FR-001-P/N: Authentication; Invalid session denied; valid scoped session opens dashboard.
- T-FR-002-P/N: Role-scoped access; Unauthorized item absent from UI, search and API.
- T-FR-003-P/N: Team hierarchy; Two teams share one member; hierarchy lists both memberships without duplicate person.
- T-FR-004-P/N: Multiple reporting relationships; One contributor appears in two authorized manager views without duplicate identity.
- T-FR-005-P/N: Shared resource visibility; Shared manager sees permitted commitment dates and hours, not restricted customer title.
- T-FR-006-P/N: Daily overview; Today view shows top work, changes, attention and blockers for selected local date.
- T-FR-007-P/N: Role KPIs; Counts equal distinct authorized open items; no denominator from hidden items.
- T-FR-008-P/N: AI daily briefing; Generate real model output from authorized synthetic records; fallback explicitly labeled.
- T-FR-009-P/N: Weekly summary; Weekly report includes only selected period and authorized scope.
- T-FR-010-P/N: Source-backed explanations; Each factual claim links to a supporting authorized record version.
- T-FR-011-P/N: Recommended actions; Recommendation identifies next step and evidence; no automatic action.
- T-FR-012-P/N: Priority scoring; Known factors reproduce score and missing factors display uncertainty.
- T-FR-013-P/N: Ranked feed; Sort by override, score, due date and ID; closed excluded.
- T-FR-014-P/N: Conflict detection; Overlapping deadlines with unknown effort yield potential conflict, not confirmed overload.
- T-FR-015-P/N: Portfolio; Portfolio groups engagements by category and health without duplicate counts.
- T-FR-016-P/N: Lifecycle stages; Stage change follows pinned template and records transition.
- T-FR-017-P/N: Engagement details; Details show milestones, owners, commercial state and dependencies.
- T-FR-018-P/N: Unified work items; Seven synthetic sources normalize to same schema with source IDs.
- T-FR-019-P/N: Item details; Detail shows owner, status, evidence, blocker and available actions.
- T-FR-020-P/N: Assign; Eligible assignee updated once; unauthorized actor denied.
- T-FR-021-P/N: Mark Done; Item done persists; parent remains open unless separately closed.
- T-FR-022-P/N: Snooze; Snooze until chosen time; critical item remains visible.
- T-FR-023-P/N: Persist and audit; Successful action creates one audit event and survives reload in R2.
- T-FR-024-P/N: Blocked work and people; Unresolved dependency lists affected item and owner; unknown owner shown unknown.
- T-FR-025-P/N: Internal/customer dependencies; Dependency type distinguishes customer and internal; cycles rejected.
- T-FR-026-P/N: Search; Exact ID ranks first; case-insensitive title match; unauthorized result absent.
- T-FR-027-P/N: Filters; Combined team/source/status filters intersect and reset clears them.
- T-FR-028-P/N: Activity timeline; Today timeline uses event occurrence time and selected timezone.
- T-FR-029-P/N: My Work; Own commitments across teams appear once; personal snooze respected.
- T-FR-030-P/N: Cross-team commitments; Overlapping commitments show potential conflict if effort unknown.
- T-FR-031-P/N: Connector interface; Replace fixture adapter without changing priority module.
- T-FR-032-P/N: Synthetic adapters; Seven fixture adapters return deterministic normalized records.
- T-FR-033-P/N: Source traceability; Source badge shows origin, timestamp and authorized link or synthetic ID.
- T-FR-034-P/N: Empty/loading/error; Empty, loading, failure and retry states distinct; no fabricated data.
- T-FR-035-P/N: Responsive UI; At 360 and 1440 px core actions accessible without horizontal page scroll.
- T-FR-036-P/N: Discovery pipeline; Discovery pipeline shows SOW revisions and pending authorization.
- T-FR-037-P/N: Collaboration requests; Request acceptance creates scoped assignment only after approval if required.
- T-FR-038-P/N: Report export; Export respects current permissions and selected period.
- T-FR-039-P/N: Connector administration; Admin can disable connector without exposing credential.
- T-FR-040-P/N: Live connectors; Read-only sandbox sync handles cursor, duplicate, revocation and retry.
- T-FR-041-P/N: Customer/internal classification; Customer and internal category filter separates items correctly.
- T-FR-042-P/N: Configurable templates; Config version validates unique stages and pins existing engagement; UI builder R3.
- T-FR-043-P/N: Initiative stages; Newsletter stage uses newsletter template, not software template.
- T-FR-044-P/N: Parent-child work; Parent closure blocked by mandatory open child; cycle rejected.
- T-FR-045-P/N: Initiative roles; Coordinator can edit assigned initiative but not unrelated customer work.
- T-FR-046-P/N: Virtual teams; Temporary membership expiry removes access.
- T-FR-047-P/N: Delegation; Delegation has scope, expiry and accountable owner unchanged.
- T-FR-048-P/N: Contributor progress; Contributor progress counts distinct child items and unknown states.
- T-FR-049-P/N: Submission dependencies; Missing required submission blocks aggregation until resolved or waived.
- T-FR-050-P/N: Recurring initiatives; H1 closed and H2 active have distinct IDs and periods.
- T-FR-051-P/N: Event readiness; Event readiness lists unmet mandatory milestones.
- T-FR-052-P/N: Dashboard maintenance; Published dashboard can enter maintenance without losing publication history.
- T-FR-053-P/N: Consolidated commitments; Customer and internal commitments appear once in personal view.
- T-FR-054-P/N: Initiative summaries; Summary cites initiative records and excludes other initiatives.
- T-FR-055-P/N: Category filters; Category filters reflect configured categories.
- T-FR-056-P/N: Employee create/edit; Contributor creates and edits own item; other tenant edit denied.
- T-FR-057-P/N: SOW and PO authorization gate; Attempt delivery assignment before recorded PO authorization rejected; discovery allowed.
- T-FR-058-P/N: Billing classification; Three billing categories and unknown accepted; no real rates.
- T-FR-059-P/N: Availability and leave; Leave reduces available capacity; missing effort yields unknown.
- T-FR-060-P/N: Project health; Blocked stage remains unchanged; health changes with evidence.
- T-FR-061-P/N: Notification preferences and in-app alerts; Read/dismiss affects only recipient; duplicate event does not duplicate alert.
- T-FR-062-P/N: Email delivery; Email opt-in and sandbox delivery tested; no public demo external sends.
- T-FR-063-P/N: Working hours and timezone; UTC instant displays in chosen zone; DST ambiguity requires explicit offset.
- T-FR-064-P/N: Commercial handoff visibility; Director receives permitted regional assignment metadata; acknowledgment is not approval.

Additional tests: T-SEC-01 direct ID deny; 02 revoked cache; 03 cross-tenant search counts; 04 secret scan; 05 injection; 06 stale update; 07 public session isolation. T-PERF-01 R1 500 items/10 concurrent, R3 100k/100 concurrent; record environment, cold/warm, p95, errors. T-A11Y keyboard, focus, contrast, zoom. No tests executed.

## Step 4H additional planned test proposals (not executed)
| Proposed ID | Requirement | Expected result | Gate |
|---|---|---|---|
| T-R1-ISO-01 | NFR-009 D68 | Separate profiles cannot change each other's overlays | 5A.7/5B |
| T-R1-STATE-01 | NFR-025 D69 | Competing stale revision rejected; reload and tabs consistent | 5A.7 |
| T-R1-STATE-02 | D69 | Reset and 24h inactivity invalidate stale tab state | 5A.7 |
| T-R1-ACT-01 | FR-020–022 D70 | Targeted Undo rejects newer change; source unchanged | 5A.7 |
| T-R1-ACT-02 | FR-022 D60 | Personal snooze expires; other actor retains critical visibility | 5A.7 |
| T-R1-DATA-01 | FR-012/018 D71 | Override has no score; provisional 72 consistent across views | 5A.3/4 |
| T-R1-AI-01 | AIR-003/014 D72 | 09:12 evidence rejected for 09:00 snapshot; existence and entailment separate | 5A.8/9 |
| T-R1-AI-02 | AIR-009/016 D74 | Arbitrary client scope rejected; quota denial precedes call | 5A.8/9 |
These eight proposals supplement, not replace, the 137 named planned baseline IDs. Detailed procedures and reverse mappings pending AUD-070/071.
