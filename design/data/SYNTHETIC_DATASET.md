# WorkRadar V4.1 — Canonical Synthetic Dataset

**Disclaimer:** All records, metrics, people, and source citations are synthetic demonstration data. No live integrations exist.
**Timezone:** `America/Los_Angeles (PST)` · **Briefing Snapshot:** `Dec 16, 2026 · 09:00 AM PST` (fixed historical prototype snapshot; runtime freshness must be derived).

## 1. Priority Model (Calibration Pending)
- **Six-Factor Weights:** Business impact `25%`, Deadline urgency `25%`, Blocker severity `20%`, Lifecycle risk `15%`, Escalation `10%`, Work item age `5%`.
- **Proposed Thresholds:** Critical `80+`, High `60–79`, Medium `40–59`, Low `< 40` (all calibration pending).
- **Critical Override:** Verified critical-incident overrides (`DEMO-402`) bypass numeric scoring without fabricating a score.

## 2. Canonical Work Items
| ID | Title | Owner (Fictional) | Priority / Score | Deadline | Stage | Blocker / Source |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `DEMO-402` | Checkout API p95 latency crossed 480ms in staging | Kenji Sato | Critical · `OVERRIDE` | Today, 4:00 PM | Staging Triage | Blocks release train · PagerDuty `PD-8841`, GitHub `PR #819`, Jira |
| `DEMO-398` | Approve OAuth token rotation PR #814 | Marcus Chen | Critical · `84*` (Pending) | Today, 5:30 PM | Review Gate | Blocked 3h (Mobile QA) · GitHub `PR #814`, Azure DevOps `#398` |
| `DEMO-391` | Finalize Q1 onboarding copy & illustration pack | Sara Al-Mansoor | High · `72*` (Pending) | Tomorrow, 12:00 PM | Design Review | None (Potential handoff risk) · Confluence `v4` |
| `DEMO-385` | Review 12 synthetic beta notes on export flow | Elena Rostova | Medium · `54*` (Pending) | Dec 18 | Research Synthesis | None · Excel `Sheet 12` |
| `DEMO-374` | Provision staging warehouse read key for cohort backfill | Devon Brooks | Medium · `48*` (Pending) | Dec 18 | Access Pending | Blocked 1h (Key from Kenji) · Outlook `#374` |
| `DEMO-360` | Update partner API changelog draft for Q1 | Maya Patel | Low · `32*` (Pending) | Dec 22 | Drafting | None · Design Sample |

## D71–D72 disposition
The six rows above are authoritative for design data; SCR-01 94 for DEMO-402 and 78 for DEMO-391 are superseded. No numeric score for override; 72 remains provisional. 09:12 evidence is excluded from 09:00 briefing, may appear in later activity. Counts derive from authorized records: initial priority distribution 2/1/2/1, not hardcoded runtime values. Do not invent missing exact deadlines, source versions, evidence or blocker facts. Normalize and approve complete fixture schema, count predicates and seven portrait mappings before 5A.3. Original HTML unchanged.
