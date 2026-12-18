# ADR-001 — R1 synthetic demo isolation
Status: Accepted by product owner, 16 December 2026 (D67–D76). Implementation not authorized by this ADR.

## Context and decision
R1 uses immutable public-safe synthetic fixtures and browser-local action overlays behind a replaceable storage port. No database, external store or server memory durability assumption. Next.js server AI endpoint is stateless and disabled until D62–D63/D74 gates. Browser-only state is demo isolation, not enterprise authentication or trusted audit. R2 Supabase remains Steps 9–10.

## Alternatives
Browser-local chosen for low cost and workshop fit. Server memory rejected as unreliable across serverless instances. Opaque sessions plus shared storage deferred because they require an approved durable store and server authorization. Early database rejected as premature R2.

## State and trust boundaries
- Separate browser profiles and randomly generated demo namespaces; key overlays by namespace, actor where personal, and record. Same namespace shares Assign/Done overlays across fictional views; Snooze is personal. Actor switching is presentation only. No confidential data or secrets in browser storage.
- Preserve state on reload; expire after 24 hours inactivity, clear namespace on Reset Demo, and synchronize same-namespace tabs. Proposed implementation detail: use IndexedDB transactions for atomic compare-and-set and BroadcastChannel notifications (storage adapter choice to confirm in 5A.1). Do not claim localStorage read/write is atomic across tabs. Reject stale versions; no silent overwrite. If storage unavailable, report limitation and use explicitly labeled ephemeral state or disable mutation.
- Immutable fixture IDs/versions; overlays record actor, record, operation ID, prior/new values, revision and time. Undo checks original operation and current revision; reject stale Undo. Local audit is synthetic, user-editable and not compliance evidence. Reset/expiry must invalidate old tab revisions; no cross-device persistence.
- Server AI reconstructs context from allowlisted canonical fixtures, never arbitrary browser records or client role assertions. Public endpoint has only public-safe synthetic scope; any privileged scope requires actual server-verified identity, excluded from R1. Local overlay changes are not included in server briefings unless a separately approved validated mechanism exists. Label snapshot and scope. Server-side secrets only. Enforce quotas before provider calls; if global quota cannot be reliably enforced without shared state, keep runtime AI disabled until an approved solution exists.
- D60 critical work remains visible to other authorized demo actors; D61 no upstream writeback. Local action eligibility is demo policy, not a security boundary. No real enterprise API access.

## Planned verification (not executed)
Two independent browser profiles cannot affect each other; two tabs in same namespace see committed revisions; competing stale actions reject; reload retains; reset and expiry invalidate old state; personal snooze does not hide critical work from another actor; Done leaves source unchanged; targeted Undo rejects newer revisions; malformed client context cannot expand server fixture scope; no secrets in bundle; serverless cold starts do not lose browser state. Record dated results before affected acceptance. AUD-059 design decision accepted; implementation evidence open.
