-- Preview QA only until the owner approves release. No raw IPs or browser IDs are stored.
begin;
create schema if not exists private;
create table if not exists private.trial_monitor_secret (
  singleton boolean primary key default true check (singleton),
  secret text not null
);
insert into private.trial_monitor_secret(secret) values (encode(extensions.gen_random_bytes(32),'hex')) on conflict do nothing;
create table if not exists private.trial_claims (
  email_key text primary key,
  user_id uuid not null,
  claimed_at timestamptz not null
);
create table if not exists private.trial_events (
  id uuid primary key default gen_random_uuid(),
  occurred_at timestamptz not null default now(),
  email_key text not null,
  email_hint text not null,
  browser_key text,
  ip_key text,
  user_id uuid,
  outcome text not null check (outcome in ('requested','throttled','activated','duplicate')),
  flags text[] not null default '{}',
  reviewed_at timestamptz
);
create index if not exists trial_events_email_time on private.trial_events(email_key, occurred_at desc);
create index if not exists trial_events_browser_time on private.trial_events(browser_key, occurred_at desc) where browser_key is not null;
create index if not exists trial_events_ip_time on private.trial_events(ip_key, occurred_at desc) where ip_key is not null;
create index if not exists trial_events_time on private.trial_events(occurred_at desc);
alter table private.trial_monitor_secret enable row level security;
alter table private.trial_claims enable row level security;
alter table private.trial_events enable row level security;
revoke all on private.trial_monitor_secret, private.trial_claims, private.trial_events from public, anon, authenticated;
grant usage on schema private to service_role;
grant select on private.trial_monitor_secret, private.trial_claims to service_role;
grant select,insert,update,delete on private.trial_events to service_role;

create or replace function private.canonical_trial_email(p_email text) returns text
language sql immutable strict set search_path = '' as $$
  select case when split_part(lower(trim(p_email)), '@', 2) in ('gmail.com','googlemail.com')
    then replace(split_part(split_part(lower(trim(p_email)), '@', 1), '+', 1), '.', '') || '@gmail.com'
    else lower(trim(p_email)) end
$$;
create or replace function private.trial_hash(p_kind text, p_value text) returns text
language sql stable strict set search_path = '' as $$
  select encode(extensions.hmac(p_kind || ':' || p_value, secret, 'sha256'), 'hex')
  from private.trial_monitor_secret where singleton
$$;
create or replace function private.trial_email_hint(p_email text) returns text
language sql immutable strict set search_path = '' as $$
  select left(split_part(p_email,'@',1),1) || '***@' || split_part(p_email,'@',2)
$$;
revoke all on function private.canonical_trial_email(text), private.trial_hash(text,text), private.trial_email_hint(text) from public, anon, authenticated;
grant execute on function private.canonical_trial_email(text), private.trial_hash(text,text), private.trial_email_hint(text) to service_role;

-- Backfill only already activated trials. Never change existing learner dates.
insert into private.trial_claims(email_key,user_id,claimed_at)
select distinct on (private.trial_hash('email',private.canonical_trial_email(email)))
  private.trial_hash('email',private.canonical_trial_email(email)), user_id, trial_activated_at
from public.subscribers where trial_activated_at is not null and email <> ''
order by private.trial_hash('email',private.canonical_trial_email(email)), trial_activated_at, user_id
on conflict do nothing;

-- Only trusted server calls can record attempts; network/browser hints never
-- permanently deny a learner. Rolling caps count accepted requests only.
create or replace function public.monitor_trial_attempt(p_email text, p_browser text, p_ip text)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  canonical text := private.canonical_trial_email(p_email);
  ek text := private.trial_hash('email',canonical);
  bk text := private.trial_hash('browser',nullif(p_browser,''));
  ik text := private.trial_hash('ip',nullif(p_ip,''));
  flags text[] := '{}';
  state text := 'requested';
  lock_key bigint;
