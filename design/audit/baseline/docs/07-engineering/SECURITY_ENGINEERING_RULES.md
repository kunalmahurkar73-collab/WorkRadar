# Security Engineering Rules

**Status:** Step 3 engineering standard; implementation not authorized. Baseline: Master PRD v3.0 plus approved v3.0.1 delta (D01–D66). Read `docs/06-delivery/PRD_ACCEPTANCE_RECORD.md`, `docs/01-product/PRODUCT_DECISIONS.md` and `docs/06-delivery/RELEASE_SCOPE_MATRIX.md`. These standards operationalize, not replace, approved requirements. Conflicts require owner resolution. Targets are unmeasured.

## Threat and privacy baseline
D66 applies everywhere: fictional identities, synthetic records, no employer/customer/team identifiers, confidential structures, secrets or real business records in product artifacts, AI inputs, screenshots, logs or public releases. Author attribution only where appropriate. Review threat model before build; trust boundaries include browser, server, model, adapters and future database.
## Controls
Deny by default; server authorization for protected reads and mutations; validate input and output, scope evidence before model calls, reject unauthorized IDs and stale writes. R1 isolated synthetic sessions; test cross-session access and state changes. Never use client-supplied role as production authority. R2 relationship-aware policy and RLS, test direct API and database bypass. Secrets server-only, ignored env files, placeholders in examples, rotate exposed credentials. Rate limits and request size limits; safe errors and redacted logs; dependency review.
## Publication checks
Apply existing PRIV-01–06 checklist: scan source, docs, datasets, generated assets, rendered PDFs, screenshots, metadata and Git history as applicable; manually review context, not only regex. Report categories/counts without reproducing sensitive values. No push/deploy with unresolved critical issues. Verify deployed access and isolation before public access. Actual employer authorization/IP review before live use; no compliance certification claim.
## Audit
Record actor/action/time/before-after for required operations, protect audit integrity, avoid sensitive payloads. Retention/deletion and incident response defined before pilot. Critical security failures block release.
