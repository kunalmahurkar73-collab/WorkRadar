# Step 11 — Live test report (DRAFT: automated section and friend feedback recorded; task tick-list and sign-off pending)

Site tested: https://work-radar-one.vercel.app/ · Data: synthetic only · Date of automated run: 19 December 2026
Scope: R1 synthetic demo plus approved R2 persistence (D78, D79) and tester feedback (D81). Not a claim of pilot readiness.

## 1. Automated live release checks (`playwright.live.config.ts`, `tests/live/live-release.spec.ts`)
| ID | Check | Desktop Chrome | Android Chrome (Pixel 7 profile) | iPhone Safari (iPhone 13 profile) |
|----|-------|----------------|-----------------------------------|-----------------------------------|
| LT-01 | Routes load (200), no console errors, no network calls except the site and Supabase | Pass | Pass | Pass |
| LT-02 | No horizontal overflow; floating buttons visible | Pass | Pass | Pass |
| LT-03 | Isolation: a second independent session does not see the first session's Done | Pass | Pass | Pass |
| LT-04 | Assign, snooze, done, undo persist across reload; Reset restores | Pass | Pass | Pass |
| LT-05 | AI labelled simulated; grounded answers; contributor cannot learn another person's item | Pass | Pass | Pass |
| LT-06 | Fallback: database blocked, page still renders and shows "Saving is unavailable" | Pass | Pass | Pass |
| LT-07 | Accessibility (axe WCAG 2.1 A/AA) on all four routes | Pass | **Flaky: 1 intermittent failure, then pass on retry** | Pass |
| LT-08 | Add made-up item: stored in Supabase, survives reload, isolated, removed by Reset | Pass | Pass | Pass |
| LT-09 | Tester feedback accepted and stored | Pass | Pass | Pass |
| LT-10 | Dashboard numbers open matching items | Pass | Pass | Pass |

Result: desktop 10/10, iPhone 10/10, Android 9/10 plus one flaky retry-pass (see defect D-1).

## 2. Defects found during Step 11 (actual)
| ID | Finding | Severity | Status |
|----|---------|----------|--------|
| D-1 | Android/touch profile: "View items →" hint on the Immediate Attention card had contrast 4.38:1 (needs 4.5:1) while fading in. Intermittent because it depended on transition timing. | Serious (WCAG 1.4.3) | Fixed in commit 2ada49e. Verified on the live site: LT-07 passed 3 of 3 runs on each of the three profiles (9 of 9) after deployment; the Android failure had previously reproduced in roughly 1 of 4 runs |
| D-2 | With the database unreachable the app showed no sign that changes would not be saved. | Moderate | Fixed (storage banner), verified by LT-06 |
| D-3 | Radar ripple animation briefly pushed the page wider than the screen at 768 px (intermittent local test failure). | Minor | Fixed |

## 3. Not yet evidenced (must be completed before sign-off)
- [~] Friend session on a real phone: feedback rows recorded (section 4); tick-list and device/browser details still missing; re-test of fixed screens needed.
- [x] Re-run of LT-07 on live after the D-1 fix is deployed (all three profiles): 9/9 passes.
- [x] Review of rows in the Supabase `demo_feedback` table (owner supplied screenshots).
- [ ] Manual screen-reader pass and contrast check of text over the animated background (automated axe cannot judge this).
- [ ] Sign-off per RELEASE_CRITERIA.md (product owner; engineering; QA; security/privacy as applicable).

## 4. Friend session results (actual feedback rows from the `demo_feedback` table, 19 Dec 2026, 05:34–05:42 UTC)
Rows containing "Automated live release check" are the automated test's own and are excluded. Device, browser and the 12-task tick-list were **not supplied** and are therefore not reported.

| Area | Rating (1–5) | Actor | Comment (verbatim) |
|------|--------------|-------|--------------------|
| Dashboard | 2 | Jordan Taylor | "When I open it should show right i have to go down to see who was blocked and all" |
| Dashboard | 2 | Jordan Taylor | "It's showing but when I scroll down it should have shown blocked when it up only" |
| Item details | 2 | Jordan Taylor | "Again need scrolling" |
| Item details | 2 | Jordan Taylor | "Can improve should include their icon of slack and all to make it easy to see" |
| Search | 2 | Jordan Taylor | "Should be showing good" |
| People menu | 3 | Marcus Chen | "This is good" |

Summary: 5 of 6 friend ratings were 2/5 and the people menu 3/5. Themes: (a) key information (who is blocked) required scrolling; (b) item details required scrolling; (c) evidence sources were hard to scan without icons; (d) the search page felt empty before typing.

### Defects raised from the friend session
| ID | Finding | Status |
|----|---------|--------|
| D-4 | Who is blocked was only visible after scrolling the dashboard. | Fixed: "Blocked right now" panel directly under the greeting (avatar, role, item, reason; green state when nobody is blocked). Verified at 390x844. |
| D-5 | Item details needed scrolling to see owner, due date, blocker and actions. | Partly fixed: owner (with role), due date and blocker now sit in the item card at the top; Local actions moved directly under it; mobile header compacted. On a 390x844 phone the action buttons are still about one screen down. |
| D-6 | Evidence sources had no visual cue. | Fixed: generic code-drawn source icons (Slack, Jira, GitHub, Outlook, Excel, Confluence, PagerDuty, Azure DevOps) on every evidence note, the dashboard source summary and the evidence inspector. These are generic pictograms, not the vendors' official logos. |
| D-7 | Search showed an empty panel until the user typed. | Fixed: suggestion chips and a "browse your work" list. |

**Re-test needed:** the friend should repeat the dashboard, item details and search tasks after the next deployment and re-rate them. Ratings above are from the version before these fixes.

## 5. Known limitations
AI is simulated (D77) and labelled. No authentication: a browser ID is the only boundary (acceptable for a synthetic demo only). Firefox and WebKit desktop were not re-run for the latest UI changes; WebKit has two known open checks from earlier steps.
