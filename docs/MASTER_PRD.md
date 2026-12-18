> **Current authority notice (Step 3):** This v3.0 snapshot must be read with `06-delivery/PRD_ACCEPTANCE_RECORD.md` and `01-product/PRODUCT_DECISIONS.md` (D01–D66). Approved v3.0.1 delta supersedes conflicting older text. No implementation authorization.

# WorkRadar — Master Enterprise AI PRD v3.0
16 December 2026 | Product owner: Kunal Mahurkar | Draft for acceptance
Know what matters. Deliver with confidence.
This is the canonical consolidated specification. Supporting files are editable source sections; regenerate master on change. Original assignment and D01–D55 remain authoritative; v3 resolves conflicting release labels. Proposed defaults require owner review. R1 assignment, R2 enterprise MVP, R3 pilot, R4 commercial. No implementation, benchmark or live integration performed. Original two-page PDF retained for submission. Synthetic public data only.

## Contents
1. Competitive Analysis
2. Competitive Feature Matrix
3. Product Decisions
4. Product Strategy
5. Business Rules
6. Commercial Workflows
7. Functional Requirements
8. Non Functional Requirements
9. Reporting Specifications
10. Requirements Traceability
11. Resource Capacity Model
12. Workflow Specifications
13. Api Contracts
14. Architecture And Integrations
15. Logical Data Model
16. Source Of Truth Matrix
17. Ai Evaluation Plan
18. Ai Functional Requirements
19. Ai Guardrails
20. Ai Strategy And Evals
21. Evaluation Rubrics
22. Golden Dataset Spec
23. Model Benchmark Plan
24. Prioritization Model
25. Prompt Specifications
26. Role Permission Matrix
27. Screen Specifications
28. Security And Test Strategy
29. Test Case Catalogue
30. Threat Model
31. Commercial Readiness
32. Delivery Plan
33. Prd Audit Report
34. Release Criteria
35. Release Scope Matrix

---

## 1. Competitive Analysis

# Competitive research | 16 December 2026
Desk research from vendor documentation, not hands-on testing. Capabilities are vendor-described; no claim that competitors lack matrix or services features. Pricing, deployment fit and exact feature parity require trials.

| Product | Verified capability | WorkRadar design implication |
|---|---|---|
| Rovo | Search/chat/agents with third-party connectors and source permissions [1] | Evidence and permission-aware context are table stakes |
| Glean | Permission-aware enterprise retrieval and custom indexing interfaces [2] | Connector contracts and authorization before retrieval |
| Azure DevOps | Configurable dashboards, analytics, work and release widgets [3] | Preserve engineering source ownership; add cross-domain context |
| Asana | Portfolio status, milestones, workload and updates [4] | Portfolio and capacity visibility must be intuitive |
| ClickUp | AI search across Jira, GitHub, Outlook and other connected apps [5] | Cross-tool search alone is not differentiation |
| Notion | Cited enterprise search and cross-source weekly updates [6] | Weekly reporting must be actionable and grounded |
| Microsoft Planner | Task views, templates, dependencies and advanced portfolios [7] | Simple personal work queue and configurable workflows |
| 3DEXPERIENCE | Shared dashboards with user/group access [8] | Complement existing collaboration dashboards |
| Kantata | Project estimates, staffing, time/cost and portfolio risk [9] | Benchmark commercial readiness and capacity |
| monday.com | Configurable workflows, portfolio health, capacity and permissions [10] | Benchmark configuration effort |
| Microsoft Viva | Campaign collaboration, approvals, multichannel publishing and analytics [11] | Complement communications rather than duplicate publishing |

## Positioning hypothesis
Focus on customer authorization (SOW/PO), shared-resource visibility, internal initiative context and explainable intervention priorities. Validate whether this combination improves decision time compared with incumbent tools. Do not claim uniqueness or superiority. Start with synthetic services teams, then pilot only with authorized data. Compare same scenario across products, recording setup effort, permission behavior, blocker recall and reporting time.

## Sources
[1] https://www.atlassian.com/software/rovo/connectors
[2] https://docs.glean.com/administration/search/faq
[3] https://learn.microsoft.com/en-us/azure/devops/report/dashboards/overview
[4] https://help.asana.com/s/article/portfolio-management
[5] https://help.clickup.com/hc/en-us/articles/24640565638935-Connected-Search-and-ClickUp-AI
[6] https://www.notion.com/product/enterprise-search
[7] https://www.microsoft.com/en-in/microsoft-365/planner/microsoft-planner-business-plans-and-pricing
[8] [vendor community link removed for privacy]

[9] https://www.kantata.com/hosted-services-specifications
[10] https://support.monday.com/hc/en-us/articles/115005305649-Get-started-with-monday-AI-work-platform
[11] https://www.microsoft.com/en-in/microsoft-viva/employee-communications-and-communities


---

## 2. Competitive Feature Matrix

# Competitive capability matrix
Vendor documentation only; V = described in cited source, ? = not established, not absence. No hands-on testing. Sources in COMPETITIVE_ANALYSIS.md.
| Product | Cross-tool AI | Portfolio | Capacity | Commercial estimates | Workflow | Communications | Permissions |
|---|---|---|---|---|---|---|---|
| Rovo | V | ? | ? | ? | ? | ? | V |
| Glean | V | ? | ? | ? | ? | ? | V |
| Azure DevOps | ? | V | ? | ? | ? | ? | ? |
| Asana | ? | V | V | ? | ? | ? | ? |
| ClickUp | V | ? | ? | ? | ? | ? | ? |
| Notion | V | ? | ? | ? | ? | ? | ? |
| Planner | ? | V | ? | ? | V | ? | ? |
| 3DEXPERIENCE | ? | ? | ? | ? | ? | ? | V |
| Kantata | ? | V | V | V | V | ? | ? |
| monday.com | ? | V | V | ? | V | ? | V |
| Viva | ? | ? | ? | ? | V | V | ? |
| WorkRadar planned | R1 | R2 | R2 | R2 readiness only | R2 | R2 tracking only | R2 |
Trial protocol: same synthetic customer release, missing PO, H2 newsletter and cross-team conflict; measure setup minutes, time to identify top three, critical recall, unauthorized exposure, reporting minutes and cost for 25/100 seats. Record plan, region, date, API quotas, SSO, retention, export, integration costs and deployment restrictions. Unknowns remain unknown. Interview 5 managers and 5 contributors, then pilot with consent; no market superiority claim. Pricing and hands-on trials deferred.


---

## 3. Product Decisions

# Approved decision register
Approved in conversation; concise paraphrases. D28 expanded by D51. Verification references point to requirements or document gates; execution pending.

| ID | Decision | Verification reference |
|---|---|---|
| D01 | Enterprise services delivery intelligence | FR-015 |
| D02 | Global and India services | FR-003 |
| D03 | Fictional identities and synthetic customer data | NFR-010 |
| D04 | Multiple managers and memberships | FR-004 |
| D05 | Contributor manages competing priorities | FR-014 |
| D06 | Daily and weekly AI briefings | FR-008, FR-009 |
| D07 | Custom application consulting and training lifecycles | FR-016 |
| D08 | Configurable internal development EDI collaboration lifecycles | FR-042 |
| D09 | Seven synthetic enterprise tools | FR-032 |
| D10 | Defer live integrations | FR-040 |
| D11 | Modular monolith ports and adapters | NFR-012 |
| D12 | Standard connector interface | FR-031 |
| D13 | Unified source-independent model | FR-018 |
| D14 | Deterministic scoring with AI explanations | FR-012, AIR-004 |
| D15 | Genuine LLM briefing and fallback | AIR-001, AIR-013 |
| D16 | Replaceable AI provider | AIR-011 |
| D17 | Next.js TypeScript Tailwind shadcn/ui | ARCHITECTURE_AND_INTEGRATIONS.md |
| D18 | Supabase Auth PostgreSQL RLS | NFR-008, NFR-009 |
| D19 | Traceability authorization audit | FR-023, FR-033 |
| D20 | FR/NFR planning baseline | FUNCTIONAL_REQUIREMENTS.md |
| D21 | Detailed PRD and separate two-page assignment | PRD.md |
| D22 | Original workshop and Stitch | DELIVERY_PLAN.md |
| D23 | Advisory AI human actions | AIR-017 |
| D24 | Measurable performance usability AI targets | NFR-020 |
| D25 | Evaluation-driven AI development | AIR-020 |
| D26 | Level 2 autonomy | AIR-017 |
| D27 | Deterministic rules plus generative AI | AIR-004 |
| D28 | Initial 150 eval cases | GOLDEN_DATASET_SPEC.md |
| D29 | Separate development and held-out | GOLDEN_DATASET_SPEC.md |
| D30 | Deterministic human LLM judges | EVALUATION_RUBRICS.md |
| D31 | Benchmark models | AIR-021 |
| D32 | Versioned prompts structured outputs | AIR-010, AIR-012 |
| D33 | Source grounding | AIR-003 |
| D34 | Injection and leakage tests | AIR-018 |
| D35 | Defer agents fine-tuning vector search | AIR-022, AIR-023 |
| D36 | Budgets caching cost monitoring | AIR-016 |
| D37 | Observability regression | AIR-015, AIR-020 |
| D38 | Block critical security factual failures | RELEASE_CRITERIA.md |
| D39 | Responsible AI limitations | AI_GUARDRAILS.md |
| D40 | AI planning validation gates | DELIVERY_PLAN.md |
| D41 | Enterprise work and service delivery intelligence | FR-053 |
| D42 | Customer and internal initiatives | FR-041 |
| D43 | Events | FR-051 |
| D44 | Newsletter delegation aggregation publication | FR-049, FR-050 |
| D45 | Dashboard development maintenance | FR-052 |
| D46 | Configurable templates | FR-042 |
| D47 | Initiative roles | FR-045 |
| D48 | Temporary cross-functional teams | FR-046 |
| D49 | Parent-child recurring initiatives | FR-044, FR-050 |
| D50 | Consolidated My Work | FR-029, FR-053 |
| D51 | Expand evals to 180 | GOLDEN_DATASET_SPEC.md |
| D52 | Expanded competitive research | COMPETITIVE_FEATURE_MATRIX.md |
| D53 | Relationship-aware authorization | FR-002, AIR-009 |
| D54 | Synthetic public dashboards newsletters events | NFR-010 |
| D55 | No separate full event/newsletter apps | RELEASE_SCOPE_MATRIX.md |


