# WorkRadar — engineering planning baseline
AI-powered work prioritization dashboard for enterprise services. Product baseline v3.0.1: Master PRD v3.0 plus D01–D66 approved delta. Step 2C accepted; Step 3 authorized for documentation only. No application build yet.

## Read in order
1. `AGENTS.md` and `STATUS.md`.
2. `Requirements/Assignment.txt` and `Requirements/Steps to Complete Assignment.txt` (submission authority).
3. `docs/MASTER_PRD.md` (historical v3.0 snapshot) alongside `docs/06-delivery/PRD_ACCEPTANCE_RECORD.md` and `docs/01-product/PRODUCT_DECISIONS.md` (current delta supersedes conflicts).
4. `docs/06-delivery/RELEASE_SCOPE_MATRIX.md`, `docs/06-delivery/RELEASE_CRITERIA.md`, `docs/05-quality/CONFIDENTIALITY_REQUIREMENTS.md`.
5. `docs/07-engineering/ENGINEERING_RULES.md` and relevant companion standards; `.agents/skills/write-prd/SKILL.md` for PRD work.

## Workshop and scope
R1 synthetic isolated assignment MVP; R2 enterprise persistence; R3 authorized live integrations; R4 commercial. Original workshop files preserved. Step 4 Stitch after Step 3 acceptance; Step 5 implementation separately authorized. Step 9 data plan and Step 10 database. Existing PDFs and HTML may show older decisions; read current delta alongside them. Draft evaluation cases are not validated or executed. No production readiness claim.

## Installation
This is a documentation-only incremental update. Back up matching files, extract into project root, verify locally. No npm install, Git commit/push or deployment. See `STATUS.md` for current gate.

## Current checkpoint — Step 4H
Baseline v3.0.2, D01–D76 approved; V4.1 frozen. Read acceptance record, ADR-001 and STEP4H_GATE_REGISTER.md. Step 5A.1 awaiting explicit approval. Historical PDFs and workshop snapshots remain unchanged. No application or release tests executed.

## Step 5A.1 local scaffold
Owner authorized this increment on 16 December 2026. Use Node.js 24 and npm.cmd ci, then npm.cmd run dev and open http://127.0.0.1:3000. Run npm.cmd run typecheck, npm.cmd run lint, npm.cmd run test, and npm.cmd run build. Browser checks use npx.cmd playwright install chromium and npm.cmd run test:e2e. Routes are previews; runtime AI and Supabase remain disabled. See docs/07-engineering/STEP5A1_SCAFFOLDING_REPORT.md.
