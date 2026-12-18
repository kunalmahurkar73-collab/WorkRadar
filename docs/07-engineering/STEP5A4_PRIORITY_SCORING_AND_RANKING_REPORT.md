# Step 5A.4 - Deterministic priority scoring and ranking

**Date:** 17 December 2026  
**Owner authorization:** Kunal Mahurkar explicitly authorized Step 5A.4, SC-01 to SC-12.  
**Engineering verdict:** PASS for the authorized pure-domain scope. Formal owner acceptance pending.

## Authority and preflight

Read AGENTS.md, STATUS.md, approved D59/D60/D70-D76, PRIORITIZATION_MODEL.md, applicable FR/NFR/AIR requirements, workflow specification, SOURCE_OF_TRUTH_MATRIX.md, ROLE_PERMISSION_MATRIX.md, ADR-001, Step 4H gate register, engineering and testing rules, requirements traceability, the accepted Step 5A.3 report, canonical fixtures, normalization code, actor scope, selectors and tests. The owner-approved SC contracts supersede the older proposed end-of-workday date-only deadline rule. No other material conflict blocked the increment. Preflight and postflight protected baseline: 140/140 SHA-256 matches; AGENTS.md: approved 21 lines. No baseline regeneration.

## SC-01 to SC-12 disposition

| Contract | Result | Implementation and evidence |
|---|---|---|
| SC-01 business impact | PASS | 0/25/50/75/100 bands, highest supported single band; no title-based inference; factor validation tests |
| SC-02 deadline urgency | PASS | Exact elapsed-hour boundaries and date-only local-day bounds; DST and timezone tests |
| SC-03 blocker severity | PASS | Incoming confirmed dependency mapping; outgoing and possible-risk distinction; duration ignored as automatic severity |
| SC-04 lifecycle risk | PASS | Independent factor bands; unknown detailed lifecycle status never supplies zero |
| SC-05 escalation | PASS | Active manager/critical confirmation, sign-off distinction, resolution and exact 24-hour freshness boundary |
| SC-06 work item age | PASS | Documented creation instant or local date bounds; negative age and unknown tests |
| SC-07 arithmetic | PASS | Integer hundredths weighted sum, one half-up rounding, approved thresholds and band validation |
| SC-08 uncertainty | PASS | Verified, absent, range, unknown, conflict, invalid and future/ineligible states; stale comparable revision handling |
| SC-09 incident override | PASS | PagerDuty critical, linked, confirmed, unresolved, unwithdrawn, unexpired; D71 fixed historical attestation without score |
| SC-10 ranking | PASS | Override, lower/upper, due date, precision, exact instant and stable ID order; actor scope and input-order tests |
| SC-11 selectors | PASS | Ranked feed, Focus Today cap, Immediate Attention, possible Critical, blockers, blocked owners and revalidation selectors |
| SC-12 verification | PASS | Separate synthetic calibration inputs and boundary tests; no factor values added to accepted work items |

## Calculation and evidence rules

Weights are impact 25%, deadline 25%, blocker 20%, lifecycle 15%, escalation 10% and age 5%. Factor bands are approved 0-100 values (escalation 0/50/100). Multiplication uses integer hundredths; lower and upper totals retain unrounded precision. Half-up rounding occurs once at the total, with Critical 80+, High 60+, Medium 40+ and Low below 40. Unknown factors contribute 0-100 bounds, never an asserted zero. Conflicts retain supported bounds; newer comparable fixture revisions supersede stale values. Future, invalid or unproven evidence cannot qualify at the reference cutoff. A single category can be shown with an incomplete-evidence marker when both rounded endpoints fall within it.

Deadline urgency uses a supplied reference instant and 4/24/72/168 elapsed-hour boundaries. Date-only deadlines span local midnight inclusive to the next local midnight exclusive, including DST days; no exact time is fabricated. Creation age uses elapsed 24-hour days and 1/4/8/15-day boundaries. Missing creation time remains unknown. Explicit no deadline and unknown deadline are separate. The synthetic baseline reference in canonical factor profiles is not represented as a verified upstream event timestamp.

Verified incident override requires PagerDuty critical severity, confirmed item link and authoritative verification chronology. It ends at the earlier of explicit expiry, resolution/withdrawal or 24 hours after last verification; the exact expiry instant needs revalidation. DEMO-402 retains its separately approved D71 override only at the fixed historical 09:00 PST snapshot. Outside that attestation, absent fresh verification triggers revalidation and ordinary range evaluation. A valid override has no score or range. Manual override creation is excluded.

