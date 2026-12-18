# Ui Ux Engineering Rules

**Status:** Step 3 engineering standard; implementation not authorized. Baseline: Master PRD v3.0 plus approved v3.0.1 delta (D01–D66). Read `docs/06-delivery/PRD_ACCEPTANCE_RECORD.md`, `docs/01-product/PRODUCT_DECISIONS.md` and `docs/06-delivery/RELEASE_SCOPE_MATRIX.md`. These standards operationalize, not replace, approved requirements. Conflicts require owner resolution. Targets are unmeasured.

## Design gate
Step 4 Stitch: explore four directions, choose with owner, lock typography/color/spacing/radius/components, export DESIGN.md and screen references. Do not copy third-party branding. Import as visual reference only; no generated code accepted blindly. No design assets created in Step 3.
## R1 screens and interactions
Dashboard (daily top work, activity, urgent attention, blockers, AI summary); priority feed (rank, evidence, filters); item details (owner, status, source, timestamps, blockers, actions); search (authorized results and no results); empty/error/loading states. Assign, Mark Done, Snooze must work, show feedback and preserve scope. Personal snooze expiry and other manager critical visibility; local Done explicitly local. No implied live sync. AI summary shows source, freshness and fallback status.
## Accessibility and responsiveness
WCAG 2.2 AA target: semantic landmarks, keyboard navigation, visible focus, labels, contrast, status announcements, reduced motion, no color-only meaning. Test mobile and desktop; no clipped controls, usable touch targets and responsive tables. Use design tokens and reusable components; avoid unnecessary animation. Measure LCP target <=2.5s under documented conditions.
## Acceptance
Map screens and states to FR IDs, capture screenshots with synthetic data only, verify real interactions at Step 5B. Confirm final Stitch/Figma submission format with mentor; original assignment permits Stitch design but final checklist names Claude/Figma.