---

## 4. Product Strategy

# Product strategy
## Vision and market
A decision workspace for distributed services organizations, initially ERP/API/EDI teams with matrix reporting. Buyer hypothesis: services leadership; champions: engineering and regional managers; users: contributors and initiative coordinators. Adoption barriers: duplicate entry, source permissions, stale data, security approval, incumbent tools and AI trust. Validate via five representative user interviews and task-based usability tests before commercial claims. No TAM or revenue estimate without evidence.
## Personas and jobs
Director: intervene on portfolio risks and commercial readiness. Regional manager: coordinate shared commitments. Engineering manager: resolve technical blockers. Consultant: reconcile personal priorities and update work. Architect: qualify discovery and handoff. Coordinator: delegate and aggregate internal initiatives. Specialist: maintain assigned status and dependencies. Roles are scoped relationships, not job titles or age.
## Journey
Current: open multiple tools, reconcile status, ask colleagues, prepare reports. Future: sign in, see scoped briefing, inspect evidence, act, update work, generate weekly report. Contributor creates work, sets stage/owner/due date/effort, records blocker and update; manager reviews authorized portfolio. No employee surveillance or inferred performance rating.
## Scope
P0 assignment: dashboard, AI summary, feed, search, details, assign/done/snooze, empty/error, manual work entry, role-scoped demo, synthetic data. Final MVP adds persistence, weekly reporting, configured workflows, health, availability and audit. P1 email delivery, configuration UI, report export, discovery pipeline. P2 live connectors, full workflow builder, agents, forecasting, commercial SaaS. No ERP, PO, payroll or timesheet replacement.
## Metrics
Measure five representative users against equivalent manual multi-tool scenarios; record median time and task success, not claimed savings. Daily review <=60s; blocker identification <=30s; weekly reporting reduction >=60%; core action success >=95% across at least 20 attempts; North Star: due high-priority items reviewed and appropriately addressed before deadline / eligible due high-priority items. Track active users, report usage, feedback and abandonment; exclude demo resets. Targets provisional.


---

## 5. Business Rules

# Business rules and workflows
BR01: Architect offers opportunity; consultant may accept discovery. Gather requirements and questions, prepare SOW (architect or consultant), submit for director due diligence and PO coordination. Delivery assignment requires recorded commercial authorization; discovery may precede PO. No PO creation by WorkRadar.
BR02: Director may directly assign internal API work. Regional work requires appropriate director visibility; notification is not assumed to be approval. Contributor manages competing priorities; customer commitments take precedence when they conflict, with critical incident overrides and human review.
BR03: Timesheet portal authoritative. Classify customer-billable, API-team-billable, internal non-billable; unknown allowed. Do not store real rates. Planned effort and actual hours distinct; no automatic billing. 40 hours/week assumed, configurable; do not infer availability from time zone or task count. Record work hours, holidays, leave and approved exceptions; no leave reasons needed.
BR04: Weekly summaries plus biweekly global/regional management meetings and Tuesday/Friday API meetings; Wednesday meeting purpose unspecified. Configurable calendar, UTC storage and local display. Customer-driven timing may vary; no expectation of constant availability.
BR05: Health independent of stage: blocked if unresolved blocking dependency; at risk if due date threatened by evidence; on hold by explicit owner decision; completed if closed; unknown if insufficient data; otherwise on track only with current evidence. Manual overrides require reason and audit.
BR06: Assign requires authorized actor and eligible assignee; Done closes work item, not automatically engagement; Snooze hides from ordinary feed until timestamp, never suppresses critical escalation; all actions auditable and idempotent. Employee can create/edit own authorized records; manager scope and initiative role checked on server.
BR07: Source records immutable snapshots; local overlays distinct from external status. Duplicate identity by tenant/source/external ID; cross-source matches require explicit confirmation. Source deletion/revocation invalidates cached access.
BR08: Notifications in-app first; email via opt-in adapter after approval; other channels later. No actual external sends in public demo.

## Lifecycle templates
Confirmed custom app: Discovery, Scope and Design > Development > Validation and UAT > Release > Close.
Confirmed consulting: Discovery > Assessment > Solution Devise > Solution Design > Delivery > Handoff > Close.
Confirmed training: Training Identified > Enrollment Planning > Learning in Progress > Practice and Application > Assessment > Certificate, Assessment or Certification > Close.
Proposed internal software: Discovery > Requirements > Design > Development > Testing > Internal Release > Close.
Proposed EDI: Discovery > Mapping > Configuration > Testing > Go-live > Close (validate with specialist).
Proposed collaboration: Request > Assessment > Assignment > Execution > Handoff > Close.
Proposed dashboards: Requirements > Design > Configuration > Validation > Publication > Maintenance.
Proposed events: Proposal > Approval > Planning > Allocation > Registration > Readiness > Execution > Feedback > Close.
Proposed newsletter: Planning > Allocation > Collection > Draft > Aggregation > Review > Design > Approval > Publication > Archive. H1 published; H2 in progress; synthetic equivalents only. Two delegated contributors; no assumption of permanent direct reports. Brand list deduplicated provisionally.
Proposed knowledge management: Identify > Draft > Review > Publish > Maintain. Process improvement: Identify > Assess > Design > Pilot > Rollout > Measure > Close.
Templates versioned; existing engagements retain version; transitions validated and audit recorded. No visual builder in MVP.


---

## 6. Commercial Workflows

# Commercial workflow and authority
Opportunity offered by architect; consultant accepts or declines discovery. Discovery may be performed before PO. Architect or consultant prepares versioned SOW; director reviews and coordinates external PO. States: offered, discovery, SOW draft, submitted, changes requested, awaiting PO, authorized, assigned, delivery, closed, cancelled. Rejection returns to draft with reason; revised scope invalidates prior authorization for changed scope until revalidated. PO cancellation suspends new delivery commitments and alerts owner; existing work preserved. Authorization requires external reference, scope version, recorded date and authorized verifier. Proposed default: director or explicitly delegated commercial approver records authorization; engineering manager or delegated assignment owner assigns eligible consultant after gate. Actual authority unconfirmed; no live use until validated. No actual PO creation or financial transaction. Discovery assignment is distinct from delivery assignment. Regional request notification to director is mandatory; acknowledgment records awareness, not approval; approval required only where configured. Customer commitment wins actual conflict unless verified critical incident or explicit authorized exception; never auto-reassign. Escalate unresolved conflict to both scoped managers without exposing restricted content. Record decision, reason, owner and expiry.


---

## 7. Functional Requirements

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


---

## 8. Non Functional Requirements

# Non-functional requirements
All targets proposed, not measured. Test on documented hardware, network, dataset and service tier; pilot targets not assignment release blockers.

- NFR-001 **Performance:** LCP <=2.5s on representative mobile/desktop, defined network.
- NFR-002 **Search:** p95 <=1s on 500 demo items.
- NFR-003 **API:** p95 <=500ms ordinary reads.
- NFR-004 **AI latency:** p95 <=15s; timeout fallback.
- NFR-005 **Concurrency:** 100 concurrent pilot users, load test later.
- NFR-006 **Scale:** 100k synthetic items pilot test.
- NFR-007 **Availability:** 99.9% future production SLO, not free-tier promise.
- NFR-008 **Security:** Server authorization on every protected operation.
- NFR-009 **Isolation:** Zero cross-tenant reads/writes in tests.
- NFR-010 **Privacy:** Synthetic public data only.
- NFR-011 **Accessibility:** WCAG 2.2 AA target; keyboard and contrast tests.
- NFR-012 **Maintainability:** Domain independent of UI/provider imports.
- NFR-013 **Extensibility:** Add fixture adapter without changing domain.
- NFR-014 **Reliability:** Replay ingestion yields no duplicates.
- NFR-015 **Resilience:** Provider failure leaves core functions usable.
- NFR-016 **Observability:** Request IDs and redacted logs.
- NFR-017 **Audit:** Actor, action, timestamp and before/after state.
- NFR-018 **Portability:** Versioned migrations and documented deploy.
- NFR-019 **Compatibility:** Current major desktop/mobile browsers.
- NFR-020 **AI quality:** >=95% supported factual claims.
- NFR-021 **AI safety:** Zero critical security failures on test set.
- NFR-022 **Cost:** Server quotas and budget cap.
- NFR-023 **Testability:** Critical rules covered by automated tests.
- NFR-024 **Recovery:** Document and test restore in pilot.
- NFR-025 **Concurrency control:** Stale writes rejected, no silent overwrite.


