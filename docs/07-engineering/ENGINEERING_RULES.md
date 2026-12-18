# Engineering Rules

**Status:** Step 3 engineering standard; implementation not authorized. Baseline: Master PRD v3.0 plus approved v3.0.1 delta (D01–D66). Read `docs/06-delivery/PRD_ACCEPTANCE_RECORD.md`, `docs/01-product/PRODUCT_DECISIONS.md` and `docs/06-delivery/RELEASE_SCOPE_MATRIX.md`. These standards operationalize, not replace, approved requirements. Conflicts require owner resolution. Targets are unmeasured.

## Authority and scope
Original assignment governs submission; approved delta supersedes older planning text. R1 is the isolated synthetic demo: dashboard, genuine AI summary with labeled fallback, ranked feed, search, details, Assign, Mark Done, Snooze, synthetic adapters. R2 authenticated persistence and enterprise workflows; R3 authorized live read-only integrations and pilot operations; R4 commercial readiness. No premature implementation. Preserve original requirements and workshop files.
## Mandatory gates
Before affected design/build: reverse traceability and factor scoring; isolation design before build. Before runtime AI: independent dataset curation, security cases, entailment, cache authorization, benchmark and numeric budget approval. Before public push/deploy: privacy gates PRIV-01–06 as applicable. Before live use: actual authority, source permission and legal review. Never waive critical failures.
## Decision handling
All 66 decisions remain authoritative; use existing IDs, record deviations as proposed ADRs, seek approval. D57 synthetic authorization only; D58 configurable 40-hour week; D59 customer first with verified critical/authorized exceptions; D60 personal snooze; D61 local Done; D62–66 model, evaluation, isolation, deferred commercial scope and privacy gates. Do not build R2 features merely to demonstrate these rules.
## Evidence
Each change records release, FR/NFR/AIR IDs, decisions, tests, results, known gaps and approval. No fabricated verification. See Definition of Done.
