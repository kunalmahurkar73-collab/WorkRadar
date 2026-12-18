# Git And Release Rules

**Status:** Step 3 engineering standard; implementation not authorized. Baseline: Master PRD v3.0 plus approved v3.0.1 delta (D01–D66). Read `docs/06-delivery/PRD_ACCEPTANCE_RECORD.md`, `docs/01-product/PRODUCT_DECISIONS.md` and `docs/06-delivery/RELEASE_SCOPE_MATRIX.md`. These standards operationalize, not replace, approved requirements. Conflicts require owner resolution. Targets are unmeasured.

## Repository discipline
Use existing approved repository and main branch; no new remote or global Git changes. Verify root, branch, remote and status before commit; if ownership issue use command-local safe.directory only for verified root. Preserve personal repository identity; no global corporate identity changes. No commit/push until Step 6 authorization. Review staged diff, ignore secrets, build output, local settings and private workshop materials unless redistribution approved. Never force push or destructive reset without explicit approval.
## Release sequence
Step 5 local R1; Step 5B tests; Step 6 approved commit/push after privacy review; Step 7 manual Vercel import and correct Next.js preset, verify private window/mobile, server env and isolation. Step 7b session checkpoint; Step 9 schema planning; Step 10 approved Supabase migrations/RLS; Step 11 independent testing; Step 12 actual AI workflow evidence. No Step 8 invented. Verify costs and limits before enabling paid resources.
## Rollback and signoff
Record commit, environment, prompt/model version, evidence and approvals. Roll back app/prompt independently; future migrations expand-contract, backup and restore tested. No production readiness claims. Critical privacy/security/factual failures cannot be waived. R2–R4 gates remain separate.