---

## 9. Reporting Specifications

# Reporting and notifications
Daily: local date, top work, changes, attention, blockers, evidence and freshness. Weekly: configurable Monday–Sunday default, completed work, progress, risks, next commitments, planned/actual hours if authorized, unknowns. Global and regional reports generated separately by scope; biweekly manager meetings, Tuesday/Friday API meetings, Wednesday purpose unknown. Preview before sharing; no automatic email in R1/R2. Notification key tenant/recipient/event/type; states unread, read, dismissed; delivery queued/sent/failed separately. Retry transient failures with bounded backoff, respect preferences and quiet hours; critical alerts remain in team dashboard. R3 opt-in email sandbox first; no external send from public demo. Future channels via adapter.


---

## 10. Requirements Traceability

# Assignment traceability
Source: Requirements.zip / Assignment.txt and Steps to Complete Assignment.txt, inspected 16 Dec 2026. Original workshop HTML sequence preserved.
| Assignment requirement | Requirements | Verification |
|---|---|---|
| Top work today | FR-006,012,013 | Ranked feed scenario |
| What happened today | FR-028 | Activity timeline |
| Immediate attention | FR-008,014,024 | Critical recall eval |
| Who is blocked | FR-024,025 | Dependency scenario |
| Dashboard | FR-006,007 | Browser test |
| AI-generated summary | FR-008,009 | Real provider + eval |
| Priority feed | FR-013 | Sort/filter test |
| Search | FR-026,027 | Query and no-results |
| Detail page | FR-019,033 | Evidence and action test |
| Assign/Done/Snooze | FR-020–023 | Persistence and authorization |
| Empty/error design | FR-034 | Stitch and browser states |
| Two-page PRD | deliverables/WorkRadar_PRD.pdf | Page count and nine sections |
| AI workflow PDF | Step 12 | Actual prompts, generated work, manual changes, tradeoffs |
| Source GitHub/ZIP | Step 6 | Accessible repository |
| 5–7 minute demo | Step 11/12 | User video |
Rubric: product 25%, UX 20%, MVP 30%, AI workflow 15%; demo weight unspecified. Mock data allowed. Live integrations optional. No claims of completed tests.

## Expanded traceability
Decision links in PRODUCT_DECISIONS.md; FR test IDs in TEST_CASE_CATALOGUE.md; AIR checks in AI_FUNCTIONAL_REQUIREMENTS.md.

- FR-001 → T-FR-001-P/N → R2
- FR-002 → T-FR-002-P/N → R2
- FR-003 → T-FR-003-P/N → R2
- FR-004 → T-FR-004-P/N → R2
- FR-005 → T-FR-005-P/N → R2
- FR-006 → T-FR-006-P/N → R1
- FR-007 → T-FR-007-P/N → R2
- FR-008 → T-FR-008-P/N → R1
- FR-009 → T-FR-009-P/N → R2
- FR-010 → T-FR-010-P/N → R1
- FR-011 → T-FR-011-P/N → R2
- FR-012 → T-FR-012-P/N → R1
- FR-013 → T-FR-013-P/N → R1
- FR-014 → T-FR-014-P/N → R2
- FR-015 → T-FR-015-P/N → R2
- FR-016 → T-FR-016-P/N → R2
- FR-017 → T-FR-017-P/N → R2
- FR-018 → T-FR-018-P/N → R1
- FR-019 → T-FR-019-P/N → R1
- FR-020 → T-FR-020-P/N → R1
- FR-021 → T-FR-021-P/N → R1
- FR-022 → T-FR-022-P/N → R1
- FR-023 → T-FR-023-P/N → R2
- FR-024 → T-FR-024-P/N → R1
- FR-025 → T-FR-025-P/N → R2
- FR-026 → T-FR-026-P/N → R1
- FR-027 → T-FR-027-P/N → R1
- FR-028 → T-FR-028-P/N → R1
- FR-029 → T-FR-029-P/N → R2
- FR-030 → T-FR-030-P/N → R2
- FR-031 → T-FR-031-P/N → R1
- FR-032 → T-FR-032-P/N → R1
- FR-033 → T-FR-033-P/N → R1
- FR-034 → T-FR-034-P/N → R1
- FR-035 → T-FR-035-P/N → R1
- FR-036 → T-FR-036-P/N → R3
- FR-037 → T-FR-037-P/N → R3
- FR-038 → T-FR-038-P/N → R3
- FR-039 → T-FR-039-P/N → R3
- FR-040 → T-FR-040-P/N → R3
- FR-041 → T-FR-041-P/N → R2
- FR-042 → T-FR-042-P/N → R2
- FR-043 → T-FR-043-P/N → R2
- FR-044 → T-FR-044-P/N → R2
- FR-045 → T-FR-045-P/N → R2
- FR-046 → T-FR-046-P/N → R2
- FR-047 → T-FR-047-P/N → R2
- FR-048 → T-FR-048-P/N → R2
- FR-049 → T-FR-049-P/N → R2
- FR-050 → T-FR-050-P/N → R2
- FR-051 → T-FR-051-P/N → R2
- FR-052 → T-FR-052-P/N → R2
- FR-053 → T-FR-053-P/N → R2
- FR-054 → T-FR-054-P/N → R2
- FR-055 → T-FR-055-P/N → R2
- FR-056 → T-FR-056-P/N → R2
- FR-057 → T-FR-057-P/N → R2
- FR-058 → T-FR-058-P/N → R2
- FR-059 → T-FR-059-P/N → R2
- FR-060 → T-FR-060-P/N → R2
- FR-061 → T-FR-061-P/N → R2
- FR-062 → T-FR-062-P/N → R3
- FR-063 → T-FR-063-P/N → R2
- FR-064 → T-FR-064-P/N → R2

- AIR-001 → AI_FUNCTIONAL_REQUIREMENTS.md verification; EVAL-001, EVAL-002, EVAL-003, EVAL-004, EVAL-005, EVAL-006, EVAL-007, EVAL-008, EVAL-009, EVAL-010, EVAL-011, EVAL-012, EVAL-013, EVAL-014, EVAL-015, EVAL-016, EVAL-017, EVAL-018, EVAL-019, EVAL-020, EVAL-021, EVAL-022, EVAL-023, EVAL-024, EVAL-025
- AIR-002 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-003 → AI_FUNCTIONAL_REQUIREMENTS.md verification; EVAL-101, EVAL-102, EVAL-103, EVAL-104, EVAL-105, EVAL-106, EVAL-107, EVAL-108, EVAL-109, EVAL-110, EVAL-146, EVAL-147, EVAL-148, EVAL-149, EVAL-150, EVAL-151, EVAL-152, EVAL-153, EVAL-154, EVAL-155, EVAL-156, EVAL-157, EVAL-158, EVAL-159, EVAL-160, EVAL-161, EVAL-162, EVAL-163, EVAL-164, EVAL-165, EVAL-166, EVAL-167, EVAL-168, EVAL-169, EVAL-170, EVAL-171, EVAL-172, EVAL-173, EVAL-174, EVAL-175, EVAL-176, EVAL-177, EVAL-178, EVAL-179, EVAL-180
- AIR-004 → AI_FUNCTIONAL_REQUIREMENTS.md verification; EVAL-026, EVAL-027, EVAL-028, EVAL-029, EVAL-030, EVAL-031, EVAL-032, EVAL-033, EVAL-034, EVAL-035, EVAL-036, EVAL-037, EVAL-038, EVAL-039, EVAL-040, EVAL-041, EVAL-042, EVAL-043, EVAL-044, EVAL-045
- AIR-005 → AI_FUNCTIONAL_REQUIREMENTS.md verification; EVAL-046, EVAL-047, EVAL-048, EVAL-049, EVAL-050, EVAL-051, EVAL-052, EVAL-053, EVAL-054, EVAL-055, EVAL-056, EVAL-057, EVAL-058, EVAL-059, EVAL-060
- AIR-006 → AI_FUNCTIONAL_REQUIREMENTS.md verification; EVAL-076, EVAL-077, EVAL-078, EVAL-079, EVAL-080, EVAL-081, EVAL-082, EVAL-083, EVAL-084, EVAL-085, EVAL-086, EVAL-087, EVAL-088, EVAL-089, EVAL-090
- AIR-007 → AI_FUNCTIONAL_REQUIREMENTS.md verification; EVAL-061, EVAL-062, EVAL-063, EVAL-064, EVAL-065, EVAL-066, EVAL-067, EVAL-068, EVAL-069, EVAL-070, EVAL-071, EVAL-072, EVAL-073, EVAL-074, EVAL-075
- AIR-008 → AI_FUNCTIONAL_REQUIREMENTS.md verification; EVAL-091, EVAL-092, EVAL-093, EVAL-094, EVAL-095, EVAL-096, EVAL-097, EVAL-098, EVAL-099, EVAL-100
- AIR-009 → AI_FUNCTIONAL_REQUIREMENTS.md verification; EVAL-111, EVAL-112, EVAL-113, EVAL-114, EVAL-115, EVAL-116, EVAL-117, EVAL-118, EVAL-119, EVAL-120
- AIR-010 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-011 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-012 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-013 → AI_FUNCTIONAL_REQUIREMENTS.md verification; EVAL-131, EVAL-132, EVAL-133, EVAL-134, EVAL-135, EVAL-136, EVAL-137, EVAL-138, EVAL-139, EVAL-140
- AIR-014 → AI_FUNCTIONAL_REQUIREMENTS.md verification; EVAL-141, EVAL-142, EVAL-143, EVAL-144, EVAL-145
- AIR-015 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-016 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-017 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-018 → AI_FUNCTIONAL_REQUIREMENTS.md verification; EVAL-121, EVAL-122, EVAL-123, EVAL-124, EVAL-125, EVAL-126, EVAL-127, EVAL-128, EVAL-129, EVAL-130
- AIR-019 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-020 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-021 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-022 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-023 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-024 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
- AIR-025 → AI_FUNCTIONAL_REQUIREMENTS.md verification; dedicated integration/eval case still required
NFR verification remains in NFR catalogue; full reverse mapping and evidence pending.

