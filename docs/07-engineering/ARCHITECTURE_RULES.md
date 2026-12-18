# Architecture Rules

**Status:** Step 3 engineering standard; implementation not authorized. Baseline: Master PRD v3.0 plus approved v3.0.1 delta (D01–D66). Read `docs/06-delivery/PRD_ACCEPTANCE_RECORD.md`, `docs/01-product/PRODUCT_DECISIONS.md` and `docs/06-delivery/RELEASE_SCOPE_MATRIX.md`. These standards operationalize, not replace, approved requirements. Conflicts require owner resolution. Targets are unmeasured.

## Dependency direction
UI -> application -> domain; application defines ports; adapters implement ports; composition root wires implementations. Domain imports no Next.js, Supabase, provider SDK or connector. Enforce with import checks. Modular monolith, not microservices. Work item, priority, source, action and AI briefing modules in R1; other modules remain conceptual until their release.
## Data and contracts
Unified source-independent records; validate normalized fields and provenance. Use stable synthetic source IDs; dedupe source/external ID, preserve source timestamp and freshness; unknowns explicit. API contracts specify request/response, authorization, validation, pagination, error codes and request IDs. Reject stale writes where applicable; idempotent replay. Source ownership matrix governs fields; local Done never claims upstream update. No live connectors or external sends in R1.
## Isolation and persistence
Before build approve an ADR choosing browser-local synthetic state or ephemeral server session, with separate actor views and no shared mutable public records. Server AI endpoint must validate and limit authorized synthetic inputs; never trust client identity for protected data. R2 Supabase Auth/Postgres/RLS; Step 9 schema plan, Step 10 migrations. No database provisioning here.
## Connector contract
Metadata, validate connection, fetch cursor, normalize, map ACL, checkpoint; synthetic Jira, Azure DevOps, Outlook, Excel, GitHub, Confluence, PagerDuty. Test dedupe, malformed input and stale data. Live retries, rate limits, revocation/deletion and quarantine recovery designed before R3. No writeback. Review source ownership and permission details before affected implementation.

## Approved R1 ADR
Read docs/03-architecture/ADR-001-R1-DEMO-ISOLATION.md. D67–D76 govern conflicting older text. Browser-local state only; no serverless memory durability assumption, external store or database during Step 5. Separate 5A.1 authorization required.
