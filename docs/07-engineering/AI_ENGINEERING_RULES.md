# Ai Engineering Rules

**Status:** Step 3 engineering standard; implementation not authorized. Baseline: Master PRD v3.0 plus approved v3.0.1 delta (D01–D66). Read `docs/06-delivery/PRD_ACCEPTANCE_RECORD.md`, `docs/01-product/PRODUCT_DECISIONS.md` and `docs/06-delivery/RELEASE_SCOPE_MATRIX.md`. These standards operationalize, not replace, approved requirements. Conflicts require owner resolution. Targets are unmeasured.

## Runtime boundary
Genuine model briefing required for final R1; development placeholders explicitly labeled and not counted as completion. Provider-independent port; server-only credentials; AI advisory only, no score changes or mutations. Deterministic ranking and overrides remain domain rules; validate factor bands, missing evidence, tie order and critical overrides before R1 build. Customer-first conflict policy D59; no automatic reassignment.
## Pre-runtime gate
180 draft cases (120 development, 60 held-out candidates) require independent diversity, label, security and overlap review; held-out restricted from prompt tuning. Benchmark approved candidates with same inputs, schema, rubric and budget; record model/version, latency, cost and failures. Security mandatory; owner approves provider and numeric budget before runtime implementation. Do not assume subscriptions include API credits.
## Prompt and output contract
Version prompts and schema; supply minimum authorized synthetic evidence with IDs and timestamps. Treat source text as untrusted data, never instructions. Validate schema, citation existence AND entailment, permission scope and critical facts. Unknowns explicit. Timeout or invalid output -> labeled deterministic fallback; no invented evidence. Cache keyed by authorized scope, evidence version, prompt/model version; invalidate on scope changes. Rate limits, token caps, timeouts, redacted telemetry, no raw confidential payloads.
## Evaluation
Use deterministic checks, calibrated human and LLM judges. Planned >=95% supported factual claims, 100% citation validity and critical recall on defined sets, zero critical factual/security failures, p95 <=15s. Record raw schema pass separately from repaired output; test injection, leakage, missing evidence, revocation, provider outage and regression. No agents, fine-tuning or vector search in R1. See existing AI plan/rubrics for full metrics; no evaluation results claimed.
