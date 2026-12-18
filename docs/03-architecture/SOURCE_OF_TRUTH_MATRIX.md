# Field ownership and reconciliation
| Field | Authority | Local behavior |
|---|---|---|
| External issue status/title/owner | Jira or Azure DevOps record | Immutable snapshot; local overlay distinct |
| PR/commit/release | GitHub or Azure DevOps | Read-only evidence |
| Email request | Outlook message | Extract candidate work, human confirms |
| Tracker fields | Excel configured sheet | Import version; no implicit overwrite |
| Documentation | Confluence | Link and permitted excerpt |
| Incident severity | PagerDuty | Verified severity can trigger override |
| Actual hours | Timesheet portal | Reconcile only; future adapter |
| Dashboard publication | 3DEXPERIENCE | Future authorized adapter |
| Local work status/assignment/snooze | WorkRadar | Versioned audited writes |
| Commercial authorization | External commercial system | Authorized reference attestation |
| AI insight | WorkRadar derived | Recompute on source or ACL revision |
Identity tenant/source/connection/external ID unique; cross-source link requires human confirmation; conflicting values displayed with provenance. Revocation immediately denies access at read time, invalidates derived cache/search and queues purge; tombstone prevents resurrection from old events. Source deletion marks unavailable, retains only permitted audit metadata under retention policy. Cursor advances only after durable batch; idempotent upsert by source version, reject older updates, quarantine malformed records. Per-connection lock, bounded retry with jitter, respect Retry-After; dead-letter review and replay after correction. No live source writes in R1–R3.

## R1 approved disposition (D67–D72)
Canonical fixture versions are immutable; Assign and Done are namespace-local overlays; Snooze actor-local; Undo operation/revision scoped. No upstream writes. Server briefing uses canonical snapshot only, not arbitrary client data. Detailed source/actor allowlist and eligibility remain approval gates before 5A.3/6/7/8.