Ranking is override first, then descending rounded lower and upper bounds, earliest local due date, exact-time before date-only on the same day, chronological exact instant, and ascending canonical ID. Only active items in the synthetic actor presentation scope qualify. Focus Today takes at most four ranked eligible items. Immediate Attention contains valid active overrides and active records with a confirmed rounded lower bound of at least 80. Possible Critical records are separate. Personal snooze is a test-only selector input and never changes another actor's team attention.

## Canonical historical calculation

At 16 December 2026 09:00 PST, only approved deadline facts and explicitly documented no-blocker facts supply factor values. Impact, lifecycle risk, escalation and creation age are unknown for all six; incoming blocker severity is unknown for DEMO-398 and DEMO-374 despite confirmed blockage. Provisional design labels are not inputs.

| Ranked ID | Calibrated result | Rounded bounds | Historical design label | Attention / blocker interpretation |
|---|---|---|---|---|
| DEMO-402 | D71 Critical Override; no score/range | none | Critical Override | Immediate Attention; blocks release train but Kenji not confirmed blocked |
| DEMO-398 | 18.75-93.75 | 19-94 | Critical, provisional 84 | Possible Critical; Marcus confirmed blocked |
| DEMO-374 | 12.50-87.50 | 13-88 | Medium, provisional 48 | Possible Critical; Devon confirmed blocked |
| DEMO-391 | 12.50-67.50 | 13-68 | High, provisional 72 | No confirmed blocker; 09:12 Confluence evidence excluded from 09:00 |
| DEMO-385 | 12.50-67.50 | 13-68 | Medium, provisional 54 | No confirmed blocker |
| DEMO-360 | 6.25-61.25 | 6-61 | Low, provisional 32 | Design Sample, no confirmed blocker |

This ordering follows the SC-10 calibrated rules; it does not rewrite the accepted illustrative Step 5A.3 labels or counts. Calibrated Immediate Attention is 1 (DEMO-402), possible Critical review is 2 (DEMO-398, DEMO-374), blocked teammates are 2 (Marcus, Devon), and Focus Today selects the first four ranked IDs. No numeric calculated score is confirmed for a canonical item because required factor evidence remains incomplete.

## Verification record

Executed on 17 December 2026 with Windows `npm.cmd`:

| Command | Actual result |
|---|---|
| `npm.cmd run typecheck` | PASS |
| `npm.cmd run lint` | PASS, no warnings |
| `npm.cmd run test` | PASS, 5 files, 60 tests (40 new Step 5A.4 tests) |
| `npm.cmd run archcheck` | PASS, 28 source files |
| `npm.cmd run build` | PASS, six existing app routes |
| `npm.cmd run test:e2e` | PASS, 12 browser tests |

An early unit run failed on an invalid synthetic factor value of 80, which is not an allowed factor band. The test fixture was corrected to a feasible weighted score of 80; the final suite passed. Vitest displayed its existing future config-loader warning; Playwright displayed NO_COLOR/FORCE_COLOR environment warnings. No dependency installation, live connection or AI execution occurred. Architecture and browser results after the final domain change are recorded above.

## Files created and modified

Created: `src/domain/priority/factors.ts`, `time-factors.ts`, `evidence-factors.ts`, `override.ts`, `ranking.ts`, `canonical-profile.ts`; `tests/support/priority-fixtures.ts`, `tests/priority-scoring.test.ts`; this report. Modified: `docs/02-requirements/REQUIREMENTS_TRACEABILITY.md`, `STATUS.md`. Accepted canonical fixtures, prior test files, AGENTS.md, dependencies, approved decisions, ADR-001, designs and protected artifacts were not changed.

## Limits and next gates

These are pure synthetic domain contracts, not integrated screens, production authorization or live source reconciliation. Most canonical factor inputs remain unknown, so historical provisional design scores are not reproducible or superseded. The actor switch remains presentation-only. Business impact evidence, source ACLs, real incident revalidation, detailed lifecycle statuses, action overlays, UI integration, genuine AI, Supabase and live systems remain gated. Step 5A.5 needs separate explicit owner authorization. D66 and all publication, asset-rights, accessibility and browser QA gates remain intact.

## Formal owner acceptance - 17 December 2026

Kunal Mahurkar formally accepted WorkRadar Step 5A.4, including SC-01 to SC-12, deterministic scoring, uncertainty handling, critical overrides, ranking, blocker intelligence and the documented verification results. Acceptance retains the original engineering findings, limitations and outstanding approval gates. Step 5A.5 remains unauthorized and requires separate explicit owner authorization.
