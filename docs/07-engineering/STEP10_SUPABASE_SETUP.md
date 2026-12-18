# Step 10 — Supabase setup (D78)

Free-tier project, expected cost zero. Synthetic demo data only (D66). The app keeps browser IndexedDB as the default when the two variables below are absent, so nothing breaks until you set them.

## 1. Create the project (owner, in the Supabase dashboard)
1. supabase.com → New project in your own organization. Free plan. Pick a region near you and a strong database password (do not share it).
2. Wait until the project is ready.

## 2. Create the tables and functions
1. Open SQL Editor → New query.
2. Paste the whole of `supabase/migrations/0001_demo_persistence.sql` and Run. It should finish with "Success. No rows returned".
3. Table Editor should show four tables, each with the "RLS enabled" badge and no policies. That is intended: the public key reaches the data only through the demo_read, demo_cas and demo_reset functions.

## 3. Copy two values (Project Settings → API)
- Project URL (looks like https://xxxx.supabase.co)
- anon / public key (newer projects call it the "publishable" key, starting with sb_publishable_)
Do NOT copy or share the service_role (secret) key.

## 4. Connect the app
- Local: copy `.env.example` to `.env.local` and fill the two values (the file is git-ignored).
- Vercel: Project → Settings → Environment Variables → add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY for Production, then Redeploy.

## 5. Test
1. Open the live link, open an item, Mark Done; reload — it should persist.
2. In Supabase Table Editor, `action_history` should show the new row and `work_item_overlays` the Done item.
3. Open the same link in a private window or another browser: it is a different namespace and must not show the first one's Done item (one browser per namespace).
4. Reset Demo should clear the rows for that namespace.

## Notes
- A namespace code is a random UUID kept in the browser; it limits guessing but is not real privacy.
- Free projects pause after about a week of inactivity; wake from the dashboard if the app falls back or errors.
- Idle namespaces reset after 24 hours when next read; `demo_purge_expired()` removes namespaces idle for 7 days (run from the SQL editor if wanted).
