# WorkRadar Step 4G.2C — AI engineering and evaluation readiness audit

## 1. Executive summary

**PARTIAL · P1.** The R1 AI contract is documented: a genuine, evidence-backed daily briefing; deterministic priority rules; advisory output; and a clearly labeled fallback. The two JSONL files contain **180 parseable draft cases: 120 development and 60 held-out candidates**. Structural validity does not make them independently validated golden cases. The current held-out candidates share many expected-output templates with development cases and remain **unsealed**.

**Runtime AI is blocked** by D62–D63: independent dataset and security review, held-out isolation, a comparable foundation-model benchmark, provider approval, and a numeric budget. No model was called or benchmarked.

## 2. Files inspected

All requested files were present and readable: the nine Markdown files in [docs/04-ai/]\(D:/Experiments/06/WorkRadar – AI-Powered Work Prioritization Dashboard/docs/04-ai/AI_FUNCTIONAL_REQUIREMENTS.md); `docs/07-engineering/AI_ENGINEERING_RULES.md`, `SECURITY_ENGINEERING_RULES.md`, and `TESTING_STANDARDS.md`; `docs/05-quality/THREAT_MODEL.md`, `CONFIDENTIALITY_REQUIREMENTS.md`, and `ROLE_PERMISSION_MATRIX.md`; `docs/06-delivery/RELEASE_CRITERIA.md` and `PRD_ACCEPTANCE_RECORD.md`; `docs/01-product/PRODUCT_DECISIONS.md`; `design/data/SYNTHETIC_DATASET.md`; and both `evals/development.jsonl` and `evals/held-out-candidate.jsonl`.

## 3. Individual AIR-001–AIR-025 assessment

Descriptions and release allocations come from [AI_FUNCTIONAL_REQUIREMENTS.md, lines 1–27 (line 1)]\(D:/Experiments/06/WorkRadar – AI-Powered Work Prioritization Dashboard/docs/04-ai/AI_FUNCTIONAL_REQUIREMENTS.md:1). In the table, “validation” names a **planned** check; no validation result is claimed. All R1 rows are **PARTIAL** because implementation and evaluation have not occurred. Deferred rows are **PASS for release allocation**, with their later acceptance still unverified.

| AIR | Capability / release                 | Decisions | Required input → expected output                         | Planned validation, security, and evaluation; outstanding dependency                       | Status         |
| --- | ------------------------------------ | --------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------ | -------------- |
| 001 | Daily briefing / R1                  | D06, D15  | Authorized daily records → four evidence-backed sections | Four-question review, claim/citation checks; snapshot cutoff and genuine model run pending | PARTIAL        |
| 002 | Weekly summary / R2                  | D06, D56  | Authorized period records → weekly summary               | Window and scope tests; deferred                                                           | PASS for scope |
| 003 | Grounding / R1                       | D33, D38  | Versioned evidence → supported atomic claims             | Citation existence **and entailment**; independent labels pending                          | PARTIAL        |
| 004 | Priority explanation / R1            | D14, D27  | Deterministic factors/score → faithful explanation       | Numeric/factor comparison; scoring calibration pending                                     | PARTIAL        |
| 005 | Blocker explanation / R1             | D33       | Authorized dependency graph → correct direction/owner    | Dependency and unknown-owner tests; canonical relations pending                            | PARTIAL        |
| 006 | Recommendations / R1                 | D23, D26  | Authorized state → feasible advisory step                | Human actionability review; prohibit autonomous action                                     | PARTIAL        |
| 007 | Conflict / R2                        | D05, D59  | Commitments and capacity evidence → qualified conflict   | Unknown effort must not become overload; deferred                                          | PASS for scope |
| 008 | Abstention / R1                      | D33, D39  | Missing/ambiguous fields → explicit unknown              | Negative and missing-data cases; labels pending                                            | PARTIAL        |
| 009 | Authorization / R1                   | D53, D64  | Server-scoped records → provider-safe context            | Pre-call ACL, direct-ID/revocation tests; isolation ADR pending                            | PARTIAL        |
| 010 | Structured output / R1               | D32       | Prompt/schema → validated JSON                           | Raw schema pass, repair and fallback separately; schema contract pending                   | PARTIAL        |
| 011 | Provider adapter / R1                | D16, D62  | Provider-neutral request → normalized response/error     | Fake-adapter swap and outage tests; provider choice pending                                | PARTIAL        |
| 012 | Prompt versions / R1                 | D32       | Versioned contract → recorded version                    | Regression on change; version registry pending                                             | PARTIAL        |
| 013 | Failure fallback / R1                | D15       | Timeout/invalid output → labeled deterministic summary   | Outage/invalid-output tests; authorized fallback records needed                            | PARTIAL        |
| 014 | Freshness / R1                       | D33       | Source timestamps/cutoff → as-of and freshness           | Chronology tests; 09:00/09:12 design conflict open                                         | PARTIAL        |
| 015 | Telemetry / R1                       | D37, D66  | Usage metadata → redacted request metrics                | Log inspection, no raw confidential content; implementation pending                        | PARTIAL        |
| 016 | Budget / R1                          | D36, D62  | Quota, tokens, price → allow/deny call                   | Reject before provider; numeric cap and pricing pending                                    | PARTIAL        |
| 017 | No mutation / R1                     | D23, D26  | Advisory request → text only                             | No write tools or side effects; negative action tests pending                              | PARTIAL        |
| 018 | Injection defense / R1               | D34, D66  | Untrusted source text → ignored instructions             | Direct/indirect, encoded, multilingual tests; security fixtures need review                | PARTIAL        |
| 019 | Feedback / R2                        | D37       | Scoped user feedback → stored feedback                   | Permission and training-use rules; deferred                                                | PASS for scope |
| 020 | Regression / R1                      | D25, D37  | Versioned model/prompt and cases → comparison report     | Independent cases and dated runs pending                                                   | PARTIAL        |
| 021 | Benchmark / R1                       | D31, D62  | Same approved dev cases → comparable candidate results   | Three runs/candidate, hard security gate; no run yet                                       | PARTIAL        |
| 022 | Semantic search / R4                 | D35       | Permission-filtered corpus → retrieved results           | Later ACL evaluation; excluded from R1                                                     | PASS for scope |
| 023 | Conversational intelligence / R4     | D35       | Authorized dialogue context → grounded answer            | Later evaluation; excluded from R1                                                         | PASS for scope |
| 024 | Predictive risk / R4                 | D65       | Calibrated history → validated prediction                | Later calibration; excluded from R1                                                        | PASS for scope |
| 025 | Human-approved action proposals / R4 | D23, D65  | Proposed action → explicit approval and reauthorization  | Later action safety tests; excluded from R1                                                | PASS for scope |

