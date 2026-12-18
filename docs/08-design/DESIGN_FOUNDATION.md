# WorkRadar | R1 design foundation
Status: Step 4A authorized; proposals for owner review, not final design or implementation. Baseline: D01–D66, v3.0.1 delta. Original assignment governs submission.

## Product and audience
A manager needs a consolidated daily view of top work, changes, urgent attention and blocked people. Design for a fictional delivery manager with limited review time, and a second authorized manager for personal snooze verification. No actual employer structure. R1 is an isolated synthetic demo, not an authenticated enterprise product. R2 portfolio, weekly reporting, My Work, commercial authorization and capacity management; R3 live read-only connectors; R4 commercial tenancy are outside this design.

## Design principles
Lead with decisions and evidence, not decorative charts. Show selected local date/timezone, source freshness and demo label. Distinguish source state from local state. Keep critical risk visible even if personally snoozed. Never imply live sync. AI summary must be grounded, advisory, labeled with generation/freshness and distinguish fallback. Design no chatbot, autonomous actions or semantic search. AIR-006 advisory suggestions may appear within briefing; do not add the R2 recommendation workflow (FR-011). Unknown evidence is unknown, not zero. Avoid performance rankings of people.

## Visual system proposal
Use neutral surfaces, restrained accent, text plus icon for status; 4/8 spacing scale, 12–16px card padding, 14–16px body, 24–32px page title, 44px preferred touch targets. These are starting points, not locked tokens. Explore at 1440px and 360px; keyboard, 200% zoom, visible focus, reduced motion, WCAG 2.2 AA target (4.5:1 normal text, 3:1 large text and relevant non-text controls). No claims of measured compliance. Use accessible tables or stacked cards on mobile, no horizontal page scroll.

## Review gates
Four dashboard concepts only initially; owner selects one before all screens. Review synthetic content before sending to Stitch and inspect export. Confirm mentor accepts Stitch export or arrange Figma handoff before submission. Do not import generated code as implementation. No real identities, private files, credentials or held-out fixtures in design prompts. Preserve actual prompts and manual edits for Step 12.
