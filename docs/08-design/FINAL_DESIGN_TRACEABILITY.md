# R1 design traceability
Forward and reverse screen mapping for all 19 R1 FRs; design-only evidence, not full project reverse traceability. Existing IDs preserved.

| FR | Screen references | Planned verification |
|---|---|---|
| FR-006 | SCR-01, SCR-05, SCR-14 | Today view shows top work, changes, attention and blockers for selected local date. |
| FR-008 | SCR-01, SCR-07, SCR-12, SCR-13 | Generate real model output from authorized synthetic records; fallback explicitly labeled. |
| FR-010 | SCR-01, SCR-07, SCR-13 | Each factual claim links to a supporting authorized record version. |
| FR-012 | SCR-01, SCR-02 | Known factors reproduce score and missing factors display uncertainty. |
| FR-013 | SCR-01, SCR-02, SCR-05, SCR-11 | Sort by override, score, due date and ID; closed excluded. |
| FR-018 | SCR-03 | Seven synthetic sources normalize to same schema with source IDs. |
| FR-019 | SCR-03, SCR-08, SCR-09, SCR-10, SCR-11 | Detail shows owner, status, evidence, blocker and available actions. |
| FR-020 | SCR-03, SCR-09 | Eligible assignee updated once; unauthorized actor denied. |
| FR-021 | SCR-03, SCR-10 | Item done persists; parent remains open unless separately closed. |
| FR-022 | SCR-02, SCR-03, SCR-11 | Snooze until chosen time; critical item remains visible. |
| FR-024 | SCR-01, SCR-02, SCR-03, SCR-05, SCR-08 | Unresolved dependency lists affected item and owner; unknown owner shown unknown. |
| FR-026 | SCR-04, SCR-05 | Exact ID ranks first; case-insensitive title match; unauthorized result absent. |
| FR-027 | SCR-02, SCR-04 | Combined team/source/status filters intersect and reset clears them. |
| FR-028 | SCR-01, SCR-03 | Today timeline uses event occurrence time and selected timezone. |
| FR-031 | Nonvisual adapter contract | Replace fixture adapter without changing priority module. |
| FR-032 | Nonvisual adapter contract | Seven fixture adapters return deterministic normalized records. |
| FR-033 | SCR-01, SCR-02, SCR-03, SCR-04, SCR-07, SCR-08 | Source badge shows origin, timestamp and authorized link or synthetic ID. |
| FR-034 | SCR-01, SCR-02, SCR-03, SCR-04, SCR-05, SCR-06, SCR-07, SCR-09, SCR-10, SCR-11, SCR-12, SCR-13 | Empty, loading, failure and retry states distinct; no fabricated data. |
| FR-035 | SCR-01, SCR-02, SCR-03, SCR-04, SCR-05, SCR-06, SCR-12, SCR-14 | At 360 and 1440 px core actions accessible without horizontal page scroll. |

AIR-001/003/004/005/006/008/013/014 → SCR-01/07/08/13 and detail evidence; AIR-009/010/011/012/015/016/017/018/020/021 → nonvisual engineering gates with visible safe failure where relevant. D60 → SCR-02/11; D61 → SCR-03/10; D64/D66 → all. NFR accessibility/responsive/security apply across screens. FR-031/032 adapter verification is engineering, not a screen requirement. Assignment mapping: top work SCR-01/02; changes SCR-01/03; attention SCR-01/02; blockers SCR-01/08; search SCR-04; actions SCR-09–11; empty/error SCR-05/06. Full reverse FR/NFR/AIR/test mapping remains open.

## Final reference reconciliation
All 14 physical references present; add SCR-14 to FR-006/008/012/013/019/020/021/022/024/026/028/033/034/035 as responsive contexts. SCR-07/08 recommendations map AIR-006, not R2 FR-011 expansion. SCR-02 stage filter is display-only, not R2 lifecycle mutation. All screens: D56/D64/D66, NFR-008/009/010/011/019/023. AI screens SCR-01/07/12/13: NFR-004/015/020/021/022; nonvisual AI gates remain open. D59 critical override, D60 snooze, D61 local Done, D62/63 benchmark/eval gates. NFR-001/002/003 performance test separately. Remaining NFRs and R2–R4 decisions retain original release scope; full project reverse traceability remains open. No tests executed.