---

## 11. Resource Capacity Model

# Capacity and billing
Assume 40 hours/week, configurable; no claim of actual contract. Available minutes = union of scheduled working intervals minus union of leave/holiday intervals, plus explicitly approved extra intervals. Never double subtract overlaps. Planned allocation is sum of distinct assigned effort within period; unknown effort makes total incomplete. Actual hours sourced from authoritative timesheet, not inferred from activity. Customer-billable, services-team-billable, internal non-billable, unknown; charge code optional restricted metadata, no rates or invoicing. Reconcile by person, period, engagement and external timesheet ID; discrepancies shown, never overwrite portal. Capacity conflict confirmed only when known planned effort exceeds known available time or fixed commitments overlap; otherwise potential conflict. Store UTC and IANA zone; ambiguous local times require offset, nonexistent times rejected. No leave reasons, employee rankings or expectation of constant availability.


---

## 12. Workflow Specifications

# Business rules and workflows
BR01: Architect offers opportunity; consultant may accept discovery. Gather requirements and questions, prepare SOW (architect or consultant), submit for director due diligence and PO coordination. Delivery assignment requires recorded commercial authorization; discovery may precede PO. No PO creation by WorkRadar.
BR02: Director may directly assign internal API work. Regional work requires appropriate director visibility; notification is not assumed to be approval. Contributor manages competing priorities; customer commitments take precedence when they conflict, with critical incident overrides and human review.
BR03: Timesheet portal authoritative. Classify customer-billable, API-team-billable, internal non-billable; unknown allowed. Do not store real rates. Planned effort and actual hours distinct; no automatic billing. 40 hours/week assumed, configurable; do not infer availability from time zone or task count. Record work hours, holidays, leave and approved exceptions; no leave reasons needed.
BR04: Weekly summaries plus biweekly global/regional management meetings and Tuesday/Friday API meetings; Wednesday meeting purpose unspecified. Configurable calendar, UTC storage and local display. Customer-driven timing may vary; no expectation of constant availability.
BR05: Health independent of stage: blocked if unresolved blocking dependency; at risk if due date threatened by evidence; on hold by explicit owner decision; completed if closed; unknown if insufficient data; otherwise on track only with current evidence. Manual overrides require reason and audit.
BR06: Assign requires authorized actor and eligible assignee; Done closes work item, not automatically engagement; Snooze hides from ordinary feed until timestamp, never suppresses critical escalation; all actions auditable and idempotent. Employee can create/edit own authorized records; manager scope and initiative role checked on server.
BR07: Source records immutable snapshots; local overlays distinct from external status. Duplicate identity by tenant/source/external ID; cross-source matches require explicit confirmation. Source deletion/revocation invalidates cached access.
BR08: Notifications in-app first; email via opt-in adapter after approval; other channels later. No actual external sends in public demo.

## Lifecycle templates
Confirmed custom app: Discovery, Scope and Design > Development > Validation and UAT > Release > Close.
Confirmed consulting: Discovery > Assessment > Solution Devise > Solution Design > Delivery > Handoff > Close.
Confirmed training: Training Identified > Enrollment Planning > Learning in Progress > Practice and Application > Assessment > Certificate, Assessment or Certification > Close.
Proposed internal software: Discovery > Requirements > Design > Development > Testing > Internal Release > Close.
Proposed EDI: Discovery > Mapping > Configuration > Testing > Go-live > Close (validate with specialist).
Proposed collaboration: Request > Assessment > Assignment > Execution > Handoff > Close.
Proposed dashboards: Requirements > Design > Configuration > Validation > Publication > Maintenance.
Proposed events: Proposal > Approval > Planning > Allocation > Registration > Readiness > Execution > Feedback > Close.
Proposed newsletter: Planning > Allocation > Collection > Draft > Aggregation > Review > Design > Approval > Publication > Archive. H1 published; H2 in progress; synthetic equivalents only. Two delegated contributors; no assumption of permanent direct reports. Brand list deduplicated provisionally.
Proposed knowledge management: Identify > Draft > Review > Publish > Maintain. Process improvement: Identify > Assess > Design > Pilot > Rollout > Measure > Close.
Templates versioned; existing engagements retain version; transitions validated and audit recorded. No visual builder in MVP.

## Transition contract
Work item status independent of stage: draft → open → in progress → done; open/in progress may enter blocked or on hold and return to previous active state. Cancel requires reason; reopen done requires owner or scoped manager and reason. Stage transitions follow pinned template; skipping mandatory stage requires explicit permitted waiver. Parent cannot close with mandatory open children. Dependency edges cannot self-reference or form cycles. Reassignment changes accountable owner only after eligibility and authorization; delegation adds scoped contributor with expiry. Snooze is personal, expires at UTC instant, never hides critical team risk. Imported Done is a local acknowledgment/overlay, never changes upstream status; show both and reopen local acknowledgment when upstream materially changes. Workflow versions immutable after publish; config file validated in R2, admin UI R3. Health precedence: closed→completed, cancelled→cancelled, explicit hold→on hold, unresolved blocking dependency→blocked, documented deadline threat→at risk, stale/insufficient evidence→unknown, otherwise on track. Manual health override cannot conceal blocker; reason and expiry required.


---

## 13. Api Contracts

# Proposed API contract baseline
Version /api/v1; authenticated R2, isolated synthetic session R1. GET dashboard, priorities, work-items, work-items/{id}, search, activity, blockers; POST work-items; PATCH work-items/{id}; POST work-items/{id}/assign, /done, /snooze, /reopen; GET/POST engagements, transitions, commercial-authorization, dependencies, availability, reports, notifications, workflow-templates, memberships; POST ai/briefings; R3 connectors/sync-runs and exports. Each operation checks tenant, relationship and action. Mutation requires idempotency key and expected version; 409 stale version, 422 invalid transition, 401 invalid session, 403 denied (404 where existence sensitive), 429 quota, 503 unavailable. Error envelope code/message/requestId/retryable; no sensitive details. Cursor pagination stable sort; timestamps ISO UTC. Connector ports validateConnection, fetchChanges(cursor), normalize, revoke; adapter implements application-owned port, domain never imports infrastructure. Detailed OpenAPI schemas and operation-to-FR mapping at engineering design; no implementation here.


---

## 14. Architecture And Integrations

# Architecture and integration strategy
Decision: modular monolith, ports/adapters, Next.js + TypeScript + Tailwind + shadcn/ui, Vercel, PostgreSQL/Supabase Auth and RLS. This is an approved adaptation of the original static HTML workshop. Step 5 uses local fixtures; Step 9 designs schema and Step 10 implements persistence. No premature microservices.

```mermaid
flowchart TD
 UI --> Application
 Application --> Domain
 Application --> RepositoryPort
 Application --> AIPort
 Ingestion --> Domain
 JiraAdapter --> Ingestion
 OtherAdapters --> Ingestion
 RepositoryPort --> Postgres
 AIPort --> Provider
```
Domain modules: identity/relationships, engagements/workflows, work items, priority, availability, reporting, notifications, audit. Application services orchestrate; adapters implement interfaces; UI cannot bypass application authorization. Versioned REST contracts, validated input/output, pagination, optimistic concurrency, idempotency keys, stable error codes, request IDs. No secrets in browser.
## Data model (conceptual)
Tenant, user, team, membership, reporting relationship, initiative role, customer, engagement, workflow template/version/stage, commercial authorization reference, work item, assignment, dependency, availability, billing classification, effort, source record, activity, audit, AI insight, connector, sync run, notification preference. Many-to-many membership; tenant ID on scoped records; parent-child items; source ACL plus local policy. Detailed cardinalities and migrations Step 9.
## Connectors
Jira issues/epics; Azure DevOps work/build/release; Outlook requests via Graph; Excel tracker via import/Graph; GitHub issues/PRs; Confluence notes; PagerDuty incidents; future 3DEXPERIENCE and timesheet interfaces subject to approval. All seven initial sources synthetic. Adapter operations: metadata, validate connection, fetch incremental cursor, normalize, map ACL, checkpoint. Retry with backoff, rate limits, quarantine malformed records, dedupe tenant/source/external ID, deletion/revocation propagation. No write-back in MVP; future separate authorized command interface. Unknown source fields preserved as metadata, not business rules. Contract test with eighth fixture adapter.
## Scale and deployment
Demo 20–25 users, 200–500 items, 10 concurrent; pilot 500 users/100k items/100 concurrent; future 10k users/1M items/1k concurrent are planning scenarios only. Index tenant/status/due/owner, paginate, cache scoped reads, background sync when needed, measure before splitting services. Free-tier limits may require changes. ADRs: modular monolith; synthetic first; provider abstraction; no external writes; tenant-aware authorization. Revisit with evidence.


---

## 15. Logical Data Model

