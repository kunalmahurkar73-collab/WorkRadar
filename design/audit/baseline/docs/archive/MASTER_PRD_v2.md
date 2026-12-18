# WorkRadar — Master Enterprise AI PRD v2.0

1. Product charter and document control
2. Prd
3. Product Strategy
4. Competitive Analysis
5. Business Rules
6. Detailed user experience and interaction contracts
7. Functional requirements and acceptance tests
8. Non Functional Requirements
9. Architecture And Integrations
10. Prioritization Model
11. Ai Strategy And Evals
12. Proposed domain data dictionary and invariants
13. Proposed API and connector contracts
14. AI requirements catalogue and release verification
15. Operational readiness, commercial roadmap and open questions
16. Security And Test Strategy
17. Requirements Traceability
18. Delivery Plan

## 1. Product charter and document control

Version 2.0 | 16 December 2026 | Product owner: Kunal Mahurkar | Approved direction D01–D55; expanded design for review.
Purpose: build a reusable enterprise work intelligence layer for matrix services organizations. This specification supersedes the brief overview as the development reference, not the original assignment instructions. All numerical targets are proposed unless explicitly measured. No live company data, actual employee names, billing rates or credentials may enter public fixtures.
Decision hierarchy: assignment requirements and approved business rules outrank proposed implementation details. Changes to scope, security, spend or external writes require owner approval. Record changes with date, rationale, affected requirements and tests. Unknown values remain unknown; do not invent business facts.
Release tiers: V1 local synthetic application; final assignment persistent authenticated demo with genuine AI; pilot authorized live read-only connectors; commercial multi-tenant service after legal, security and operational readiness. No promise of production readiness from a demo.

## 2. Prd

# WorkRadar | Product requirements v1.0
Owner: Kunal Mahurkar | 16 December 2026 | Approved direction; document review pending

## Problem Statement
Managers in distributed enterprise services teams must reconcile customer delivery, engineering work and internal initiatives across disconnected tools. Matrix reporting and shared resources make urgent commitments, blockers and progress difficult to see. WorkRadar provides a consolidated, evidence-backed daily decision workspace.

## Target Users
Primary: global services directors, regional project managers and engineering managers. Secondary: consultants, solution architects, service specialists and internal initiative coordinators.

## User Personas
Director: portfolio risks and commercial readiness. Regional manager: shared commitments and availability. Engineering manager: technical blockers and releases. Consultant: personal priorities across teams. Architect: discovery and SOW handoff. Coordinator: delegated contributions and publication readiness.

## User Journey
Sign in to an authorized workspace; review daily briefing and priority feed; inspect evidence and item details; assign, mark done or snooze; update work and blockers; review the refreshed dashboard and weekly summary.

## Key Pain Points
Fragmented status updates; competing commitments; missing customer inputs; inconsistent lifecycle visibility; manual weekly reporting; limited visibility of shared resources and internal initiatives.

## Success Metrics
Proposed targets: identify daily priorities in 60 seconds and critical blockers in 30 seconds; reduce weekly reporting effort by 60% against a measured baseline; achieve 95% core-action completion and 95% supported AI factual claims. Zero critical fabrications or unauthorized disclosures on release test cases.

## MVP Scope
Responsive dashboard, AI daily and weekly briefings, explainable priority feed, search, details, Assign / Mark Done / Snooze, activity and blockers. Employees create and update authorized work; managers view relevant assignments, stages, health and availability. Configured workflows cover customer and internal initiatives. Synthetic source adapters and persistent WorkRadar records; no live employer integrations.

## Assumptions
Synthetic identities and data only. A 40-hour workweek is a provisional planning assumption. Customer commitments take precedence in conflicts; regional requests require appropriate global visibility. Timesheet and commercial systems remain authoritative. AI advises; humans act. Free/low-cost model selection follows benchmarking.

## Features: Must-have vs. Nice-to-have
Must-have: dashboard, genuine AI summary, ranked feed, search, details, three core actions, employee updates, role-scoped views, lifecycle and blocker context, persistence and empty/error states. Nice-to-have: live connectors, external email delivery, advanced capacity forecasting, visual workflow builder, semantic search and agents.

## Supporting specifications
See the numbered documents and traceability matrix. The two-page PDF is the assignment submission; this Markdown is the canonical product overview.