begin
  if p_email is null or length(p_email)>254 or position('@' in p_email)<2 then
    raise exception 'Invalid email';
  end if;
  -- Lock in deterministic order across concurrent requests.
  for lock_key in select distinct hashtextextended(k,0) from unnest(array[ek,bk,ik]) k where k is not null order by 1 loop
    perform pg_advisory_xact_lock(lock_key);
  end loop;
  delete from private.trial_events where occurred_at < now() - interval '90 days';
  if canonical <> lower(trim(p_email)) then flags := array_append(flags,'gmail_alias'); end if;
  if exists(select 1 from private.trial_claims where email_key=ek) then flags := array_append(flags,'existing_trial'); end if;
  if split_part(canonical,'@',2) = any(array['mailinator.com','guerrillamail.com','guerrillamail.net','10minutemail.com','tempmail.com','yopmail.com','throwawaymail.com','trashmail.com','maildrop.cc','dispostable.com']) then
    flags := array_append(flags,'disposable_email');
  end if;
  if exists(select 1 from private.trial_events where browser_key=bk and email_key<>ek and occurred_at>now()-interval '90 days') then
    flags := array_append(flags,'same_browser');
  end if;
  if (select count(distinct email_key) from private.trial_events where ip_key=ik and email_key<>ek and occurred_at>now()-interval '24 hours') >= 2 then
    flags := array_append(flags,'shared_ip');
  end if;
  if (select count(*) from private.trial_events where email_key=ek and outcome='requested' and occurred_at>now()-interval '15 minutes') >= 3 then
    flags := array_append(flags,'email_rate_limit'); state := 'throttled';
  end if;
  if (select count(*) from private.trial_events where ip_key=ik and outcome='requested' and occurred_at>now()-interval '15 minutes') >= 15 then
    flags := array_append(flags,'network_rate_limit'); state := 'throttled';
  end if;
  insert into private.trial_events(email_key,email_hint,browser_key,ip_key,outcome,flags)
    values(ek,private.trial_email_hint(lower(trim(p_email))),bk,ik,state,flags);
  return jsonb_build_object('allowed',state='requested');
end $$;
revoke all on function public.monitor_trial_attempt(text,text,text) from public, anon, authenticated;
grant execute on function public.monitor_trial_attempt(text,text,text) to service_role;

-- A database constraint-backed claim is acquired only after actual verification.
-- This private trigger protects activation even from older application versions.
create or replace function private.enforce_trial_claim() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  verified_email text;
  ek text;
  owner_id uuid;
begin
  if old.trial_activated_at is not null then
    new.trial_activated_at := old.trial_activated_at;
    new.trial_started_at := old.trial_started_at;
    new.trial_ends_at := old.trial_ends_at;
    return new;
  end if;
  if new.trial_activated_at is null then return new; end if;
  select email into verified_email from auth.users where id=new.user_id and email_confirmed_at is not null;
  if verified_email is null then raise exception 'Verified email required'; end if;
  ek := private.trial_hash('email',private.canonical_trial_email(verified_email));
  insert into private.trial_claims(email_key,user_id,claimed_at) values(ek,new.user_id,now())
    on conflict (email_key) do nothing;
  select user_id into owner_id from private.trial_claims where email_key=ek;
  if owner_id <> new.user_id then
    new.trial_activated_at := null;
    new.trial_started_at := null;
    new.trial_ends_at := null;
    new.subscription_status := 'expired';
    insert into private.trial_events(email_key,email_hint,user_id,outcome,flags)
      values(ek,private.trial_email_hint(verified_email),new.user_id,'duplicate',array['duplicate_verified_email']);
  else
    new.trial_activated_at := now();
    new.trial_started_at := now();
    new.trial_ends_at := now() + interval '336 hours';
    insert into private.trial_events(email_key,email_hint,user_id,outcome)
      values(ek,private.trial_email_hint(verified_email),new.user_id,'activated');
  end if;
  return new;
end $$;
revoke all on function private.enforce_trial_claim() from public, anon, authenticated;
drop trigger if exists portulgiza_trial_claim on public.subscribers;
create trigger portulgiza_trial_claim before update of trial_activated_at,trial_started_at,trial_ends_at on public.subscribers
for each row execute function private.enforce_trial_claim();

create or replace function public.trial_monitor_dashboard() returns jsonb
language sql security invoker stable set search_path = '' as $$
  with recent as (select * from private.trial_events where occurred_at >= now()-interval '90 days')
  select jsonb_build_object(
    'requests',(select count(*) from recent where outcome in ('requested','throttled')),
    'activated',(select count(*) from recent where outcome='activated'),
    'flagged',(select count(*) from recent where cardinality(flags)>0 and reviewed_at is null),
    'throttled',(select count(*) from recent where outcome='throttled'),
    'duplicates',(select count(*) from recent where outcome='duplicate'),
    'events',coalesce((select jsonb_agg(to_jsonb(q)) from
      (select id,occurred_at,email_hint,outcome,flags,reviewed_at from recent order by (reviewed_at is null and cardinality(flags)>0) desc,occurred_at desc limit 150) q),'[]'::jsonb)
  )
$$;
create or replace function public.review_trial_event(p_id uuid) returns void
language sql security invoker set search_path = '' as $$
  update private.trial_events set reviewed_at=now() where id=p_id and reviewed_at is null and cardinality(flags)>0
$$;
revoke all on function public.trial_monitor_dashboard(), public.review_trial_event(uuid) from public, anon, authenticated;
grant execute on function public.trial_monitor_dashboard(), public.review_trial_event(uuid) to service_role;
commit;
