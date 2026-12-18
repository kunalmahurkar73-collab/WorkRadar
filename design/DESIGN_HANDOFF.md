# WorkRadar V4.1 — Final Engineering Handoff Guide

## 1. Scope & Guardrails
- **R1 Assignment Scope Only:** Dashboard, AI Briefing, Priority Feed, Global Search, Work Item Details, Blocker Details & Human Radar, Assign Owner, Mark Done, Personal Snooze, Empty/Error/Loading/Fallback states, and Responsive Mobile Dashboard.
- **Out of Scope:** Live external integrations, autonomous AI actions, employee surveillance/performance scoring, enterprise administration, billing, or calibration settings pages.
- **Confidentiality:** Maintain D66 confidentiality; all personas and records are fictional/synthetic.

## 2. Export Limitations & Alternatives
1. **`tailwind.config.js`:** Stitch canvas supports `screen`, `html`, `design_system`, `document`, `image`, `text`, and `url` nodes, not `.js` files. The complete token configuration is documented in `DESIGN_TOKENS.md` (`document` node) and preserved on disk at `/workspace/tailwind.config.js`.
2. **External CDNs:** Prototype HTML files reference Tailwind Play CDN and Google Fonts/Material Symbols CDNs. Engineering must compile Tailwind CSS and self-host font/icon assets for production.
3. **Accessibility & Multi-Breakpoint QA:** Automated `design-checker` verified `0` errors at `390px` and `1280px`. Engineering must complete `axe-core` contrast/focus-trap audits and `320px`/`430px`/`768px`/`1024px`/`1440px` browser QA.