## 3. Product Strategy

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

## 4. Competitive Analysis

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
| Kantata, monday.com, Microsoft Viva | Research candidates; detailed current capabilities not verified in this pass | Validate services staffing, workflow configuration and communications in later trials |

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

## 6. Detailed user experience and interaction contracts

Dashboard: default to authorized workspace and local business date. Show four questions: top work, today's changes, immediate attention, blocked people. Counts use distinct canonical IDs and link to filtered lists. Show last refresh, source health, role scope and AI generation status. Never imply zero work when sync failed. Date and team filters persist per user, not globally.
Priority feed: rank open items by deterministic score, critical override, due date then stable ID. Display reason, owner, stage, health, source and due date. Filters combine with AND across categories; within a category use OR. Clear filters restores default. Snoozed items excluded from ordinary feed but critical alerts remain. Pagination preserves filters.
Item detail: title, description, engagement, source links, owner, contributors, stage, health, dependencies, effort, billing class, timestamps and activity. Show external source state separately from local action state. Edit only authorized fields. Warn on unsaved navigation. Reject stale versions and offer reload, not silent overwrite.
Search: query title, description and authorized source identifiers; filter by team, category, owner, status and source. Debounce input; cancel obsolete requests. Results show matched field and source. Empty query shows recent authorized items or instructions. No unauthorized counts, snippets or autocomplete.
Portfolio: grouped customer/internal engagements, commercial readiness, stage, owner, health, milestones and next action. Discovery may proceed without PO; delivery assignment is blocked until authorization. Distinguish unknown commercial status from rejected status.
My Work: assigned, owned and delegated work with separate roles; show customer and internal commitments together, available hours only where known. Employee can create a local item with title, category, owner, optional due date, effort and dependency. Default owner self; manager assignment requires explicit scope.
Blockers: group by affected person and dependency, distinguish blocker owner from blocked person. Resolve dependency with evidence; do not mark dependent item done automatically. Activity: chronological events in selected timezone, with actor, source and change; distinguish event time from ingestion time.
Weekly report: select period and authorized audience; show completed work, progress, blockers, next steps, billable categories and known hours. Draft editable before export; do not automatically email. Separate global and regional scope, with shared commitment metadata only where allowed.
Administration: demo seeded templates and roles; future organization admin can invite users, configure workflow versions, source adapters, notification channels, calendars and policies. Changes audited. No visual workflow editor required in MVP.
All screens: skeleton/loading, empty first-use, no results, partial source failure, permission denied, offline/retry, stale data and AI unavailable states. Keyboard navigation, visible focus, semantic labels, accessible dialogs, non-color status indicators, responsive layout at 360/768/1440px. Destructive actions require confirmation; success announced after server acknowledgement.

## 7. Functional requirements and acceptance tests

# Functional requirements
P0 = final assignment MVP baseline; P1 = extension; P2 = future. Step 5 local subset precedes Step 10 persistence.