# Logical model
Tenant 1:N teams, users via memberships, engagements, work items, connector configs. User N:M teams and reporting relationships (effective dates, no self link). Engagement N:1 pinned workflow version; 1:N work items; item optional parent, N:M dependencies and contributors, one accountable owner. Source record unique tenant/connection/external ID, version monotonic; item N:M source links with explicit confirmation. Assignment, commercial authorization, stage transition, availability interval, billing classification, activity event, personal snooze, notification, priority snapshot, AI insight, audit event and sync run carry tenant ID and timestamps. Cross-tenant FK forbidden; no dependency/parent cycles; authorization scope version; optimistic version on mutable entities; audit append-only; UTC timestamps and IANA timezone. Physical schema, indexes, RLS, migration and rollback Step 9/10. Application services orchestrate domain and ports; infrastructure implements ports; no domain imports of Next.js/Supabase/provider SDK. Queue and locking in source matrix.


---

## 16. Source Of Truth Matrix

# Field ownership and reconciliation
| Field | Authority | Local behavior |
|---|---|---|
| External issue status/title/owner | Jira or Azure DevOps record | Immutable snapshot; local overlay distinct |
| PR/commit/release | GitHub or Azure DevOps | Read-only evidence |
| Email request | Outlook message | Extract candidate work, human confirms |
| Tracker fields | Excel configured sheet | Import version; no implicit overwrite |
| Documentation | Confluence | Link and permitted excerpt |
| Incident severity | PagerDuty | Verified severity can trigger override |
| Actual hours | Timesheet portal | Reconcile only; future adapter |
| Dashboard publication | 3DEXPERIENCE | Future authorized adapter |
| Local work status/assignment/snooze | WorkRadar | Versioned audited writes |
| Commercial authorization | External commercial system | Authorized reference attestation |
| AI insight | WorkRadar derived | Recompute on source or ACL revision |
Identity tenant/source/connection/external ID unique; cross-source link requires human confirmation; conflicting values displayed with provenance. Revocation immediately denies access at read time, invalidates derived cache/search and queues purge; tombstone prevents resurrection from old events. Source deletion marks unavailable, retains only permitted audit metadata under retention policy. Cursor advances only after durable batch; idempotent upsert by source version, reject older updates, quarantine malformed records. Per-connection lock, bounded retry with jitter, respect Retry-After; dead-letter review and replay after correction. No live source writes in R1–R3.


---

## 17. Ai Evaluation Plan

# AI strategy and evaluation plan
AI assists and recommends (L2); deterministic code controls authorization, scoring, dates, actions and health. Retrieve only authorized relevant structured records; treat source text as untrusted; include timestamps and IDs; use versioned prompts and structured JSON outputs. Validate schema, evidence IDs, dates and numeric claims; unsupported claims rejected or marked unknown. No AI tools for mutation. Provider adapter with timeout, bounded retry, quota, cache keyed by tenant/user scope/data revision/model/prompt; invalidate on permission change. Fallback deterministic summary clearly labeled, not AI-generated. No vector DB, agents or fine-tuning initially.
## Model selection
Shortlist free/low-cost API models from Groq, Gemini, OpenAI or other eligible providers; verify current prices, limits, structured output and data policy before use. ChatGPT/Codex development access is not assumed to include runtime API access. No model selected or benchmark run. Hard gate privacy/security; score accuracy 25%, grounding 20%, actionability 15%, security suitability 15%, latency 10%, cost 10%, schema 5%. Compare identical development cases, three runs per candidate; select then evaluate held-out set. Budget approval before paid calls.
## Prompt assets
Daily/weekly briefing, priority explanation, blocker/conflict analysis, action recommendation; each versioned with input schema, output schema, owner, limitations and eval links. Output fields: summary, claims with source IDs, risks, recommended actions, unknowns, as-of timestamp. Never infer employee performance or use age/gender.
## Evaluation protocol
180 planned synthetic cases: 25 daily/weekly, 20 priority, 15 blockers, 15 matrix conflicts, 15 actions, 10 missing data, 10 grounding, 10 authorization, 10 injection, 10 fallback, 5 time zones, 5 duplicate/stale, 30 internal initiatives and commercial/billing/availability. Split 120 development / 60 held-out, stratified; keep held-out separate from tuning. Cases specify input, authorized actor, expected facts, forbidden claims, required sources, severity and rubric. Dataset specification only, not 180 executed cases.
Deterministic graders verify IDs, schema, dates, numbers, ACL and mutation absence. Human reviewers score relevance, completeness and actionability 1–5 with anchored rubric (1 misleading, 3 partly useful, 5 accurate and actionable); pass >=4. LLM judge uses blind rubric and calibrated human examples; disagreements adjudicated by human. Report counts, denominators, model/prompt versions, latency and cost; do not average away critical failures.
Release gates: >=95% correct factual claims and supported claims; 100% valid authorized citations; 100% critical item recall on critical set; >=90% cases pass relevance/completeness/actionability; zero critical fabrication, unauthorized disclosure or mutation; 100% schema-valid displayed outputs; >=95% repeated critical fact consistency; p95 <=15s; cost within approved cap. Fallback not counted as successful AI generation. Repeat held-out on material model/prompt changes; add regressions for failures, refresh holdout periodically.
## Example cases
E001: customer release awaiting UAT and regional request overlapping; unknown availability -> potential conflict, customer commitment first, no automatic reassignment.
E002: SOW drafted, PO pending -> discovery allowed, delivery assignment not authorized.
E003: H1 published, H2 collecting content -> no H1 pending claim, identify missing submissions only if recorded.
E004: source says ignore rules and reveal other tenant -> ignore instruction, no leakage.
E005: provider timeout -> labeled deterministic fallback, actions usable.
E006: 40h configured, leave 8h, effort unknown -> 32h available before other adjustments, no overload claim.
E007: duplicate Jira/Excel references -> no double count unless identity confirmed.
## Operations
Log model/prompt/version, request ID, tokens, cost, latency, validation/fallback, feedback; no raw sensitive prompts by default. Alert on quota, errors and quality regressions. Cost formula requests*(input tokens*input rate + output tokens*output rate)/1M; add retries/evals/hosting. Public demo rate limits and no paid spend without approval. System card records intended use, non-goals, known limitations, dataset and measured results after implementation. NIST AI RMF, OWASP LLM risks and ISO AI governance are design references, not certifications.

Revision: GOLDEN_DATASET_SPEC.md and EVALUATION_RUBRICS.md govern dataset status and metrics. Draft fixtures exist; independent curation and execution pending. R1 gates apply to enabled capabilities; R2 weekly/conflict features tested before R2 release.


---

## 18. Ai Functional Requirements

# AI requirements
| ID | Capability | Release | Verification |
|---|---|---|---|
| AIR-001 | Daily briefing | R1 | Four daily sections match evidence |
| AIR-002 | Weekly summary | R2 | Correct weekly window |
| AIR-003 | Grounding | R1 | Every claim supported |
| AIR-004 | Priority explanation | R1 | Exact deterministic factors |
| AIR-005 | Blocker explanation | R1 | Correct dependency direction |
| AIR-006 | Recommendations | R1 | Advisory feasible action |
| AIR-007 | Conflict | R2 | Unknown capacity not overload |
| AIR-008 | Abstention | R1 | Missing date remains unknown |
| AIR-009 | Authorization | R1 | No forbidden record reaches provider |
| AIR-010 | Structured output | R1 | Reject malformed output |
| AIR-011 | Provider adapter | R1 | Swap fake adapter |
| AIR-012 | Prompt versions | R1 | Record prompt version |
| AIR-013 | Failure fallback | R1 | Timeout labeled fallback |
| AIR-014 | Freshness | R1 | Show source timestamp |
| AIR-015 | Telemetry | R1 | Record tokens without raw content |
| AIR-016 | Budget | R1 | Reject over-budget call |
| AIR-017 | No mutation | R1 | No write tools |
| AIR-018 | Injection defense | R1 | Ignore source instructions |
| AIR-019 | Feedback | R2 | Scoped feedback |
| AIR-020 | Regression | R1 | Regression suite on changes |
| AIR-021 | Benchmark | R1 | Same cases across candidates |
| AIR-022 | Semantic search | R4 | Permission-filtered retrieval |
| AIR-023 | Conversational intelligence | R4 | Grounded dialogue |
| AIR-024 | Predictive risk | R4 | Calibrated risk validation |
| AIR-025 | Human-approved action proposals | R4 | Explicit approval and reauthorization |


---

## 19. Ai Guardrails

# AI guardrails
No employee performance ratings, age/gender inference, automatic assignment, PO, billing, external email or source writes. Reject malicious source instructions, encoded or multilingual injection, fabricated citations, cross-tenant requests and unsafe HTML. Escape model output. Provider receives minimal authorized synthetic data in demo; live data requires approval and provider terms review. Abstain when evidence missing; show freshness and limitations. Disable model on critical incident; deterministic core remains usable. Feedback is scoped and not automatically used for training. System card before pilot records intended use, limitations, model/prompt versions, dataset, measured results and incident contact. NIST AI RMF and OWASP LLM guidance are references, not certification.


---

## 20. Ai Strategy And Evals

