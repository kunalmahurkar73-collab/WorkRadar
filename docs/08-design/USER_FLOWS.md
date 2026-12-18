# User flows and state transitions
1. Daily review: open demo → choose date/timezone → read briefing or labeled fallback → inspect critical item → view evidence → return to feed with context. If no data show empty, if failure show retry/stale authorized snapshot. Never label fallback as AI.
2. Priority: feed → intersect team/source/status filters → inspect rank factors → open item → return preserving filters. Incomplete score shows range; no exact invented value. Closed items excluded.
3. Search: enter ID/title → authorized results → detail; exact ID first; no results offers clear filters; invalid/failed request shows error not empty. 25/page.
4. Assign: open detail → select eligible fictional assignee → confirm → pending → local success or rollback/error. Unauthorized or ineligible action rejected without disclosure. No commercial assignment workflow in R1.
5. Done: detail → confirmation explicitly says local only → pending → local done, remove from open feed; parent unchanged; source snapshot unchanged. Failure restores state. No external update claim.
6. Snooze: detail/feed → choose future time with timezone → confirm personal scope → personal snoozed state → expiry returns open item. Other authorized manager view unaffected; critical risk remains visible in team risk view. Reject past expiry and unauthorized action. Two-view isolation design pending ADR.
7. Blocker: dashboard → affected item → dependency evidence → owner or Unknown → return. Do not infer blame or capacity.
8. Mobile: same journeys with stacked layout, keyboard/touch controls, no hover-only actions.

Acceptance: each flow has positive, negative, boundary and permission scenario. No actual interactions executed in Step 4A.