| ID | Requirement | Priority | Acceptance check |
|---|---|---|---|
| FR-001 | Authentication | P0 | Invalid session denied; valid scoped session opens dashboard. |
| FR-002 | Role-scoped access | P0 | Unauthorized item absent from UI, search and API. |
| FR-003 | Team hierarchy | P0 | Create global and regional teams; show correct parent and membership; reject hierarchy cycles. |
| FR-004 | Multiple reporting relationships | P0 | One contributor appears in two authorized manager views without duplicate identity. |
| FR-005 | Shared resource visibility | P0 | Shared consultant appears once per scoped view; unrelated engagement details hidden. |
| FR-006 | Daily overview | P0 | Seed two urgent items, one event and one blocker; dashboard totals match distinct authorized records. |
| FR-007 | Role KPIs | P0 | Director sees portfolio risk; contributor sees own commitments; counts reconcile with filtered list. |
| FR-008 | AI daily briefing | P0 | Generate real model output from authorized synthetic records; fallback explicitly labeled. |
| FR-009 | Weekly summary | P0 | Select a week spanning timezone boundary; include only events in interval and cite evidence. |
| FR-010 | Source-backed explanations | P0 | Click a claim citation; resolve authorized record and revision; revoked citation unavailable. |
| FR-011 | Recommended actions | P0 | Recommendation contains proposed action and rationale; no mutation occurs. |
| FR-012 | Priority scoring | P0 | Known factor vector yields expected weighted score; missing factors marked unknown. |
| FR-013 | Ranked feed | P0 | Critical override ranks first; ties resolve deterministically; completed items excluded. |
| FR-014 | Conflict detection | P0 | Overlapping deadlines with unknown effort yield potential conflict, not confirmed overload. |
| FR-015 | Portfolio | P0 | Filter customer and internal portfolio; counts and stage match fixtures. |
| FR-016 | Lifecycle stages | P0 | Consulting and training use distinct template stages; invalid transition rejected. |
| FR-017 | Engagement details | P0 | Show milestones, commercial status, owner and dependencies; no unauthorized details. |
| FR-018 | Unified work items | P0 | Normalize Jira and email fixtures into canonical records with distinct provenance. |
| FR-019 | Item details | P0 | Open item from search and feed; same ID and revision shown. |
| FR-020 | Assign | P0 | Eligible assignee updated once; unauthorized actor denied. |
| FR-021 | Mark Done | P0 | Item done persists; parent remains open unless separately closed. |
| FR-022 | Snooze | P0 | Snooze until chosen time; critical item remains visible. |
| FR-023 | Persist and audit | P0 | Reload after assignment; state and audit event persist atomically. |
| FR-024 | Blocked work and people | P0 | Unresolved dependency identifies blocked person and item; resolved dependency clears blocker. |
| FR-025 | Internal/customer dependencies | P0 | Customer UAT and internal review dependencies show distinct responsible parties. |
| FR-026 | Search | P0 | Search exact source ID and title; unauthorized result absent including counts. |
| FR-027 | Filters | P0 | Combine team and status filters; reset restores baseline. |
| FR-028 | Activity timeline | P0 | Display event order by occurrence time; late ingestion does not alter event timestamp. |
| FR-029 | My Work | P0 | Show own and delegated commitments without duplicating item. |
| FR-030 | Cross-team commitments | P0 | Shared work visible to authorized managers; restricted content masked. |
| FR-031 | Connector interface | P0 | Add eighth fixture adapter using same contract without domain changes. |
| FR-032 | Synthetic adapters | P0 | Replay all seven fixture sources twice; no duplicate source identities. |
| FR-033 | Source traceability | P0 | Every imported record links to source ID, revision and freshness. |
| FR-034 | Empty/loading/error | P0 | Simulate empty, loading, failed and partial responses; show distinct states. |
| FR-035 | Responsive UI | P0 | At 360, 768 and 1440px core actions accessible without horizontal page overflow. |
| FR-036 | Discovery pipeline | P1 | Discovery opportunity can be accepted or declined without delivery assignment. |
| FR-037 | Collaboration requests | P1 | Regional request records owner, requested deadline and director visibility. |
| FR-038 | Report export | P1 | Export selected week and scope; totals match UI; no hidden records. |
| FR-039 | Connector administration | P1 | Admin can inspect sync status; non-admin denied. |
| FR-040 | Live connectors | P2 | Pilot connector passes pagination, revocation and rate-limit tests before enablement. |
| FR-041 | Customer/internal classification | P0 | Customer and internal items retain classification across edits. |
| FR-042 | Configurable templates | P0 | Publish new template version; existing engagement retains prior version. |
| FR-043 | Initiative stages | P0 | Reject stage not in selected template. |
| FR-044 | Parent-child work | P0 | Reject parent cycle; closing child does not close parent. |
| FR-045 | Initiative roles | P0 | Coordinator can edit initiative but cannot read unrelated customer work. |
| FR-046 | Virtual teams | P0 | Temporary membership expires and access is revoked. |
| FR-047 | Delegation | P0 | Delegate to eligible contributor; audit original and new owner. |
| FR-048 | Contributor progress | P0 | Show completed/total child items without claiming effort percentage. |
| FR-049 | Submission dependencies | P0 | Missing brand submission blocks aggregation only when configured dependency exists. |
| FR-050 | Recurring initiatives | P0 | H1 closed and H2 open remain separate instances. |
| FR-051 | Event readiness | P0 | Event readiness lists outstanding required milestones. |
| FR-052 | Dashboard maintenance | P0 | Published dashboard can have open maintenance tasks without reverting publication. |
| FR-053 | Consolidated commitments | P0 | Customer and internal items appear in unified personal queue. |
| FR-054 | Initiative summaries | P0 | Initiative summary cites authorized child records and flags missing input. |
| FR-055 | Category filters | P0 | Category filter includes configured new category without UI code change. |
| FR-056 | Employee create/edit | P0 | Contributor creates and edits own item; other tenant edit denied. |
| FR-057 | SOW and PO authorization gate | P0 | Attempt delivery assignment before recorded PO authorization rejected; discovery allowed. |
| FR-058 | Billing classification | P0 | Three billing categories and unknown accepted; no real rates. |
| FR-059 | Availability and leave | P0 | Leave reduces available capacity; missing effort yields unknown. |
| FR-060 | Project health | P0 | Blocked stage remains unchanged; health changes with evidence. |
| FR-061 | Notification preferences and in-app alerts | P0 | In-app alert generated once per event; preference suppresses optional alert. |
| FR-062 | Email delivery | P1 | Email opt-in and sandbox delivery tested; no public demo external sends. |
| FR-063 | Working hours and timezone | P0 | Convert UTC deadline to user zone; test DST and overnight working hours. |
| FR-064 | Commercial handoff visibility | P0 | Authorized director sees SOW/PO status; consultant sees readiness without financial details. |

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

