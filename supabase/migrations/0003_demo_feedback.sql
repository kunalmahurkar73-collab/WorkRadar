-- WorkRadar Step 11 tester feedback (D81). Synthetic demo only (D66); no login; no personal data collected.
-- Insert-only through one RPC for the public (anon) key. The table cannot be read or changed with the public key;
-- the owner reads it in the Supabase dashboard (Table Editor -> demo_feedback).

create table if not exists public.demo_feedback (
  id bigint generated always as identity primary key,
  namespace_id uuid not null,           -- random per-browser ID; no foreign key so feedback survives Reset Demo / expiry
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('answer_helpful','answer_unhelpful','general')),
  area text not null check (area in ('dashboard','priority_feed','item_details','search','ask_radar','add_item','people_menu','other')),
  rating smallint check (rating between 1 and 5),
  comment text check (comment is null or (char_length(comment) <= 300
    and comment ~ '^[A-Za-z0-9 .,''&:/#()_?!"%+-]*$'
    and comment !~* '(https?:|www\.|[a-z0-9-]+\.(com|net|org|io|co|dev|app)\b)')),
  actor text check (actor is null or actor in ('Jordan Taylor','Maya Patel','Kenji Sato','Marcus Chen','Sara Al-Mansoor','Elena Rostova','Devon Brooks')),
  device text check (device in ('mobile','desktop'))
);
alter table public.demo_feedback enable row level security;
revoke all on public.demo_feedback from anon, authenticated;

create or replace function public.demo_feedback_submit(p_namespace uuid, p_kind text, p_area text, p_rating integer, p_comment text, p_actor text, p_device text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  -- simple abuse limit: 40 submissions per browser per day
  if (select count(*) from public.demo_feedback where namespace_id = p_namespace and created_at > now() - interval '1 day') >= 40 then
    return false;
  end if;
  insert into public.demo_feedback (namespace_id, kind, area, rating, comment, actor, device)
  values (p_namespace, p_kind, p_area, p_rating, nullif(trim(p_comment), ''), p_actor, p_device);
  return true;
end $$;

revoke all on function public.demo_feedback_submit(uuid, text, text, integer, text, text, text) from public;
grant execute on function public.demo_feedback_submit(uuid, text, text, integer, text, text, text) to anon, authenticated;
