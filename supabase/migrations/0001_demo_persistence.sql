-- WorkRadar R2 demo persistence (Step 10; D78; docs/03-architecture/STEP9_DATA_PLAN.md)
-- Synthetic demo data only (D66). No login: a namespace is a long random UUID held by one browser.
-- The public (anon) key can ONLY call the three demo_* functions below. Tables allow no direct access.

create table if not exists public.demo_namespaces (
  id uuid primary key,
  created_at timestamptz not null default now(),
  last_activity_at timestamptz not null default now(),
  epoch integer not null default 0,
  revision integer not null default 0,
  last_operation jsonb
);

create table if not exists public.work_item_overlays (
  namespace_id uuid not null references public.demo_namespaces(id) on delete cascade,
  work_item_id text not null check (work_item_id ~ '^DEMO-[0-9]{3}$'),
  owner_override text check (owner_override in ('Jordan Taylor','Maya Patel','Kenji Sato','Marcus Chen','Sara Al-Mansoor','Elena Rostova','Devon Brooks')),
  done boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (namespace_id, work_item_id)
);

create table if not exists public.personal_snoozes (
  namespace_id uuid not null references public.demo_namespaces(id) on delete cascade,
  work_item_id text not null check (work_item_id ~ '^DEMO-[0-9]{3}$'),
  actor text not null check (actor in ('Jordan Taylor','Maya Patel','Kenji Sato','Marcus Chen','Sara Al-Mansoor','Elena Rostova','Devon Brooks')),
  until_at timestamptz not null,
  primary key (namespace_id, work_item_id, actor)
);

create table if not exists public.action_history (
  operation_id text not null,
  namespace_id uuid not null references public.demo_namespaces(id) on delete cascade,
  epoch integer not null,
  revision integer not null,
  work_item_id text not null check (work_item_id ~ '^DEMO-[0-9]{3}$'),
  actor text not null check (actor in ('Jordan Taylor','Maya Patel','Kenji Sato','Marcus Chen','Sara Al-Mansoor','Elena Rostova','Devon Brooks')),
  kind text not null check (kind in ('assign','done','snooze','undo')),
  before_state jsonb not null,
  after_state jsonb not null,
  at timestamptz not null,
  undoes text,
  primary key (namespace_id, epoch, revision)
);

-- Deny everything by default: no policies exist, so row-level security blocks direct table access for anon/authenticated.
alter table public.demo_namespaces enable row level security;
alter table public.work_item_overlays enable row level security;
alter table public.personal_snoozes enable row level security;
alter table public.action_history enable row level security;
revoke all on public.demo_namespaces, public.work_item_overlays, public.personal_snoozes, public.action_history from anon, authenticated;