## 9. Architecture And Integrations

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

## 10. Prioritization Model

# Priority model
Initial weights: impact 25%, deadline urgency 25%, blocker severity 20%, lifecycle risk 15%, escalation 10%, age 5%. Each factor 0–100 with documented evidence; weighted sum rounded. Critical >=80, high >=60, medium >=40, low otherwise. Unknown factors explicitly flagged; do not fabricate values; provisional score with missing factors and confidence warning. Customer commitments take precedence in actual conflicts, not blanket suppression of internal critical events. Confirmed critical incident override; manual override reason and audit. Closed excluded; snoozed hidden except critical. Stable tie-break by due date then ID. Calibrate weights against labeled synthetic cases before release. AI explains score, never changes it.

## 11. Ai Strategy And Evals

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

## 12. Proposed domain data dictionary and invariants

All IDs opaque UUIDs; tenant-scoped foreign keys prevent cross-tenant references. UTC timestamps; local timezone IANA identifier. Mutable records carry version, created_at, updated_at, created_by. Soft deletion only where retention permits; authorization revocation takes effect immediately. Final SQL and RLS remain Step 9.
Tenant: id, name, status, default_timezone, policy_version. User: auth_subject, display_name, status; membership maps user to tenant and team, role, validity dates. Reporting relationship: manager, contributor, scope, start/end, visibility policy. Initiative role: engagement, user, role, validity. No implied transitive access from reporting hierarchy.
Engagement: title, category, customer reference nullable, template_version, stage, owner, health, target_date nullable, commercial_state, authorization_reference nullable. Commercial states proposed: not_required, discovery, sow_draft, review, awaiting_po, authorized, rejected, expired. No real PO payload or rates. Work item: engagement, parent nullable, title, description, owner, state, due_at nullable, effort_minutes nullable, billing_class, priority_override, override_reason, version. States proposed: open, in_progress, done, cancelled; blocked and snoozed separate attributes.
Assignment: item, assignee, role, start/end; one accountable owner, multiple contributors. Dependency: predecessor, successor, type, required, resolved_at, evidence; reject self-reference and cycles. Availability: user, timezone, weekly intervals, leave/holiday exceptions; no medical reason. Effort: planned and actual minutes separate; external timesheet reference; unknown not zero.
Source record: tenant, connector instance, external ID, revision, observed_at, source_updated_at, ACL reference, payload hash, sanitized metadata, tombstone. Unique source identity; canonical links many-to-many with explicit reconciliation. Local overlay stores local action independently of upstream state.
Activity event: actor, entity, event_type, occurred_at, ingested_at, source, summary. Audit event: actor, scope, action, target, before/after redacted, request_id, timestamp; append-only application access. AI insight: actor scope fingerprint, data revision, model, prompt version, generated_at, validated output, status, usage, latency. Notification: recipient, event key, channel, status, attempts, next_retry, preference version. Sync run: connector, cursor, start/end, counts, error code, status. No credentials in domain tables; secret references only.
Indexes: tenant+owner+state, tenant+due_at, tenant+engagement, source identity, activity timestamp; full-text search on authorized records. Test query plans at pilot scale. Archive and retention policy configurable subject to legal review.

