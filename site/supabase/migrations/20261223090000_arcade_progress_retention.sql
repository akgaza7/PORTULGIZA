-- Apply to an isolated preview database first. No production data migration is authorized by this commit.
create table if not exists public.arcade_rounds (
  user_id uuid not null references auth.users(id) on delete cascade,
  round_id uuid not null,
  level text not null check (level in ('start','smooth','sturdy')),
  played_at timestamptz not null,
  round jsonb not null,
  primary key (user_id, round_id)
);
create index if not exists arcade_rounds_user_level_played on public.arcade_rounds(user_id, level, played_at, round_id);
alter table public.arcade_rounds enable row level security;
revoke all on public.arcade_rounds from anon, authenticated;
grant select on public.arcade_rounds to authenticated;
grant all on public.arcade_rounds to service_role;
drop policy if exists read_own_arcade_rounds on public.arcade_rounds;
create policy read_own_arcade_rounds on public.arcade_rounds for select to authenticated using ((select auth.uid()) = user_id);

create table if not exists public.progress_retention (
  user_id uuid primary key references auth.users(id) on delete cascade,
  inactive_since timestamptz not null,
  delete_after timestamptz not null,
  notice_sent_at timestamptz,
  final_notice_sent_at timestamptz,
  purged_at timestamptz,
  last_purged_at timestamptz
);
alter table public.progress_retention enable row level security;
revoke all on public.progress_retention from anon, authenticated;
grant all on public.progress_retention to service_role;

-- Serialize writes/purges with Stripe subscriber updates. Only server service-role may call these RPCs.
create or replace function public.save_portulgiza_arcade_round(
  p_user_id uuid, p_level text, p_round_id uuid, p_played_at timestamptz, p_round jsonb
) returns boolean language plpgsql security invoker set search_path = public, pg_temp as $$
declare s public.subscribers%rowtype; erased timestamptz;
begin
  select * into s from public.subscribers where user_id = p_user_id for update;
  if not found or not (s.subscription_status = 'active' or
      (s.subscription_status = 'trialing' and s.trial_activated_at is not null and s.trial_ends_at > now())) then
    return false;
  end if;
  select last_purged_at into erased from public.progress_retention where user_id = p_user_id;
  if erased is not null and p_played_at <= erased then return false; end if;
  insert into public.arcade_rounds(user_id, round_id, level, played_at, round)
    values (p_user_id, p_round_id, p_level, p_played_at, p_round)
    on conflict (user_id, round_id) do nothing;
  return true;
end $$;
revoke all on function public.save_portulgiza_arcade_round(uuid,text,uuid,timestamptz,jsonb) from public, anon, authenticated;
grant execute on function public.save_portulgiza_arcade_round(uuid,text,uuid,timestamptz,jsonb) to service_role;

create or replace function public.save_portulgiza_lesson_progress(
  p_user_id uuid, p_progress jsonb, p_mastery_score integer, p_purged_at timestamptz
) returns boolean language plpgsql security invoker set search_path = public, pg_temp as $$
declare s public.subscribers%rowtype; erased timestamptz;
begin
  select * into s from public.subscribers where user_id = p_user_id for update;
  if not found or not (s.subscription_status = 'active' or
      (s.subscription_status = 'trialing' and s.trial_activated_at is not null and s.trial_ends_at > now())) then return false; end if;
  select last_purged_at into erased from public.progress_retention where user_id = p_user_id;
  if erased is distinct from p_purged_at then return false; end if;
  insert into public.learning_progress(user_id, progress, mastery_score, updated_at)
    values(p_user_id, p_progress, p_mastery_score, now())
    on conflict (user_id) do update set progress=excluded.progress, mastery_score=excluded.mastery_score, updated_at=excluded.updated_at;
  return true;
end $$;
revoke all on function public.save_portulgiza_lesson_progress(uuid,jsonb,integer,timestamptz) from public, anon, authenticated;
grant execute on function public.save_portulgiza_lesson_progress(uuid,jsonb,integer,timestamptz) to service_role;

create or replace function public.purge_portulgiza_progress(p_user_id uuid, p_inactive_since timestamptz)
returns boolean language plpgsql security invoker set search_path = public, pg_temp as $$
declare s public.subscribers%rowtype; r public.progress_retention%rowtype; current_anchor timestamptz;
begin
  select * into s from public.subscribers where user_id = p_user_id for update;
  if not found or s.subscription_status not in ('expired','canceled') then return false; end if;
  current_anchor := case when s.current_period_ends_at is not null then s.current_period_ends_at
    when s.subscription_status = 'expired' and s.stripe_subscription_id is null then s.trial_ends_at else null end;
  if current_anchor is null or current_anchor is distinct from p_inactive_since or current_anchor > now() - interval '90 days' then return false; end if;
  select * into r from public.progress_retention where user_id = p_user_id for update;
  if not found or r.inactive_since is distinct from current_anchor or r.purged_at is not null
    or r.delete_after > now() or r.notice_sent_at is null or r.final_notice_sent_at is null
    or r.notice_sent_at > now() - interval '7 days' or r.final_notice_sent_at > now() - interval '1 day'
    then return false; end if;
  delete from public.arcade_rounds where user_id = p_user_id;
  delete from public.learning_progress where user_id = p_user_id;
  update public.progress_retention set purged_at = now(), last_purged_at = now() where user_id = p_user_id;
  return true;
end $$;
revoke all on function public.purge_portulgiza_progress(uuid,timestamptz) from public, anon, authenticated;
grant execute on function public.purge_portulgiza_progress(uuid,timestamptz) to service_role;
