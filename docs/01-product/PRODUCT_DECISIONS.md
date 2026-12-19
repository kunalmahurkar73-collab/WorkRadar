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
| D56 | R1 first; retain R2–R4 without premature implementation | RELEASE_SCOPE_MATRIX.md; Step 5 scope review |
| D57 | Synthetic director/delegate records commercial authorization; engineering manager/delegate assigns delivery after authorization. Actual authority unconfirmed. | FR-056–064; COMMERCIAL_WORKFLOWS.md; authorization transition tests |
| D58 | Default 40 hours/week; configurable employee capacity, timezone, holidays and availability. | RESOURCE_CAPACITY_MODEL.md; capacity boundary tests |
| D59 | Customer commitments first except verified critical incidents or authorized exceptions; no automatic reassignment. | FR-014; PRIORITIZATION_MODEL.md; conflict and override tests |
| D60 | Personal snooze; critical work remains visible to other authorized managers. | FR-022; two-session snooze test |
| D61 | Mark Done updates local state only; upstream update claims require confirmation. | FR-021; SOURCE_OF_TRUTH_MATRIX.md; no-writeback test |
| D62 | Benchmark runtime foundation models for quality, security, latency and cost; replaceable provider. | AIR-011, AIR-021; MODEL_BENCHMARK_PLAN.md |
| D63 | Independently validate 180 draft cases, strengthen security fixtures and prevent held-out leakage before runtime AI implementation. | AI_EVALUATION_PLAN.md; independent dataset signoff |
| D64 | Fictional identities, synthetic data, isolated sessions and server-side secrets for public demo. | NFR-008–010; THREAT_MODEL.md; isolation tests |
| D65 | Defer live integrations, legal/IP review, subscriptions and enterprise operations to appropriate releases. | RELEASE_SCOPE_MATRIX.md; COMMERCIAL_READINESS.md |
| D66 | Real identities and employer details are reference only; no real employee/customer/employer/team identities or confidential records in product artifacts. | CONFIDENTIALITY_REQUIREMENTS.md; pre-push and pre-deploy privacy gates |
| D67 | R1 storage architecture: Browser-local actor-scoped state behind replaceable storage abstraction; no Supabase or external state store in Step 5. | ADR-001; NFR-009 |
| D68 | Demo session isolation: Separate browser profiles and demo session namespaces; fictional actor switch is presentation, not authentication. | ADR-001; D64 |
| D69 | State lifecycle: Reload retention, applicable same-session tab synchronization, stale-version rejection, Reset Demo; 24 hours inactivity. | ADR-001; NFR-025 |
| D70 | Source ownership: Immutable canonical sources; Assign, Done, Snooze local overlays; targeted Undo cannot overwrite newer or unrelated actions. | FR-020–022; D60–61 |
| D71 | Canonical dataset corrections: DEMO-402 Critical Override without numeric score; DEMO-391 provisional 72; consistent six records and fictional persona mappings. | UX-060 |
| D72 | AI snapshot chronology: 09:00 briefing excludes 09:12 evidence; server constructs validated authorized synthetic snapshots and labels freshness. | AIR-003/009/014 |
| D73 | Priority calibration: Retain six weights and 80/60/40 thresholds; approve factor bands, missing evidence, expiry and boundary tests before 5A.4. | FR-012; AUD-029/030/033 |
| D74 | Runtime AI gate: Preserve 180 draft cases; independent validation, held-out control, benchmark, security tests and numeric budget before genuine runtime AI. | D62–63; AIR-021 |
| D75 | Asset restrictions: Freeze V4.1; only approved local assets in public builds; replace portraits if rights unestablished; D66. | UX-052/054; D66 |
| D76 | Incremental authorization: Ten gated R1 increments; no premature R2–R4, Git publication, deployment or database implementation. | DELIVERY_PLAN.md; Step 4H |
| D77 | Fake AI accepted: genuine runtime AI is not required for this project; AI capability may use the synthetic fake provider with deterministic rule fallback, labelled as a synthetic demo. Runtime AI stays disabled; no real provider, benchmark or AI budget. Supersedes the genuine-AI requirement of D74 and Step 4H 5A.10/5B for this project. | D74; AIR-021; 5A.8 |
| D78 | Supabase persistence approved: owner approved the Step 9 data plan (four tables, one browser per namespace, no deletes, 24-hour expiry) and authorized the Step 10 build with a free-tier project, public key only, and IndexedDB retained as the default fallback. Supersedes the D76 database deferral for this project. | D56; D76; STEP9_DATA_PLAN.md |
| D79 | User-added demo work items approved: testers may add made-up items (title, owner, due date, impact, blocked) stored in a fifth Supabase table `demo_work_items` via public-key RPC only (`demo_item_list`, `demo_item_create`). Max 20 per browser, restricted characters, links rejected, cleared by Reset Demo and the 24-hour expiry. Items are scored by the same deterministic rules and stay owner-scoped. Real or confidential data remains prohibited (D66); the form carries a visible warning. | D66; D78; CONFIDENTIALITY_REQUIREMENTS.md |
| D80 | Synthetic dataset extended at owner request: fictional job roles for the seven personas, Slack added as an eighth synthetic source, eight more mock evidence notes (16 total), and a `Fetched from` origin (for example Slack #release-train, Jira board, PR number, email thread) shown beside every evidence note. Scoring inputs and the six canonical items are unchanged; all content stays fictional (D66). | D66; D77; CONFIDENTIALITY_REQUIREMENTS.md |
| D81 | Step 11 tester feedback approved: in-app "Give feedback" (rating 1–5, area, optional 300-character comment) and thumbs on Ask Radar answers, stored in a sixth Supabase table `demo_feedback` via one insert-only public-key RPC (`demo_feedback_submit`). No personal data, links or emails accepted; 40 submissions per browser per day; the owner reads results in the Supabase dashboard. Feedback survives Reset Demo. Live tests use `playwright.live.config.ts`; the live test report must contain only actual results (no fabricated friend-test evidence). | D66; D78; D79; RELEASE_CRITERIA.md |

D56–D66 explicitly approved 16 December 2026. Verification references are planned, not executed. D66 applies to every release. D02 describes geographic scope only, not actual organization identity.

D67–D76 explicitly approved 16 December 2026. Baseline v3.0.2; later approved decisions govern conflicting historical text. All verification remains planned unless dated evidence exists.

D77 approved by the owner 18 December 2026. D77 supersedes D74 only on genuine runtime AI; D74's 180 draft cases remain preserved and the original assignment's AI-workflow expectation must be reviewed against the Requirements folder before submission.

D78, D79, D80 and D81 approved by the owner 18 December 2026; R3–R4 remain out of scope.
