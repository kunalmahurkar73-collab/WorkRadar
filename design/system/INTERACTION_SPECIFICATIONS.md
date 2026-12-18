# WorkRadar V4.1 — Interaction Specifications

## 1. Prototype vs. Production Boundary
- **Implemented in Prototype:** Client-side filtering, search (`Cmd/Ctrl+K`, `↑/↓`, `Enter`, `Esc`), item switching (`?item=DEMO-...`), modal/drawer toggles, theme switching, and simulated local state previews (`Assign Owner`, `Mark Done`, `Personal Snooze`, `Undo`, `AI States`).
- **Production Engineering Requirements:** Server-backed RBAC authorization, persistent local-state vs. upstream-source sync separation, strict modal focus-trapping (`Tab` cycling + focus restoration), and real API error handling without fake success states.

## 2. Mandatory Business Rules
1. **Local Mark Done (`SCR-10`):** Updates WorkRadar local state only. Never closes Jira, GitHub, or Azure DevOps items, and never auto-resolves unrelated blockers. Undo restores the original item specifically.
2. **Personal Snooze (`SCR-11`):** Personal to the current user (`Jordan Taylor`). Never hides critical work from other authorized managers and never changes priority, owner, or deadlines.
3. **Assign Owner (`SCR-09`):** Human selection only; zero capacity, availability, performance scores, or AI auto-assignment.
4. **Advisory AI (`SCR-07`, `SCR-12`, `SCR-13`):** Never modifies work automatically; preserves deterministic access during AI loading or outage.