-- Builds the browser DemoState JSON for one namespace.
create or replace function public.demo_state_json(p_namespace uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare ns public.demo_namespaces; items jsonb; hist jsonb;
begin
  select * into ns from public.demo_namespaces where id = p_namespace;
  select coalesce(jsonb_object_agg(i.work_item_id, i.entry), '{}'::jsonb) into items from (
    select ids.work_item_id,
      (case when o.owner_override is not null then jsonb_build_object('owner', o.owner_override) else '{}'::jsonb end)
      || (case when coalesce(o.done, false) then jsonb_build_object('done', true) else '{}'::jsonb end)
      || (case when exists (select 1 from public.personal_snoozes s where s.namespace_id = p_namespace and s.work_item_id = ids.work_item_id)
           then jsonb_build_object('snoozes', (select jsonb_object_agg(s.actor, to_char(s.until_at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')) from public.personal_snoozes s where s.namespace_id = p_namespace and s.work_item_id = ids.work_item_id))
           else '{}'::jsonb end) as entry
    from (select work_item_id from public.work_item_overlays where namespace_id = p_namespace
          union select work_item_id from public.personal_snoozes where namespace_id = p_namespace) ids
    left join public.work_item_overlays o on o.namespace_id = p_namespace and o.work_item_id = ids.work_item_id
  ) i;
  select coalesce(jsonb_agg(jsonb_build_object('operationId', h.operation_id, 'kind', h.kind, 'itemId', h.work_item_id, 'actor', h.actor,
      'before', h.before_state, 'after', h.after_state, 'revision', h.revision,
      'at', to_char(h.at at time zone 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')) || case when h.undoes is not null then jsonb_build_object('undoes', h.undoes) else '{}'::jsonb end
      order by h.revision), '[]'::jsonb) into hist
    from public.action_history h where h.namespace_id = p_namespace and h.epoch = ns.epoch;
  return jsonb_build_object('revision', ns.revision, 'epoch', ns.epoch,
    'lastActivity', (extract(epoch from ns.last_activity_at) * 1000)::bigint,
    'items', items, 'lastOperation', ns.last_operation, 'history', hist);
end $$;

-- Reads (creating if missing); enforces the 24-hour inactivity expiry (D69).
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
    update public.demo_namespaces set epoch = epoch + 1, revision = 0, last_operation = null, last_activity_at = now() where id = p_namespace;
  end if;
  return public.demo_state_json(p_namespace);
end $$;

-- Compare-and-set commit of one action (revision +1, same epoch). Returns false when stale or expired.
create or replace function public.demo_cas(p_namespace uuid, p_expected_revision integer, p_expected_epoch integer, p_next jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare ns public.demo_namespaces; rec jsonb; item_key text; entry jsonb; snooze_key text;
begin
  select * into ns from public.demo_namespaces where id = p_namespace for update;
  if not found then return false; end if;
  if ns.last_activity_at < now() - interval '24 hours' then return false; end if;
  if ns.revision <> p_expected_revision or ns.epoch <> p_expected_epoch then return false; end if;
  if (p_next->>'revision')::integer <> ns.revision + 1 or (p_next->>'epoch')::integer <> ns.epoch then return false; end if;
  rec := (p_next->'history') -> -1;
  if rec is null or (rec->>'revision')::integer <> ns.revision + 1 then return false; end if;

  insert into public.action_history (operation_id, namespace_id, epoch, revision, work_item_id, actor, kind, before_state, after_state, at, undoes)
  values (rec->>'operationId', p_namespace, ns.epoch, (rec->>'revision')::integer, rec->>'itemId', rec->>'actor', rec->>'kind',
          rec->'before', rec->'after', (rec->>'at')::timestamptz, rec->>'undoes');

  delete from public.work_item_overlays where namespace_id = p_namespace;
  delete from public.personal_snoozes where namespace_id = p_namespace;
  for item_key, entry in select * from jsonb_each(coalesce(p_next->'items', '{}'::jsonb)) loop
    if entry ? 'owner' or coalesce((entry->>'done')::boolean, false) then
      insert into public.work_item_overlays (namespace_id, work_item_id, owner_override, done)
      values (p_namespace, item_key, entry->>'owner', coalesce((entry->>'done')::boolean, false));
    end if;
    if entry ? 'snoozes' then
      for snooze_key in select jsonb_object_keys(entry->'snoozes') loop
        insert into public.personal_snoozes (namespace_id, work_item_id, actor, until_at)
        values (p_namespace, item_key, snooze_key, (entry->'snoozes'->>snooze_key)::timestamptz);
      end loop;
    end if;
  end loop;

  update public.demo_namespaces set revision = ns.revision + 1, last_activity_at = now(), last_operation = p_next->'lastOperation' where id = p_namespace;
  return true;
end $$;

-- Reset Demo: invalidates old revisions by increasing the epoch.
create or replace function public.demo_reset(p_namespace uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
begin
  insert into public.demo_namespaces (id) values (p_namespace) on conflict (id) do nothing;
  perform 1 from public.demo_namespaces where id = p_namespace for update;
  delete from public.work_item_overlays where namespace_id = p_namespace;
  delete from public.personal_snoozes where namespace_id = p_namespace;
  delete from public.action_history where namespace_id = p_namespace;
  update public.demo_namespaces set epoch = epoch + 1, revision = 0, last_operation = null, last_activity_at = now() where id = p_namespace;
  return public.demo_state_json(p_namespace);
end $$;

-- Scheduled cleanup of idle namespaces (run from the dashboard or pg_cron; not exposed to the public key).
create or replace function public.demo_purge_expired() returns integer language sql security definer set search_path = public as $$
  with gone as (delete from public.demo_namespaces where last_activity_at < now() - interval '7 days' returning 1) select count(*)::integer from gone;
$$;

revoke all on function public.demo_state_json(uuid), public.demo_purge_expired() from public, anon, authenticated;
revoke all on function public.demo_read(uuid), public.demo_cas(uuid, integer, integer, jsonb), public.demo_reset(uuid) from public;
grant execute on function public.demo_read(uuid), public.demo_cas(uuid, integer, integer, jsonb), public.demo_reset(uuid) to anon, authenticated;