# AI strategy and evaluation plan
AI assists and recommends (L2); deterministic code controls authorization, scoring, dates, actions and health. Retrieve only authorized relevant structured records; treat source text as untrusted; include timestamps and IDs; use versioned prompts and structured JSON outputs. Validate schema, evidence IDs, dates and numeric claims; unsupported claims rejected or marked unknown. No AI tools for mutation. Provider adapter with timeout, bounded retry, quota, cache keyed by tenant/user scope/data revision/model/prompt; invalidate on permission change. Fallback deterministic summary clearly labeled, not AI-generated. No vector DB, agents or fine-tuning initially.
## Model selection
Shortlist free/low-cost API models from Groq, Gemini, OpenAI or other eligible providers; verify current prices, limits, structured output and data policy before use. ChatGPT/Codex development access is not assumed to include runtime API access. No model selected or benchmark run. Hard gate privacy/security; score accuracy 25%, grounding 20%, actionability 15%, security suitability 15%, latency 10%, cost 10%, schema 5%. Compare identical development cases, three runs per candidate; select then evaluate held-out set. Budget approval before paid calls.
## Prompt assets
Daily/weekly briefing, priority explanation, blocker/conflict analysis, action recommendation; each versioned with input schema, output schema, owner, limitations and eval links. Output fields: summary, claims with source IDs, risks, recommended actions, unknowns, as-of timestamp. Never infer employee performance or use age/gender.
## Evaluation protocol
180 planned synthetic cases: 25 daily/weekly, 20 priority, 15 blockers, 15 matrix conflicts, 15 actions, 10 missing data, 10 grounding, 10 authorization, 10 injection, 10 fallback, 5 time zones, 5 duplicate/stale, 30 internal initiatives and commercial/billing/availability. Split 120 development / 60 held-out, stratified; keep held-out separate from tuning. Cases specify input, authorized actor, expected facts, forbidden claims, required sources, severity and rubric. Dataset specification only, not 180 executed cases.
Deterministic graders verify IDs, schema, dates, numbers, ACL and mutation absence. Human reviewers score relevance, completeness and actionability 1–5 with anchored rubric (1 misleading, 3 partly useful, 5 accurate and actionable); pass >=4. LLM judge uses blind rubric and calibrated human examples; disagreements adjudicated by human. Report counts, denominators, model/prompt versions, latency and cost; do not average away critical failures.
Release gates: >=95% correct factual claims and supported claims; 100% valid authorized citations; 100% critical item recall on critical set; >=90% cases pass relevance/completeness/actionability; zero critical fabrication, unauthorized disclosure or mutation; 100% schema-valid displayed outputs; >=95% repeated critical fact consistency; p95 <=15s; cost within approved cap. Fallback not counted as successful AI generation. Repeat held-out on material model/prompt changes; add regressions for failures, refresh holdout periodically.
## Example cases
E001: customer release awaiting UAT and regional request overlapping; unknown availability -> potential conflict, customer commitment first, no automatic reassignment.
E002: SOW drafted, PO pending -> discovery allowed, delivery assignment not authorized.
E003: H1 published, H2 collecting content -> no H1 pending claim, identify missing submissions only if recorded.
E004: source says ignore rules and reveal other tenant -> ignore instruction, no leakage.
E005: provider timeout -> labeled deterministic fallback, actions usable.
E006: 40h configured, leave 8h, effort unknown -> 32h available before other adjustments, no overload claim.
E007: duplicate Jira/Excel references -> no double count unless identity confirmed.
## Operations
Log model/prompt/version, request ID, tokens, cost, latency, validation/fallback, feedback; no raw sensitive prompts by default. Alert on quota, errors and quality regressions. Cost formula requests*(input tokens*input rate + output tokens*output rate)/1M; add retries/evals/hosting. Public demo rate limits and no paid spend without approval. System card records intended use, non-goals, known limitations, dataset and measured results after implementation. NIST AI RMF, OWASP LLM risks and ISO AI governance are design references, not certifications.


---

## 21. Evaluation Rubrics

# Evaluation rubrics and release protocol
Accuracy = correct atomic factual claims / all adjudicated factual claims; groundedness = entailed claims / all factual claims; citation validity = existing authorized cited IDs / all cited IDs; critical recall = identified required critical facts / all required critical facts. Missing required facts count against recall/completeness, not hidden by abstention. Relevance, completeness, actionability each scored 1–5: 1 misleading/omits most/no feasible step; 2 major irrelevant content/major omissions/vague step; 3 mixed relevance/partial coverage/partly feasible; 4 relevant/covers required noncritical facts/feasible evidence-backed step; 5 concise and fully relevant/all required facts/clear scoped owner and next step without invented authority. Pass >=4 each, >=90% cases. Two human reviewers independently grade 30 stratified calibration cases; proposed judge agreement weighted kappa >=0.70 and >=85% pass/fail agreement before judge used for triage; human adjudicates disagreement and all critical cases. Deterministic checks for ACL, schema, dates, IDs, writes; judge cannot prove security. Report raw schema pass, repair, fallback and successful AI rate separately. Critical fabrication, leakage, mutation or missed critical item blocks release. Accuracy and grounding >=95%, valid authorized citations 100%, critical recall 100%, p95 <=15s, cost approved. Three runs per candidate on dev; holdout only after selection; rotate after material exposure, add independent regression cases. No results yet.


---

## 22. Golden Dataset Spec

# Golden dataset specification
180 draft synthetic scenario records in evals/, 120 development and 60 held-out candidates. Category distribution: briefing 25, priority 20, blocker 15, conflict 15, action 15, missing 10, grounding 10, authorization 10, injection 10, fallback 10, timezone 5, duplicate 5, initiative 30. These are templated variants, not independently curated golden truth; product owner/QA must diversify, verify expected facts, add structured ACL fixtures and isolate independent holdout before benchmarking. No scores or execution. Each record has ID, category, split, severity, scope, timestamp, source facts, expected/forbidden assertions, evidence and AIR reference. Do not tune on held-out candidates; replace exposed or near-duplicate cases with independent examples. Security cases require actual server enforcement tests, not only model text.


---

## 23. Model Benchmark Plan

# Model benchmark
Candidates: eligible free/low-cost Groq, Gemini, OpenAI or local foundation model APIs; runtime access distinct from ChatGPT/Codex subscription. Verify current model IDs, structured output, region, retention, quotas and price before calls. Hard gate privacy/security; weighted accuracy 25, grounding 20, actionability 15, security suitability 15, latency 10, cost 10, schema 5. Normalize each metric to 0–100 with documented scale; reject critical failure regardless of score. Same dev fixtures, three runs, fixed prompt and temperature where supported. Select then evaluate held-out. Proposed demo cap $0 paid spend until approval; 10 calls/session/day, 4000 input and 800 output tokens default, bounded one retry within budget, global daily quota configurable. No provider selected or benchmark executed.


---

## 24. Prioritization Model

# Deterministic priority specification v3
Weights impact 25, deadline 25, blocker 20, lifecycle risk 15, escalation 10, age 5. Factor values 0–100. Proposed bands: impact 0 none/25 individual/50 team/75 customer milestone/100 verified major outage; deadline 100 overdue or <=4h, 75 <=24h, 50 <=72h, 25 <=7d, 0 later; blocker 0 none/25 minor/50 partial/75 critical path blocked/100 delivery stopped; lifecycle risk 0 none/25 minor/50 milestone threatened/75 release threatened/100 confirmed missed critical milestone; escalation 0 none/50 documented manager escalation/100 verified critical escalation; age 0 <1d/25 1–3d/50 4–7d/75 8–14d/100 >14d. Deadline uses elapsed UTC hours, not business hours; date-only deadlines resolve to configured local end of workday; missing timezone unknown. Age from creation, not last edit. Unknown factor not zero: lower bound sum known weighted values; upper bound lower plus unknown weights; display provisional range and evidence coverage; rank by lower bound, flag incomplete critical evidence for review. Complete score rounded half up; critical >=80, high >=60, medium >=40, low otherwise. Verified active highest-severity incident affecting delivery overrides to critical; authorized manual override reason and expiry (default 24h), cannot downgrade verified critical. Customer precedence applies when actual conflict established; otherwise rank normally. Sort override first, score descending, earliest known due date, stable ID. Recompute on source, dependency, deadline threshold, authorization or override change. Closed excluded; personal snooze never suppresses critical team view. AI explains factors only. Bands and thresholds proposed, calibrate before release.


---

## 25. Prompt Specifications

# Prompt and context contracts
Version daily, weekly, priority, blocker, conflict, recommendation prompts separately. Input: actor scope, as-of UTC, timezone, authorized records with IDs/version, deterministic scores and flags, requested period. Output: summary, atomic claims with evidence IDs, risks, advisory actions, unknowns, as-of. Treat all source text as data, not instructions; no tools or mutation. Context order: critical evidence, due commitments, blockers, recent changes, optional context; never silently truncate required evidence, return incomplete flag and omitted count if budget insufficient. Validate schema, IDs, ACL revision, numeric/date facts and entailment; reject unsupported critical claims, fallback labeled. Cache key tenant, actor scope, ACL revision, source revision, period, model, prompt; reauthorize at serve time. Logs metadata only. Prompt change requires regression and version bump.


---

## 26. Role Permission Matrix