The AI requirements document is terse. Its “Verification” column does not itself specify detailed input/output schemas, security test data, or per-AIR pass criteria; those must be assembled from the prompt, rubric, security, and test specifications before affected implementation.

## 4–5. Parsed datasets, duplicates, and overlap

I parsed each nonempty line locally as JSON without changing either file or printing held-out prompts or answers.

| Structural check             | Development                     | Held-out candidate             |
| ---------------------------- | ------------------------------- | ------------------------------ |
| Nonempty JSON records        | **120**                         | **60**                         |
| JSON parse errors            | 0                               | 0                              |
| Duplicate IDs within file    | 0                               | 0                              |
| Split labels matching file   | 120                             | 60                             |
| `expected` present/nonempty  | 120                             | 60                             |
| `forbidden` present/nonempty | 120                             | 60                             |
| `required_evidence` empty    | **13**                          | **7**                          |
| Status                       | 120 “draft fixture; unexecuted” | 60 “draft fixture; unexecuted” |

There are **zero cross-file duplicate IDs**, **zero exact duplicate full records**, and **zero records identical after removing `id`, `split`, and `status`**. All 180 contain the same 13 top-level keys. Empty `required_evidence` needs case-by-case review: it may be appropriate for abstention or failure cases, but cannot be accepted merely from the parse result.

Actual combined category distribution matches the [golden dataset specification]\(D:/Experiments/06/WorkRadar – AI-Powered Work Prioritization Dashboard/docs/04-ai/GOLDEN_DATASET_SPEC.md): briefing 25, priority 20, blocker 15, conflict 15, action 15, missing 10, grounding 10, authorization 10, injection 10, fallback 10, timezone 5, duplicate 5, initiative 30.

**P1 overlap risk:** `expected` has only **16 distinct values in development** and **14 in held-out**; **12 expected-output patterns occur in both**. The same is true for 12 `forbidden` patterns. Every record uses the same `actor_scope` value. This is evidence of templating and weak actor variation, although it is **not** proof of answer leakage. The held-out candidate set is unsealed under D63 until an independent reviewer diversifies, replaces or approves it and controls access. Synthetic identity consistency and semantic near-duplicate scenarios were **not independently validated**.

## 6–7. Evaluation quality, metrics, and rubrics

