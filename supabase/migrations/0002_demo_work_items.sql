-- WorkRadar R2 user-added demo work items (D79). Synthetic/made-up items only (D66); no login.
-- Same model as 0001: the public (anon) key may only call the demo_* functions; the table allows no direct access.
-- Max 20 items per namespace; items vanish on Reset Demo and with the 24-hour inactivity expiry.

create table if not exists public.demo_work_items (
  namespace_id uuid not null references public.demo_namespaces(id) on delete cascade,
  work_item_id text not null check (work_item_id ~ '^DEMO-9(0[1-9]|1[0-9]|20)$'),
  title text not null check (title ~ '^[A-Za-z0-9 .,''&:/#()_-]{3,80}$' and title !~* '(https?:|www\.)'),
  owner text not null check (owner in ('Maya Patel','Kenji Sato','Marcus Chen','Sara Al-Mansoor','Elena Rostova','Devon Brooks','Jordan Taylor')),
  due_date date not null check (due_date between date '2026-12-16' and date '2027-03-31'),
  impact smallint check (impact in (25,50,75,100)),
  blocked boolean not null default false,
  blocker_note text check (blocker_note is null or blocker_note ~ '^[A-Za-z0-9 .,''&:/#()_-]{1,80}$' and blocker_note !~* '(https?:|www\.)'),
  created_at timestamptz not null default now(),
  primary key (namespace_id, work_item_id)
);
alter table public.demo_work_items enable row level security;
revoke all on public.demo_work_items from anon, authenticated;

create or replace function public.demo_item_json(p_namespace uuid)
returns jsonb language sql security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', work_item_id, 'title', title, 'owner', owner, 'dueDate', to_char(due_date, 'YYYY-MM-DD'),
    'impact', impact, 'blocked', blocked, 'blockerNote', blocker_note) order by work_item_id), '[]'::jsonb)
  from public.demo_work_items where namespace_id = p_namespace;
$$;

create or replace function public.demo_item_list(p_namespace uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ns public.demo_namespaces;
begin
  select * into ns from public.demo_namespaces where id = p_namespace;
  if not found or ns.last_activity_at < now() - interval '24 hours' then return '[]'::jsonb; end if;
  return public.demo_item_json(p_namespace);
end $$;

create or replace function public.demo_item_create(p_namespace uuid, p_title text, p_owner text, p_due date, p_impact integer, p_blocked boolean, p_note text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ns public.demo_namespaces; next_no integer; new_id text;
begin
  insert into public.demo_namespaces (id) values (p_namespace) on conflict (id) do nothing;
  select * into ns from public.demo_namespaces where id = p_namespace for update;
  if ns.last_activity_at < now() - interval '24 hours' then
    perform public.demo_read(p_namespace);
  end if;
  select coalesce(max(substr(work_item_id, 6)::integer), 900) + 1 into next_no from public.demo_work_items where namespace_id = p_namespace;
  if next_no > 920 then raise exception 'item limit reached' using errcode = 'P0001'; end if;
  new_id := 'DEMO-' || next_no;
  insert into public.demo_work_items (namespace_id, work_item_id, title, owner, due_date, impact, blocked, blocker_note)
  values (p_namespace, new_id, p_title, p_owner, p_due, p_impact, coalesce(p_blocked, false), case when coalesce(p_blocked, false) then nullif(p_note, '') else null end);
  update public.demo_namespaces set last_activity_at = now() where id = p_namespace;
  return (select e from jsonb_array_elements(public.demo_item_json(p_namespace)) e where e->>'id' = new_id);
end $$;

-- Re-declared with one extra delete so expiry and Reset Demo also remove user-added items.
create or replace function public.demo_read(p_namespace uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ns public.demo_namespaces;
begin
  insert into public.demo_namespaces (id) values (p_namespace) on conflict (id) do nothing;
  select * into ns from public.demo_namespaces where id = p_namespace for update;
  if ns.last_activity_at < now() - interval '24 hours' then
    delete from public.work_item_overlays where namespace_id = p_namespace;
    delete from public.personal_snoozes where namespace_id = p_namespace;
    delete from public.action_history where namespace_id = p_namespace;
    delete from public.demo_work_items where namespace_id = p_namespace;
    update public.demo_namespaces set epoch = epoch + 1, revision = 0, last_operation = null, last_activity_at = now() where id = p_namespace;
  end if;
  return public.demo_state_json(p_namespace);
end $$;

create or replace function public.demo_reset(p_namespace uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  insert into public.demo_namespaces (id) values (p_namespace) on conflict (id) do nothing;
  perform 1 from public.demo_namespaces where id = p_namespace for update;
  delete from public.work_item_overlays where namespace_id = p_namespace;
  delete from public.personal_snoozes where namespace_id = p_namespace;
  delete from public.action_history where namespace_id = p_namespace;
  delete from public.demo_work_items where namespace_id = p_namespace;
  update public.demo_namespaces set epoch = epoch + 1, revision = 0, last_operation = null, last_activity_at = now() where id = p_namespace;
  return public.demo_state_json(p_namespace);
end $$;

revoke all on function public.demo_item_json(uuid) from public, anon, authenticated;
revoke all on function public.demo_item_list(uuid), public.demo_item_create(uuid, text, text, date, integer, boolean, text) from public;
grant execute on function public.demo_item_list(uuid), public.demo_item_create(uuid, text, text, date, integer, boolean, text) to anon, authenticated;
