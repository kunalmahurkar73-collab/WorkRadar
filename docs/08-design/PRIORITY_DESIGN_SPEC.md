# Priority representation and calibration proposal
Source: docs/04-ai/PRIORITIZATION_MODEL.md, D14/D27/D59/D60. Preserve proposed weights: impact 25, deadline 25, blocker 20, lifecycle risk 15, escalation 10, age 5. Each factor 0–100. Score = sum(weight × factor / 100). Complete score rounded half up. Critical >=80, high >=60, medium >=40, low otherwise. These thresholds are proposed, not validated. Use textual severity and score, not color alone. Explain each factor and evidence timestamp in detail; AI cannot change score.

Unknown factor: lower bound from known contributions, upper bound adds unknown weights. Show range and coverage (known weight out of 100, proposed display convention); rank by lower bound, flag incomplete critical evidence for review. Do not assign definitive severity to a range crossing thresholds; label provisional. Verified active highest-severity delivery incident overrides critical; authorized override reason/expiry visible if present, cannot downgrade verified critical. Customer precedence applies only to established conflict; R2 conflict detection not added to R1. Sort override, descending score/lower bound, earliest known due, stable ID. Closed excluded. Personal snooze never hides critical team risk.

| Synthetic case | Factors impact/deadline/blocker/risk/escalation/age | Expected display |
|---|---|---|
| DEMO-101 | 100/100/100/75/50/50 | 89 Critical (88.75 rounded) |
| DEMO-102 | 75/75/50/50/0/50 | 58 Medium (57.5 rounded) |
| DEMO-103 | 50/unknown/50/25/0/25 | 27.5–52.5 provisional; 75% coverage |
| DEMO-104 | 25/25/0/0/0/0 | 13 Low; critical only if verified override |

Calibration plan: product/QA independently review representative synthetic scenarios, threshold boundaries 39/40,59/60,79/80, tie ordering, missing timezone, overdue, missing factors, critical override, snooze expiry. Compare expected ordering with rule output; record disagreements and approve factor bands before affected detailed rank designs/build. No calibration run or approval claimed. For initial visual exploration use illustrative values explicitly labeled; do not lock severity logic. Open AUD-029/030/033 remain tracked.
