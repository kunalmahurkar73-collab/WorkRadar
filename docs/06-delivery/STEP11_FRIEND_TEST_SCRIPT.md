# Step 11 — Friend test script (synthetic data only)

Goal: prove the deployed WorkRadar works for a real person on a real phone, in an independent session. Do not claim pilot readiness (per the Step 11 acceptance gate).

**Link:** https://work-radar-one.vercel.app/  ·  **Time:** about 10 minutes  ·  **Needs:** a phone (any browser) and, if possible, a second device.

## Ground rules for the tester
- Everything in the app is made up. Please do not type real names, company information, links or email addresses anywhere (items, feedback comments, chat).
- There is no login. Your changes belong only to your own browser and expire after 24 hours of inactivity.
- The "AI" is simulated and labelled that way. Please tell us if anything made you think otherwise.

## Tasks (tick each one and note anything confusing)
| # | Task | What good looks like | Done | Notes |
|---|------|----------------------|------|-------|
| 1 | Open the link on your phone. Without help, say what the app is for. | You can explain "it shows what to work on today, who is blocked and why" in your own words. | ☐ | |
| 2 | On the Dashboard, tap the **Blocked teammates** number. | You land in the Priority Feed with only blocked items and a banner saying so. | ☐ | |
| 3 | Tap **Show all items**, then open the top item. | The item page shows owner, deadline, score range and evidence with where each note came from (Slack, Jira…). | ☐ | |
| 4 | Tap **Mark Done**, confirm, then **Undo last action on this item**. | Done appears, the item leaves the feed, Undo restores it. | ☐ | |
| 5 | Tap the person pill at the top and switch to another person. | A menu with avatars, roles and focus areas opens; the page changes to that person's view. | ☐ | |
| 6 | Tap **Add work item**. Add a made-up task (for example "Plan team lunch"), pick an owner and a date. | The item appears in the feed, ranked, and the confirmation message shows. | ☐ | |
| 7 | Open **Ask Radar**. Ask "What should I focus on today?" then "Who is who?" | Answers stream in, cite items, and are clearly marked as simulated AI. Tap 👍 or 👎. | ☐ | |
| 8 | Ask Radar something it cannot know (for example "What is the weather?"). | It says it cannot answer instead of making something up. | ☐ | |
| 9 | Switch to dark theme and rotate the phone. | Nothing is cut off or overlapping. | ☐ | |
| 10 | Tap **Give feedback** at the bottom of the page and send a rating and a short comment. | A thank-you message appears. | ☐ | |
| 11 | **Isolation check (two devices or two browsers):** on device A mark an item Done; on device B open the same site. | Device B does not see device A's change. | ☐ | |
| 12 | Tap **Reset Demo**. | Your added items and actions disappear. | ☐ | |

## Questions to ask afterwards
1. What was the first thing you noticed? What did you expect to happen that did not?
2. Was anything hard to read, find or tap on your phone?
3. Did you ever think the AI was a real AI? Why or why not?
4. Would you want this in your own work? What is missing?

## Tester details to record (no names needed)
Device and browser: ______  Operating system version: ______  Date: ______  Tester initials (optional): ______