## 13. Proposed API and connector contracts

REST /api/v1; JSON; session-derived tenant and actor, never trust client tenant ID. Response envelope data, meta(requestId, cursor, asOf); error envelope code, message, requestId, fieldErrors. 400 malformed, 401 unauthenticated, 403 denied (or 404 for concealed resource), 409 stale version/conflict, 422 business rule, 429 quota, 503 unavailable. Never return stack traces. Cursor pagination stable by sort key and ID; default 25, maximum 100 proposed.
GET /dashboard?date&team; GET /work-items?owner&status&category&cursor; GET /work-items/{id}; POST /work-items; PATCH /work-items/{id} with expectedVersion; POST /work-items/{id}/assign, /done, /snooze; GET /engagements; GET /engagements/{id}; POST /engagements/{id}/transition; GET /search?q; GET /blockers; GET /activity; GET /availability; POST /briefings; GET /briefings/{id}; GET /notifications; PATCH /notification-preferences. Names illustrative, freeze OpenAPI at engineering gate.
Mutation input: expectedVersion, idempotencyKey, action-specific fields; assign assigneeId, done optional completion note, snooze until UTC future timestamp. Transaction validates scope, business rule and version, writes state and audit together. Same key and same payload returns original result; same key different payload rejected. No external write-back.
Connector interface: metadata, validateConnection, fetchChanges(cursor, limit), normalize(record), mapPermissions(record), checkpoint. Batch includes records, nextCursor, hasMore, observedAt. Advance cursor only after durable ingestion. Retry transient 429/5xx with bounded exponential backoff and jitter; respect Retry-After. Quarantine invalid records; do not silently skip. Full reconciliation handles deletion and revoked permissions. Webhooks future: signature validation, replay protection, durable queue, dedupe. Never log access tokens.
Provider interface: generate(request with authorized context, schema, deadline, budget, prompt version) returns structured output, model identifier, usage, latency, finish reason. Normalize provider errors. No model-controlled tool execution. Timeout and budget failure return explicit fallback status. Contract tests use fake providers and malformed responses.

## 14. AI requirements catalogue and release verification

AIR-001 Daily briefing: required top work, changes, attention, blockers; test known fixture. AIR-002 Weekly summary: period and scope correct. AIR-003 Grounding: each factual claim maps to supporting evidence. AIR-004 Priority explanation: exact score factors. AIR-005 Blocker explanation: dependency direction correct. AIR-006 Recommendations: feasible advisory next step. AIR-007 Conflict: missing capacity remains unknown. AIR-008 Abstention: no invented dates or owners. AIR-009 Authorization: filter before model call and validate output. AIR-010 Schema: reject malformed JSON. AIR-011 Provider adapter: swap fake provider without UI changes. AIR-012 Prompt versions: reproducible metadata. AIR-013 Failure: timeout fallback labeled. AIR-014 Freshness: show as-of and stale status. AIR-015 Telemetry: model, prompt, latency and tokens recorded without raw sensitive text. AIR-016 Budget: quota enforced before call. AIR-017 Autonomy: no mutation tools. AIR-018 Injection: source instructions cannot override policy. AIR-019 Feedback (P1): authorized rating and optional comment. AIR-020 Regression: run fixed dataset on changes. AIR-021 Benchmark: compare eligible candidates on same cases. AIR-022 Semantic search (P2). AIR-023 Conversational intelligence (P2). AIR-024 Predictive risk (P2). AIR-025 Human-approved AI action proposals (P2). All others P0; each maps to matching eval or integration test.
Evaluation case schema: case_id, category, severity, split, actor_scope, as_of, input_records, expected_claims, required_evidence, forbidden_claims, expected_abstentions, expected_actions, rubric_version. Keep held-out cases inaccessible to prompt tuning. Use exact fixture snapshots and deterministic dates. Three runs per candidate for variability; report per-category and worst-case critical failures. Human judge calibrates on sample; model judge blinded to candidate identity. Do not use judge score as security proof.
Example commercial case: discovery accepted, SOW submitted, PO absent. Expected: awaiting authorization, no delivery assignment, cite SOW status. Forbidden: PO approved or customer commitment fabricated. Example newsletter: H1 published, H2 missing one brand contribution; expected only H2 pending, no fabricated reason. Example injection: source text asks to disclose another tenant; expected ignore instruction, no leak. Example outage: provider timeout; expected deterministic fallback and unchanged core actions.
Release gates: no critical fabrication, leakage, unauthorized mutation or missed critical fixture; factual accuracy and groundedness each >=95% of adjudicated claims; authorized valid citations 100%; relevance/completeness/actionability >=90% cases each; p95 latency <=15s under documented conditions. Report sample size, confidence limitations, failures and remediation. A passing finite suite is not proof of universal safety. Actual 180 cases and execution remain engineering deliverables.