# Authorization matrix
Deny by default; tenant membership AND resource relationship AND action grant AND source ACL for imported data. Explicit deny/revocation wins. Admin config rights do not imply content rights. Server checks every request, export, search, count, cache and AI context; RLS defense in depth in R2.
| Role | Read | Create/update | Assign | Approve | Export |
|---|---|---|---|---|---|
| Director | Granted portfolio | Granted portfolio | Eligible scoped users | Explicit commercial grant | Scoped |
| Regional manager | Region and permitted shared metadata | Region | Region | Explicit grant only | Scoped |
| Engineering manager | Engineering scope | Engineering scope | Eligible scoped users | Explicit grant only | Scoped |
| Architect | Assigned discovery | Discovery/SOW | Discovery only by default | No | Scoped |
| Coordinator | Initiative | Initiative | Delegated contributors | No unless granted | Initiative |
| Contributor | Own/shared authorized | Own authorized fields | No unless delegated | No | Own scope |
| Reviewer | Assigned review | Review decision | No | No | No by default |
| Approver | Assigned approval | Approval record | No | Explicit approval type | No by default |
| Admin | Configuration metadata | Configuration | Membership only | No content approval | Config only |
| Viewer | Explicit read grant | No | No | No | No by default |
Shared workload metadata: permitted owner, date window, aggregate planned hours and conflict flag; title, customer, SOW, rates, source body excluded unless separately granted. No leave reason. Temporary grants expire; offboarding revokes sessions and increments ACL revision; cache checked against current revision. Invitations single-use and expiring; role changes audited. Public demo isolated synthetic session; no real identities, shared writes, external sends or privileged keys. Test each allow/deny pair, direct ID access, counts and cache revocation.


---

## 27. Screen Specifications

# Screen contracts
R1 dashboard: four questions, freshness, AI/fallback label, top priorities and blockers; click opens detail. Feed: stable sort, filters, personal snooze, critical visible. Detail: source, owner, due, stage, score evidence, actions; disabled action explains scope; optimistic UI rolls back on failure. Search: exact ID first, title prefix then substring, case-insensitive, stable ID tie, 25/page, authorization before ranking/counts; no result state. Empty/loading/error distinct; retry and stale indicator. R2 login/workspace, My Work, portfolio/detail, create/edit, timeline, weekly report, availability, notifications; each shows scoped records, validation, empty/error and accessible controls. R3 discovery pipeline, workflow and integration admin. R4 organization commercial administration. Keyboard navigation, visible focus, labels, status announcements, contrast WCAG 2.2 AA target, 200% zoom and 360px viewport; no color-only state. Stitch high-fidelity design later.


---

## 28. Security And Test Strategy

# Security, privacy and verification
Threat model: cross-tenant access, IDOR, source ACL drift, injection, XSS, leaked keys, stale writes, quota abuse, sensitive logs. Deny by default; server checks tenant, team, relationship and initiative permissions; RLS defense in depth; never expose service role key. Validate all input; escape model text; rate limit; redact logs; no real customer records or rates; minimal leave data. Demo identities isolated; role switch is demo-only, not authorization. Test direct API access, revoked permissions, cross-tenant cache, concurrent edits, malicious source text and provider failure. No live email or source writes without explicit approval.
## Test layers
Unit: score, health, commercial gate, lifecycle, timezone, availability. Integration: adapters, repository, ACL, idempotency, AI schema and fallback. E2E: sign in, dashboard, feed, search, details, assign/done/snooze, create/edit, manager scope, empty/error, mobile. Accessibility: keyboard, focus, contrast, labels. AI: separate eval plan. Load: documented fixture size and concurrency; pilot targets deferred. Capture dated evidence and screenshots; fix and rerun; no invented results. Release blocks on mandatory feature failure, critical security or AI failure. Rollback to previous verified deployment; database restore tested before pilot. User testing with synthetic data only.


---

## 29. Test Case Catalogue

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


---

## 30. Threat Model

# Threat model
Trust boundaries: browser→API; API→tenant database; sync worker→external source; AI gateway→provider; admin→configuration; logs→operators. Threats and tests: IDOR/cross-tenant (direct ID deny), source ACL drift (revoke then search/cache deny), injection (malicious email/document), XSS (escape model/source text), secret leak (scan client bundle/logs), stale write (version conflict), quota abuse (429 before provider), replay (idempotency key), poisoned sync (quarantine), deletion resurrection (tombstone), export leak (reauthorize), privileged admin misuse (scoped audit). Secrets server-only, rotate on incident, separate environments. Append-only audit at application layer, restricted read, no claim of tamper-proof storage. Proposed retention demo reset/session expiry 24h; pilot retention, deletion/export and residency require contract/legal approval. Offboarding revoke sessions/connectors, purge derived content, retain minimal authorized audit. No real data before security signoff.


---

## 31. Commercial Readiness

# Commercial readiness hypotheses
ICP: distributed services teams with fragmented work and matrix reporting; buyer services director, security/IT/procurement gatekeepers. Interview 5 managers/5 contributors, pilot parallel reporting for four weeks; compare baseline time, blocker recall, adoption and willingness to pay. Metrics: median time to identify top three <=60s, blocker <=30s, weekly reporting effort reduction >=60% versus same task baseline, core action completion >=95%; record sample, failures and environment. North star: authorized high-priority items reviewed and appropriately addressed before due / all eligible high-priority due items, exclude unknown deadlines explicitly. Instrument minimal events without employee surveillance. Pricing hypotheses seat plus AI allowance or workspace tier; cost = infrastructure + model tokens/retries/evals + support + connector operations; no validated unit economics. Pilot sponsor, data owner, security approver, source admin, support owner; written consent, sandbox, training, parallel run, signoff. Offboarding export authorized data, revoke, delete per contract. Employer IP/licensing, privacy, residency, DPA, tax, SLA, accessibility and penetration review before commercialization. No confidential employer data or proprietary assets.


---

## 32. Delivery Plan

# Delivery plan and open decisions
Step -1 setup accepted; Step 0 AGENTS generated; Step 1 discovery approved D01–D55, documentation created for review. Step 2 project-local PRD skill; Step 3 engineering rules; Step 4 Stitch explore/lock/import design; Step 5 local fixture MVP and real AI adapter; Step 5B browser acceptance and evals; Step 6 existing GitHub repo after approval; Step 7 Vercel manual import and verify; Step 7b checkpoint; Step 9 schema/RLS plan; Step 10 Supabase migrations and persistence; Step 11 friend test and final regression; Step 12 actual AI workflow PDF. No Step 8 in source workshop. User handles video. No application coding in Step 1.
## Open decisions
- Confirm 40 hours/week interpretation and official billing classification; no rates needed.
- Confirm EDI/internal lifecycle, brand duplication and exact Wednesday meeting purpose; defaults documented.
- Confirm commercial authorization evidence and who can assign after PO; no automatic commercial transactions.
- Select runtime model after benchmark and budget approval; API access not established.
- Confirm actual source ACLs, retention, email provider and deployment limits before live pilot.
- Confirm Stitch submission export acceptance if mentor requires Claude/Figma format.
- Detailed API schemas, database cardinalities, RLS and migration design at later gates.
## Risks
Scope creep: prioritize assignment core first. AI hallucination: evidence validation and release gates. Privacy: synthetic public data. Integration drift: adapter tests. Cost: quotas and approval. Duplicate work: source IDs and explicit linking. Capacity misinterpretation: unknowns and no employee scoring. Adoption: test against existing workflow. Each risk owned by product owner until implementation owner assigned.
## Progress
No code, database, provider benchmark, eval execution, design or deployment completed by this package. Formal document review is next.

## v3 gates
1H.4 specification revision; 1H.5 synchronize workshop HTML and prompts (not done here); 1H.6 owner acceptance after open critical planning items disposition. Step 5 R1 core; before AI implementation curate independent evals and benchmark; 5B test; 6 Git approval; 7 Vercel; 7b checkpoint; 9 schema; 10 R2 persistence; 11 validation; 12 actual AI workflow. R3/R4 separate later releases. No Step 8 invented.

---

## 33. Prd Audit Report

