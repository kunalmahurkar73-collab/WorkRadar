# Testing Standards

**Status:** Step 3 engineering standard; implementation not authorized. Baseline: Master PRD v3.0 plus approved v3.0.1 delta (D01–D66). Read `docs/06-delivery/PRD_ACCEPTANCE_RECORD.md`, `docs/01-product/PRODUCT_DECISIONS.md` and `docs/06-delivery/RELEASE_SCOPE_MATRIX.md`. These standards operationalize, not replace, approved requirements. Conflicts require owner resolution. Targets are unmeasured.

## Test strategy
Map FR/NFR/AIR and decisions to test IDs, release and evidence; complete reverse mapping before affected work. Unit: ranking, tie order, missing evidence, expiry, validation, source mapping. Integration: adapter normalization/dedupe, action scope, local state, AI schema/fallback. E2E: dashboard, priority feed, search, detail, Assign, Done, Snooze, empty/error states; two isolated actor views and no upstream writeback. Security: unauthorized IDs, cross-session reads/writes, injection, secret leakage. Accessibility: keyboard, focus, contrast, mobile. AI: independent dataset, benchmark and regression per AI rules.
## Performance
Planned R1 500 items/10 concurrent; LCP <=2.5s, search p95 <=1s, ordinary read p95 <=500ms, AI p95 <=15s. Record device, network, service tier, dataset, sample size, cold/warm and errors. Pilot 100k items/100 concurrent and restore tests later. Do not claim targets met without measurements.
## Evidence protocol
Step 5B run actual browser interactions, not screenshots alone. Record date, version, command, expected/actual, PASS/FAIL/NOT VERIFIED, sanitized evidence path. Preserve dated runs; fix and rerun failed cases plus regression. No fabricated tests or silent skips. Critical failures block release. Step 11 independent user test with synthetic data; document feedback and changes.
