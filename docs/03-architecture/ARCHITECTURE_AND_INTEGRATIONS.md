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
