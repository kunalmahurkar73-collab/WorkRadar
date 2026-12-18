# Screen inventory
Proposed reference IDs; not separate routes in every case. SCR-01–06 satisfy required screens/states.

| ID | Reference | FR IDs | Required content |
|---|---|---|---|
| SCR-01 | Daily dashboard | FR-006, FR-008, FR-010, FR-012, FR-013, FR-024, FR-028, FR-033, FR-034, FR-035 | Four questions, date/timezone, top work, critical risk, activity, AI state |
| SCR-02 | Priority feed | FR-012, FR-013, FR-022, FR-024, FR-027, FR-033, FR-034, FR-035 | Stable rank, score/range, filters, snoozed view, critical risk |
| SCR-03 | Item details | FR-018, FR-019, FR-020, FR-021, FR-022, FR-024, FR-028, FR-033, FR-034, FR-035 | Evidence, owner, due, source/local state, actions |
| SCR-04 | Search | FR-026, FR-027, FR-033, FR-034, FR-035 | Query, results, pagination, no results, filters |
| SCR-05 | Empty state | FR-006, FR-013, FR-024, FR-026, FR-034, FR-035 | No work, no blockers, no matches distinct |
| SCR-06 | Error state | FR-034, FR-035 | Retry, stale authorized snapshot, no invented data |
| SCR-07 | AI briefing evidence | FR-008, FR-010, FR-033, FR-034 | Four sections, evidence links, generation time, advisory |
| SCR-08 | Blocker details | FR-019, FR-024, FR-033 | Dependency direction, affected work, unknown owner |
| SCR-09 | Assign dialog | FR-019, FR-020, FR-034 | Eligible fictional assignee, pending/success/error |
| SCR-10 | Mark Done dialog | FR-019, FR-021, FR-034 | Local-only confirmation, parent unchanged |
| SCR-11 | Personal Snooze dialog | FR-013, FR-019, FR-022, FR-034 | Future expiry, personal scope, critical visibility |
| SCR-12 | Loading states | FR-008, FR-034, FR-035 | Skeleton, generation status, accessible announcement |
| SCR-13 | AI fallback | FR-008, FR-010, FR-034 | Explicit non-AI fallback, retry, freshness |
| SCR-14 | Mobile dashboard | FR-006, FR-035 | 360px stacked layout, accessible controls |

Every screen: synthetic label, appropriate empty/loading/error, keyboard focus, accessible names, no hidden unauthorized content. Dialogs return focus to trigger; pending prevents duplicate action; failure restores prior state. Screen references are proposals until owner acceptance.
