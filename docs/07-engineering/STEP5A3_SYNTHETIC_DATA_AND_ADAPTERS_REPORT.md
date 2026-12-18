# Step 5A.3 — Synthetic dataset and adapters engineering report

**Date:** 17 December 2026  
**Authorization:** Kunal Mahurkar explicitly authorized Step 5A.3 and approved DC-13 on 17 December 2026.  
**Verdict:** PASS for the scoped foundational contracts; owner acceptance pending.

## Authority and integrity

Read current AGENTS.md, STATUS.md, approved D01–D76, ADR-001, R1 scope, Step 4H gate register, engineering rules, canonical synthetic dataset, design manifest, source-of-truth and role matrices, design handoff, requirements traceability, existing domain/application code, architecture checks, and relevant SCR-01/03/07/08/13/14. DC-13 explicitly classifies all six baseline items as active at 16 December 2026 09:00 PST. The workflow specification says lifecycle status is independent of stage; all six detailed lifecycle statuses remain unknown. No material conflict remains. Protected baseline preflight and postflight: 140/140 matches, zero mismatches; AGENTS.md remains the approved 21 lines.

## Canonical inventory

| ID | Owner | Priority / value | Deadline (PST) | Stage | Blocker | Source reference |
|---|---|---|---|---|---|---|
| DEMO-402 | Kenji Sato | Critical Override, no numeric value | Dec 16, 4:00 PM | Staging Triage | Blocks release train; Kenji not confirmed blocked | PD-8841, GH-819, JIRA-402 |
| DEMO-398 | Marcus Chen | Critical, provisional 84 | Dec 16, 5:30 PM | Review Gate | Mobile QA, 3h | GH-814, ADO-398 |
| DEMO-391 | Sara Al-Mansoor | High, provisional 72 | Dec 17, noon | Design Review | No confirmed blocker; possible handoff risk | CONF-391 |
| DEMO-385 | Elena Rostova | Medium, provisional 54 | Dec 18, date only | Research Synthesis | None | XLS-385 |
| DEMO-374 | Devon Brooks | Medium, provisional 48 | Dec 18, date only | Access Pending | Waiting key from Kenji, 1h; ETA unknown | OUT-374 |
| DEMO-360 | Maya Patel | Low, provisional 32 | Dec 22, date only | Drafting | None | Design Sample only |

Jordan Taylor is the distinct manager persona. The other six are candidate delivery owners. The actor switch is a synthetic presentation scope, not authentication or enterprise authorization. No upstream source IDs or versions are claimed; evidence IDs are internal design references and fixture revisions are internal.

## Adapter and evidence inventory

The application-owned `SyntheticSourceAdapter` port has seven read-only implementations exposed from `src/adapters/synthetic/index.ts`. All validate input and return structured errors. Valid and empty inputs return normalized records; malformed, duplicate, dangling, wrong-source and stale comparable revisions are rejected. Cross-source overwrites and automatic record merging are absent.

| Adapter | Evidence ID | Linked item | Documented Dec 16 time (PST) |
|---|---|---|---|
| PagerDuty | PD-8841 | DEMO-402 | 07:45 |
| Jira | JIRA-402 | DEMO-402 | 07:50 |
| GitHub | GH-819 | DEMO-402 | 08:05 |
| GitHub | GH-814 | DEMO-398 | 06:15 |
| Azure DevOps | ADO-398 | DEMO-398 | 08:30 |
| Confluence | CONF-391 | DEMO-391 | 09:12 |
| Excel | XLS-385 | DEMO-385 | 08:40 |
| Outlook | OUT-374 | DEMO-374 | 08:00 |

D72 selection includes known timestamps at or before the fixed 09:00 PST cutoff and excludes CONF-391 at 09:12; the latter qualifies for later activity. Unknown timestamps never qualify for a time-bounded snapshot. Freshness is computed from a supplied reference time. No briefing generator is implemented.

## DC-01–DC-13 disposition

| Contract | Result | Evidence |
|---|---|---|
| DC-01 | PASS | Exact six typed, frozen records; priority/score assertions |
| DC-02 | PASS | Eight documented mappings across seven adapters |
| DC-03 | PASS | Explicit unknown upstream IDs/versions; undocumented lifecycle unknown |
| DC-04 | PASS | Fixture revision separate from unknown upstream version; stale rejection |
| DC-05 | PASS | Exact-time versus date-only deadline union |
| DC-06 | PASS | Seven unique fictional personas, distinct Jordan/Maya |
| DC-07 | PASS | DEMO-360 Design Sample only; no eighth adapter |
| DC-08 | PASS | Source provenance retained; no merge/overwrite path |
| DC-09 | PASS, demo scope | Contributor own-item/evidence filtering and direct-ID denial; no security claim |
| DC-10 | PASS, contract only | Six candidate owners; no Assign action |
| DC-11 | PASS | Historical timestamps and freshness function |
| DC-12 | PASS | Identifier, source, link, duplicate, timestamp and stale validation tests |
| DC-13 | PASS | Six active classifications; lifecycle unknown; inactive/unknown negative tests |

## Derived results

From validated canonical records: total 6; active 6; Critical 2; High 1; Medium 2; Low 1; Immediate Attention 2; distinct blocked teammates 2 (Marcus and Devon); due today on Dec 16 PST 2. Focus Today accepts an externally approved ranked ID list, filters to active records and caps at four. Final ordering is intentionally deferred to Step 5A.4; there is no score calculation or claimed initial ranked list.

## Verification

Sequential required commands (Windows `npm.cmd`): typecheck PASS; lint PASS after removal of two unused-import warnings and final clean rerun; test PASS (4 files, 20 tests, including 14 new focused tests); archcheck PASS (22 source files); build PASS (six app routes); test:e2e PASS (12 browser tests, including preview and placeholder routes). First test run failed because Vitest did not resolve `@/` in adapter imports; relative imports corrected and the final full run passed. Vitest emitted its existing config-loader future-warning; Playwright emitted NO_COLOR/FORCE_COLOR environment warnings. No dependency installations or external connections occurred.

## Files changed

Created: `src/domain/work-items/canonical.ts`, `selectors.ts`, `scope.ts`; `src/domain/sources/evidence.ts`; `src/application/ports/synthetic-source.ts`; `src/adapters/synthetic/index.ts`, `fixtures/evidence.ts`; `tests/synthetic-contract.test.ts`; this report. Modified: `docs/02-requirements/REQUIREMENTS_TRACEABILITY.md`, `STATUS.md`. No protected file, approved decision, ADR, AGENTS.md, application screen or dependency was changed.

## Limitations and gates

This is a synthetic, read-only foundation. Detailed lifecycle status remains unknown. Upstream IDs, source versions and actual source ACLs are unknown. Actor scope is presentation-only and does not establish production security. Final ranking, factor calibration, dashboard/feed/detail integration, management actions, Supabase, runtime AI, benchmark, budget and live connectors remain gated. D66 synthetic-only confidentiality applies. Previous design limitations and publication/browser QA gates remain open. Step 5A.4 needs separate owner authorization.

## Formal owner acceptance — 17 December 2026

Kunal Mahurkar formally accepted WorkRadar Step 5A.3, including DC-01–DC-13, the canonical synthetic dataset, seven source adapters and the verification results recorded above. Acceptance is subject to the documented limitations and outstanding approval gates. The original engineering PASS finding and test evidence remain unchanged. Step 5A.4 remains unauthorized and requires separate explicit owner approval.