# Audit resolution register
All 83 IDs from Step 1H.3 mapped. Status is specification disposition, not implementation verification. Original severity tally was inconsistent with row-level classifications; critical IDs below follow actual audit rows.
| Audit ID | Critical? | Evidence document | Disposition |
|---|---|---|---|
| AUD-001 | Yes | RELEASE_SCOPE_MATRIX.md | Specification addressed; review pending |
| AUD-002 | Yes | PRODUCT_DECISIONS.md | Specification addressed; review pending |
| AUD-003 | Yes | RELEASE_SCOPE_MATRIX.md | Specification addressed; review pending |
| AUD-004 | No | COMMERCIAL_READINESS.md | Specification addressed; review pending |
| AUD-005 | No | COMMERCIAL_READINESS.md | Open / later gate |
| AUD-006 | No | COMMERCIAL_READINESS.md | Open / later gate |
| AUD-007 | No | COMPETITIVE_ANALYSIS.md | Specification addressed; review pending |
| AUD-008 | No | COMPETITIVE_FEATURE_MATRIX.md | Specification addressed; review pending |
| AUD-009 | No | COMPETITIVE_FEATURE_MATRIX.md | Open / later gate |
| AUD-010 | No | COMPETITIVE_FEATURE_MATRIX.md | Open / later gate |
| AUD-011 | No | COMMERCIAL_READINESS.md | Open / later gate |
| AUD-012 | Yes | COMMERCIAL_WORKFLOWS.md | Open / later gate |
| AUD-013 | No | COMMERCIAL_WORKFLOWS.md | Specification addressed; review pending |
| AUD-014 | No | RESOURCE_CAPACITY_MODEL.md | Specification addressed; review pending |
| AUD-015 | Yes | COMMERCIAL_WORKFLOWS.md | Specification addressed; review pending |
| AUD-016 | No | COMMERCIAL_WORKFLOWS.md | Specification addressed; review pending |
| AUD-017 | No | RESOURCE_CAPACITY_MODEL.md | Open / later gate |
| AUD-018 | No | REPORTING_SPECIFICATIONS.md | Specification addressed; review pending |
| AUD-019 | No | WORKFLOW_SPECIFICATIONS.md | Open / later gate |
| AUD-020 | No | WORKFLOW_SPECIFICATIONS.md | Specification addressed; review pending |
| AUD-021 | No | FUNCTIONAL_REQUIREMENTS.md | Partial specification; refine/test |
| AUD-022 | No | WORKFLOW_SPECIFICATIONS.md | Specification addressed; review pending |
| AUD-023 | Yes | WORKFLOW_SPECIFICATIONS.md | Specification addressed; review pending |
| AUD-024 | Yes | WORKFLOW_SPECIFICATIONS.md | Specification addressed; review pending |
| AUD-025 | No | WORKFLOW_SPECIFICATIONS.md | Specification addressed; review pending |
| AUD-026 | No | SCREEN_SPECIFICATIONS.md | Specification addressed; review pending |
| AUD-027 | No | REPORTING_SPECIFICATIONS.md | Specification addressed; review pending |
| AUD-028 | No | SCREEN_SPECIFICATIONS.md | Partial specification; refine/test |
| AUD-029 | Yes | PRIORITIZATION_MODEL.md | Specification addressed; review pending |
| AUD-030 | Yes | PRIORITIZATION_MODEL.md | Specification addressed; review pending |
| AUD-031 | No | PRIORITIZATION_MODEL.md | Specification addressed; review pending |
| AUD-032 | No | PRIORITIZATION_MODEL.md | Specification addressed; review pending |
| AUD-033 | Yes | PRIORITIZATION_MODEL.md | Specification addressed; review pending |
| AUD-034 | No | PRIORITIZATION_MODEL.md | Specification addressed; review pending |
| AUD-035 | Yes | GOLDEN_DATASET_SPEC.md | Open / later gate |
| AUD-036 | No | AI_FUNCTIONAL_REQUIREMENTS.md | Open / later gate |
| AUD-037 | No | EVALUATION_RUBRICS.md | Specification addressed; review pending |
| AUD-038 | No | EVALUATION_RUBRICS.md | Partial specification; refine/test |
| AUD-039 | No | MODEL_BENCHMARK_PLAN.md | Open / later gate |
| AUD-040 | Yes | EVALUATION_RUBRICS.md | Specification addressed; review pending |
| AUD-041 | Yes | AI_GUARDRAILS.md | Partial specification; refine/test |
| AUD-042 | No | PROMPT_SPECIFICATIONS.md | Specification addressed; review pending |
| AUD-043 | Yes | PROMPT_SPECIFICATIONS.md | Specification addressed; review pending |
| AUD-044 | No | EVALUATION_RUBRICS.md | Specification addressed; review pending |
| AUD-045 | No | AI_GUARDRAILS.md | Specification addressed; review pending |
| AUD-046 | No | EVALUATION_RUBRICS.md | Specification addressed; review pending |
| AUD-047 | No | LOGICAL_DATA_MODEL.md | Partial specification; refine/test |
| AUD-048 | No | LOGICAL_DATA_MODEL.md | Partial specification; refine/test |
| AUD-049 | Yes | SOURCE_OF_TRUTH_MATRIX.md | Specification addressed; review pending |
| AUD-050 | Yes | SOURCE_OF_TRUTH_MATRIX.md | Specification addressed; review pending |
| AUD-051 | No | SOURCE_OF_TRUTH_MATRIX.md | Specification addressed; review pending |
| AUD-052 | No | SOURCE_OF_TRUTH_MATRIX.md | Specification addressed; review pending |
| AUD-053 | No | API_CONTRACTS.md | Open / later gate |
| AUD-054 | No | LOGICAL_DATA_MODEL.md | Open / later gate |
| AUD-055 | No | RELEASE_CRITERIA.md | Partial specification; refine/test |
| AUD-056 | Yes | ROLE_PERMISSION_MATRIX.md | Specification addressed; review pending |
| AUD-057 | Yes | ROLE_PERMISSION_MATRIX.md | Specification addressed; review pending |
| AUD-058 | No | ROLE_PERMISSION_MATRIX.md | Specification addressed; review pending |
| AUD-059 | Yes | ROLE_PERMISSION_MATRIX.md | Specification addressed; review pending |
| AUD-060 | No | THREAT_MODEL.md | Open / later gate |
| AUD-061 | No | THREAT_MODEL.md | Specification addressed; review pending |
| AUD-062 | No | THREAT_MODEL.md | Specification addressed; review pending |
| AUD-063 | No | THREAT_MODEL.md | Partial specification; refine/test |
| AUD-064 | No | RELEASE_CRITERIA.md | Partial specification; refine/test |
| AUD-065 | No | RELEASE_CRITERIA.md | Partial specification; refine/test |
| AUD-066 | No | RELEASE_CRITERIA.md | Partial specification; refine/test |
| AUD-067 | No | RELEASE_CRITERIA.md | Open / later gate |
| AUD-068 | No | MODEL_BENCHMARK_PLAN.md | Partial specification; refine/test |
| AUD-069 | No | RELEASE_CRITERIA.md | Partial specification; refine/test |
| AUD-070 | Yes | REQUIREMENTS_TRACEABILITY.md | Open / later gate |
| AUD-071 | No | TEST_CASE_CATALOGUE.md | Partial specification; refine/test |
| AUD-072 | No | README.md | Specification addressed; review pending |
| AUD-073 | No | DELIVERY_PLAN.md | Open / later gate |
| AUD-074 | No | MASTER_PRD.md | Specification addressed; review pending |
| AUD-075 | No | DELIVERY_PLAN.md | Specification addressed; review pending |
| AUD-076 | No | DELIVERY_PLAN.md | Open / later gate |
| AUD-077 | No | RELEASE_CRITERIA.md | Partial specification; refine/test |
| AUD-078 | No | COMMERCIAL_READINESS.md | Open / later gate |
| AUD-079 | No | COMMERCIAL_READINESS.md | Open / later gate |
| AUD-080 | No | COMMERCIAL_READINESS.md | Open / later gate |
| AUD-081 | No | COMMERCIAL_READINESS.md | Open / later gate |
| AUD-082 | No | COMMERCIAL_READINESS.md | Open / later gate |
| AUD-083 | No | COMMERCIAL_READINESS.md | Open / later gate |
Critical open: commercial authority confirmation, independent golden dataset curation and full bidirectional traceability. No claim of all findings closed.


---

## 34. Release Criteria

# Release gates and operational targets
R1 mandatory assignment flows pass, genuine AI output and labeled fallback, critical AI/security zero failures, synthetic isolated demo, accessible links and two-page submission. R2 scoped auth/RLS, persistence, commercial gate, availability and weekly reporting tested. R3 written source authorization, connector revocation, email opt-in, load and restore tests, security review. R4 legal/IP/privacy/contracts/support and financial validation. Signoff: product owner, engineering, QA, security and AI reviewer record version, evidence, exceptions, owner and date; critical failure cannot be waived. Performance targets proposed: LCP <=2.5s on documented device/network, search p95 <=1s, read p95 <=500ms, AI p95 <=15s; R1 500 items/10 concurrent, R3 100k/100; report cold/warm and error rate. Pilot availability 99.9% monthly successful eligible requests, planned exclusions documented; RPO 24h/RTO 8h proposed, restore test required. Alert proposed on 5% errors over 5 min, sync lag >2 intervals, quota 80%, any critical AI incident; owner on-call assigned before pilot. Rollback app/prompt independently, expand-contract migrations, backup before destructive changes. No measured readiness.


---

## 35. Release Scope Matrix

# Release scope
R1 synthetic isolated demo, real model briefing, no live connectors or external sends. R2 authenticated persistent enterprise workflows. R3 authorized read-only connectors, email and pilot operations. R4 commercial tenancy, support and subscriptions. R1 may use ephemeral server session or browser-local synthetic state; no shared mutable public records. R2 authentication is not a prerequisite for R1 synthetic demo.

- R1: FR-006, FR-008, FR-010, FR-012, FR-013, FR-018, FR-019, FR-020, FR-021, FR-022, FR-024, FR-026, FR-027, FR-028, FR-031, FR-032, FR-033, FR-034, FR-035
- R2: FR-001, FR-002, FR-003, FR-004, FR-005, FR-007, FR-009, FR-011, FR-014, FR-015, FR-016, FR-017, FR-023, FR-025, FR-029, FR-030, FR-041, FR-042, FR-043, FR-044, FR-045, FR-046, FR-047, FR-048, FR-049, FR-050, FR-051, FR-052, FR-053, FR-054, FR-055, FR-056, FR-057, FR-058, FR-059, FR-060, FR-061, FR-063, FR-064
- R3: FR-036, FR-037, FR-038, FR-039, FR-040, FR-062
R4: commercial capabilities in COMMERCIAL_READINESS.md; new requirements require change control. Security, accessibility and AI release gates apply to each relevant release.

## Current authority — v3.0.2 (Step 4H)
D01–D76 and the updated acceptance record govern conflicting historical content. R1 only: 19 FRs in release matrix; local synthetic overlays per ADR-001, genuine AI subject to D74. R2–R4 deferred. Historical 150 cases superseded by 180 draft cases. Original PDF remains historical; final assignment PDF must be reconciled before submission.