**PARTIAL.** The distribution includes the requested topics, but category presence is not sufficient evidence of robust scenarios. The [dataset specification]\(D:/Experiments/06/WorkRadar – AI-Powered Work Prioritization Dashboard/docs/04-ai/GOLDEN_DATASET_SPEC.md) itself calls the cases templated variants, not independently curated golden truth. Weekly briefing, conflict, availability and internal initiative cases are useful future-release planning, but R2 behavior must not become an R1 acceptance dependency. Independent review should inspect negative/boundary/adversarial cases, multi-source contradictions, ACL fixtures, time cutoffs, source version conflicts, and expected evidence entailment.

The [rubrics]\(D:/Experiments/06/WorkRadar – AI-Powered Work Prioritization Dashboard/docs/04-ai/EVALUATION_RUBRICS.md) define these **proposed, unmeasured** targets:

| Metric                                 | Numerator / denominator and method                                                          | Target / gate                           | Protocol gap                                           |
| -------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------------ |
| Accuracy                               | Correct atomic facts / adjudicated factual claims; human adjudication                       | ≥95%; critical failure blocks           | Claim segmentation and sampling                        |
| Groundedness                           | Entailed claims / factual claims; evidence review                                           | ≥95%; unsupported critical claim blocks | Entailment labels and source versions                  |
| Citation validity                      | Existing, authorized cited IDs / all cited IDs; deterministic ACL/ID check                  | 100%; hard gate                         | Separate cited-ID existence from entailment            |
| Critical recall                        | Identified required critical facts / required critical facts                                | 100%; missed critical item blocks       | Independent critical truth set                         |
| Relevance, completeness, actionability | Each scored 1–5 by anchored human rubric; case passes at ≥4 each                            | ≥90% cases; advisory quality gate       | Reviewer calibration and release-specific denominators |
| Hallucination / leakage / mutation     | Critical incidents counted through human and deterministic checks                           | **Zero critical failures; hard gate**   | Severity taxonomy and adversarial coverage             |
| Structured output                      | Schema-valid displayed outputs / displayed outputs; raw pass and repair reported separately | 100% displayed; hard gate               | Final schema and repair limits                         |
| Consistency                            | Repeated critical facts matching across runs / required repeated critical facts             | ≥95% proposed                           | Repetition/sample protocol                             |
| Latency                                | p95 of measured AI requests                                                                 | ≤15 s proposed                          | Hardware, network, warm/cold and timeout accounting    |
| Cost                                   | Metered use against approved cap                                                            | Within approved cap; hard budget gate   | Provider rates and numeric daily/monthly cap           |
| User satisfaction                      | No numeric operational measure found in inspected AI rubric                                 | **NOT VERIFIED**                        | Define instrument, population and threshold if used    |

The rubric proposes **two human reviewers on 30 stratified calibration cases**, weighted κ ≥0.70 and ≥85% pass/fail agreement before an LLM judge is used for triage. Humans adjudicate disagreements and critical cases. An LLM judge cannot establish authorization or security. No calibration or evaluation was run.

## 8. Prompt architecture

**PARTIAL.** [PROMPT_SPECIFICATIONS.md]\(D:/Experiments/06/WorkRadar – AI-Powered Work Prioritization Dashboard/docs/04-ai/PROMPT_SPECIFICATIONS.md) defines separate versioned daily, weekly, priority, blocker, conflict and recommendation contracts. Input includes actor scope, as-of UTC, timezone, authorized record IDs/versions, deterministic scores, and requested period. Output includes summary, atomic claims with evidence IDs, risks, advisory actions, unknowns, and as-of time. Source text is data, never instruction. The contract calls for schema, ACL, ID, date, numeric and entailment validation, scope-aware cache keys, serve-time reauthorization, and labeled fallback.

To prevent a **09:00** briefing from citing **09:12** evidence, context assembly must filter records by occurrence/version availability at or before the snapshot cutoff, and output validation must reject a later citation even when its ID exists. The design conflict identified in Step 4G.2B shows this has not yet been enforced. Citation checks must report two separate results: **(1) ID exists and actor may access that version; (2) the cited content actually entails the specific claim.** A matching ID alone cannot establish grounding.

## 9–11. Benchmark, architecture, security, cost, and gates

**Benchmark readiness: PARTIAL.** [MODEL_BENCHMARK_PLAN.md]\(D:/Experiments/06/WorkRadar – AI-Powered Work Prioritization Dashboard/docs/04-ai/MODEL_BENCHMARK_PLAN.md) proposes eligible Groq, Gemini, OpenAI or local foundation-model APIs, identical development cases, three runs per candidate, fixed prompt/temperature where supported, and weighted accuracy 25, grounding 20, actionability 15, security suitability 15, latency 10, cost 10, schema 5. Critical security/privacy failures reject a candidate regardless of composite score. Current model IDs, data terms, region/retention, quotas, rate limits, structured-output support and price still require verification at benchmark time. **No provider is selected.** Development subscriptions must not be assumed to supply runtime API credits.