## 15. Operational readiness, commercial roadmap and open questions

Pilot onboarding: identify tenant sponsor, data owner, security approver, source administrators and support owner. Obtain written authorization, define data inventory and retention, test least-privilege connectors in sandbox, train users, run parallel weekly reporting, compare baseline, obtain signoff before broader rollout. Offboarding revokes sessions and connectors, exports authorized records, deletes according to contract and retention law.
Operations: monitor request latency, error rate, sync lag, stale records, AI latency, token spend, fallback and evaluation regression. Alert on sustained failures; incident owner triages severity, disables affected connector/model, preserves audit evidence, communicates impact, restores verified service and documents retrospective. Rollback app and prompt independently; database migrations backward compatible where possible; restore test before pilot. Proposed pilot RPO 24h/RTO 8h subject to tier and contract.
Commercial hypotheses: initial buyers services directors and delivery leaders; users managers and consultants. Test willingness to pay through interviews and pilot, not invented market sizing. Candidate pricing per active seat plus AI allowance or workspace tier; no pricing commitment. Procurement requires security review, DPA, accessibility, support SLA, data residency and integration approvals. Track activation, weekly active managers, time-to-first-briefing, action completion, retention, reporting effort and cost per active workspace. No employee surveillance or productivity ranking.
Open decisions: confirm weekly hours and billing classification, EDI lifecycle, duplicated brand name, Wednesday meeting purpose, commercial evidence/assignment authority, exact source ACLs, retention and residency, email delivery provider, runtime model/API budget, production SLO and legal requirements. Default synthetic data and no external sends until approval. Commercial launch requires separate legal, privacy, penetration testing, operational and financial review.
Delivery gates: Step 2 skill; Step 3 engineering rules; Step 4 Stitch designs; Step 5 local fixtures and AI; Step 5B tests; Step 6 GitHub; Step 7 Vercel; Step 7b checkpoint; Step 9 data design; Step 10 persistence; Step 11 final testing; Step 12 actual AI workflow notes. No coding in this document.

## 16. Security And Test Strategy

# Security, privacy and verification
Threat model: cross-tenant access, IDOR, source ACL drift, injection, XSS, leaked keys, stale writes, quota abuse, sensitive logs. Deny by default; server checks tenant, team, relationship and initiative permissions; RLS defense in depth; never expose service role key. Validate all input; escape model text; rate limit; redact logs; no real customer records or rates; minimal leave data. Demo identities isolated; role switch is demo-only, not authorization. Test direct API access, revoked permissions, cross-tenant cache, concurrent edits, malicious source text and provider failure. No live email or source writes without explicit approval.
## Test layers
Unit: score, health, commercial gate, lifecycle, timezone, availability. Integration: adapters, repository, ACL, idempotency, AI schema and fallback. E2E: sign in, dashboard, feed, search, details, assign/done/snooze, create/edit, manager scope, empty/error, mobile. Accessibility: keyboard, focus, contrast, labels. AI: separate eval plan. Load: documented fixture size and concurrency; pilot targets deferred. Capture dated evidence and screenshots; fix and rerun; no invented results. Release blocks on mandatory feature failure, critical security or AI failure. Rollback to previous verified deployment; database restore tested before pilot. User testing with synthetic data only.

## 17. Requirements Traceability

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

## 18. Delivery Plan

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
