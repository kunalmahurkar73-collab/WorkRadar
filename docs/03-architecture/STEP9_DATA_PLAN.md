# Step 9 — Data plan (plan only, R2 Supabase persistence)

Status: approved by the owner 18 December 2026 (answers in section 5); Step 10 build authorized in principle, subject to the cost confirmation and project creation described in section 7. Nothing is created: no Supabase project, tables, keys, migrations or code. Supabase and R2 remain deferred (D56, D76). Synthetic records only (D66). This plan extends the approved R1 demo isolation (ADR-001, D67–D70) and does not replace it.

## 1. What is stored today, and what would move online

| Today (R1, in the browser) | Online in R2 (Supabase) | Stays in code |
|---|---|---|
| Per-browser demo namespace (IndexedDB) | `demo_namespaces` row | Canonical work items and evidence (immutable fixtures) |
| Assign / Done overlays | `work_item_overlays` | Scoring, ranking and the fake AI briefing logic |
| Personal Snooze per actor | `personal_snoozes` | Fictional personas and the actor switch |
| Action history and targeted Undo | `action_history` | |

The six canonical work items and their evidence are never written to the database. Only the local overlays move.

## 2. Tables (plain words)

**demo_namespaces** — one row per demo session. Columns: `id` (long random code), `created_at`, `last_activity_at`, `epoch` (increases on Reset Demo or 24-hour expiry), `revision` (increases on every committed action).

**work_item_overlays** — one row per work item changed in a namespace. Columns: `namespace_id`, `work_item_id`, `owner_override` (a fictional persona, or empty), `done` (yes/no), `fixture_revision`, `updated_at`.

**personal_snoozes** — one row per actor and item. Columns: `namespace_id`, `work_item_id`, `actor` (fictional persona), `until` (time).

**action_history** — one row per action, never edited. Columns: `operation_id`, `namespace_id`, `work_item_id`, `actor`, `kind` (assign, done, snooze, undo), `before`, `after`, `revision`, `at`, `undoes` (the earlier operation, if an Undo).

Tables are linked by the namespace code, like the workshop's trip code.

## 3. Who can see and change what

- There is no login. The actor switch is a presentation control, not identity (ADR-001). Anyone holding a namespace code can read and change that one namespace only. The long random code stops guessing; it is not real privacy, and the app must say so plainly.
- Nobody can list or browse all namespaces.
- Action history is append-only: no edits and no deletes by the page. Undo adds a new row.
- Writes use a compare-and-set on `revision` and `epoch`, so a stale tab cannot overwrite a newer action (D69). Reset Demo increases the epoch and invalidates old revisions.
- Namespaces inactive for 24 hours are expired by a scheduled cleanup (D69).
- Row-level security (RLS) enforces all of the above in the database; the server checks again (defence in depth).
- Critical items stay visible to other permitted actors regardless of a personal Snooze (decision 4, 18 December 2026).

## 4. Keys and cost

- The public key goes in the page. It is safe only because RLS decides what it can do.
- The secret (service) key skips every rule. It never goes in a file, the repository, Vercel client variables or a screenshot.
- Cost: the free tier should suffice. Free projects pause after about a week without use and must be woken from the Supabase dashboard. Step 10 requires the cost stated and your yes before anything is created.
- No AI provider keys are involved; runtime AI is not used (D77).

## 5. Questions for the owner

1. Is R2 needed for submission? The assignment accepts mock data and lists no database deliverable. If not, this plan stays as documentation.
2. Should a namespace be shareable across devices by link, or stay one browser per namespace as in R1?
3. Should a friend be able to delete someone else's action? Recommended: no deletes; history is append-only.
4. Keep the 24-hour inactivity expiry, or retain longer?
5. Approve the four tables above, or change them?

## 6. Out of scope

Real users, authentication, tenants, source connectors, commercial transactions and any non-synthetic data (R3–R4). No migrations, schema files or Supabase code until Step 10 is separately authorized.

## 7. Owner answers (18 December 2026) and Step 10 conditions

1. R2 is needed: build Supabase persistence (Step 10).
2. One browser per namespace, as in R1; no cross-device sharing by link.
3. No deletes; action history is append-only.
4. Keep the 24-hour inactivity expiry.
5. The four tables are approved as drafted.

Conditions for Step 10: the owner creates the Supabase project in their own account (free tier, expected cost zero) and provides only the project URL and the public (anon) key; the secret/service key is never shared, stored in a file or put in Vercel client variables. The app keeps the browser-only IndexedDB store as the default when the Supabase variables are absent, so the live demo cannot break. Database access goes through narrow server-side-defined functions; the tables allow no direct access from the public key.