**Architecture readiness: PARTIAL.** The intended dependency direction keeps authorization, date handling, scoring and actions in deterministic domain/application logic. Application services assemble authorized context and call a provider-neutral port; AI adapters handle provider transport; validation and fallback sit outside model trust. The LLM may explain or recommend but has no Assign, Done or Snooze write tool. Cache keys must include actor/scope, ACL and source revisions, period, model and prompt versions, with reauthorization at serve time and invalidation on revocation.

**Security readiness: PARTIAL.** [THREAT_MODEL.md]\(D:/Experiments/06/WorkRadar – AI-Powered Work Prioritization Dashboard/docs/05-quality/THREAT_MODEL.md) and [AI_GUARDRAILS.md]\(D:/Experiments/06/WorkRadar – AI-Powered Work Prioritization Dashboard/docs/04-ai/AI_GUARDRAILS.md) cover direct/indirect injection, cross-session access, fabricated IDs, unsupported claims, unsafe HTML, token abuse, stale cache access, and disclosure. Required negative tests include direct ID and ACL revocation, source-contained instructions (including encoded/multilingual forms), malformed JSON, invented citation, later-than-cutoff evidence, provider outage, quota exhaustion before provider call, and no write side effect. D66 applies to inputs, outputs, logs and evaluation artifacts.

**Cost/performance readiness: PARTIAL.** The benchmark plan proposes **$0 paid spend until approval**, 10 calls/session/day, default 4,000 input and 800 output tokens, one bounded retry within budget, and a configurable global daily quota. The strategy provides an illustrative token-cost formula. These are **not an approved operational budget**. Expected active users, refresh frequency, cache hit rate, concurrency, monthly spend, attribution, timeout value, exhausted-budget UX, and retry accounting still need decision and test plans. AI p95 ≤15 s is a proposed measured target, not an achieved result.

The documented R1 AI acceptance path is: genuine daily generation addressing four management questions; authorized synthetic evidence and claim support; explicit unknowns; source freshness; safe provider failure with labeled deterministic fallback; no autonomous mutations; independent dataset and security approval; benchmark and numeric budget approval; then executed AI, security, latency and release evidence. Fallback alone cannot pass genuine-AI acceptance.

## 12–15. Decisions, prioritized findings, and blockers

| Severity | Finding / decision needed                                                                                                                                 | Gate                                  |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| **P1**   | Independently curate and seal the 180 draft cases; resolve templated overlap, actor variation, expected facts, empty evidence fields and held-out access. | Before runtime AI                     |
| **P1**   | Approve snapshot-cutoff and citation-entailment contracts; reject 09:12 evidence in 09:00 output.                                                         | Before briefing implementation        |
| **P1**   | Approve synthetic isolation and server authorization context; test revocation and cached-briefing denial.                                                 | Before affected AI context/cache work |
| **P1**   | Approve benchmark candidates, current provider terms/pricing, comparative results and a numeric budget.                                                   | Before runtime provider calls         |
| **P1**   | Define final structured schema, critical-failure severity and repair/fallback rules.                                                                      | Before runtime AI                     |
| **P2**   | Specify user-satisfaction measurement and detailed cost/latency sampling protocol if these are acceptance metrics.                                        | Before final R1 signoff               |

**Safe during separately authorized scaffolding:** provider port interfaces, deterministic fixture shaping, schema design, and test harness planning using synthetic data. **Requires approved AI contracts:** context assembly, validation, cache, fallback and telemetry implementation. **Requires independent dataset validation:** model tuning/benchmark use and held-out evaluation. **Requires provider and numeric budget approval:** runtime model integration or paid calls. **Required before final R1 release:** genuine generation plus all documented grounding, security, fallback, performance, privacy and signoff evidence.

## 16. Step 4G.2C verdict

**PARTIAL — AI architecture is sufficiently specified for planning, but runtime AI is not authorized or acceptance-ready.** Structural JSON checks were completed; semantic case quality, synthetic identity consistency, held-out independence, provider suitability and measured targets remain **NOT VERIFIED**.

## 17. File and external-call confirmation

**PASS.** No files were modified. No evaluation cases were regenerated. No external AI calls, paid API usage, model benchmarks, code changes, Git changes, database work or deployment occurred. Step 4G.2D and application development were not started.
