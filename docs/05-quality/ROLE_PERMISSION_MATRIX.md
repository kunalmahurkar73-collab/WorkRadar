# Authorization matrix
Deny by default; tenant membership AND resource relationship AND action grant AND source ACL for imported data. Explicit deny/revocation wins. Admin config rights do not imply content rights. Server checks every request, export, search, count, cache and AI context; RLS defense in depth in R2.
| Role | Read | Create/update | Assign | Approve | Export |
|---|---|---|---|---|---|
| Director | Granted portfolio | Granted portfolio | Eligible scoped users | Explicit commercial grant | Scoped |
| Regional manager | Region and permitted shared metadata | Region | Region | Explicit grant only | Scoped |
| Engineering manager | Engineering scope | Engineering scope | Eligible scoped users | Explicit grant only | Scoped |
| Architect | Assigned discovery | Discovery/SOW | Discovery only by default | No | Scoped |
| Coordinator | Initiative | Initiative | Delegated contributors | No unless granted | Initiative |
| Contributor | Own/shared authorized | Own authorized fields | No unless delegated | No | Own scope |
| Reviewer | Assigned review | Review decision | No | No | No by default |
| Approver | Assigned approval | Approval record | No | Explicit approval type | No by default |
| Admin | Configuration metadata | Configuration | Membership only | No content approval | Config only |
| Viewer | Explicit read grant | No | No | No | No by default |
Shared workload metadata: permitted owner, date window, aggregate planned hours and conflict flag; title, customer, SOW, rates, source body excluded unless separately granted. No leave reason. Temporary grants expire; offboarding revokes sessions and increments ACL revision; cache checked against current revision. Invitations single-use and expiring; role changes audited. Public demo isolated synthetic session; no real identities, shared writes, external sends or privileged keys. Test each allow/deny pair, direct ID access, counts and cache revocation.

## R1 demo boundary
Fictional actor switch is not authentication. Public-safe synthetic scope only; server never trusts client role claims. Personal Snooze is actor-specific; Assign/Done namespace-local. Exact eligible owners, actor permissions and evidence allowlist remain pending before affected features. Enterprise roles below/above remain R2+ planning, not R1 security assurance.
