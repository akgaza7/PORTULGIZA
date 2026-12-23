-- Align the original lifecycle migrations and preview baseline. Apply only after review in the intended environment.
alter table public.subscribers
  add column if not exists mobile_number text,
  add column if not exists reminder_timezone text not null default 'Europe/London',
  add column if not exists last_reminder_sent_at timestamptz;
update public.subscribers set reminder_channel = 'email' where reminder_channel is null;
alter table public.subscribers
  alter column reminder_channel set default 'email',
  alter column reminder_channel set not null,
  alter column trial_started_at drop default,
  alter column trial_started_at drop not null,
  alter column trial_ends_at drop default,
  alter column trial_ends_at drop not null;

revoke insert, update, delete on public.learning_progress from anon, authenticated;
grant select on public.learning_progress to authenticated;
grant all on public.learning_progress, public.subscribers to service_role;

create schema if not exists private;
revoke all on schema private from anon, authenticated;
create or replace function private.create_portulgiza_subscriber()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.subscribers(user_id,email,full_name,mobile_number,reminder_channel,daily_reminder_opt_in,reminder_consent_at)
    values(new.id,coalesce(new.email,''),nullif(new.raw_user_meta_data->>'full_name',''),
      nullif(new.raw_user_meta_data->>'mobile_number',''),'email',
      coalesce(new.raw_user_meta_data->>'daily_reminder_opt_in','false') = 'true',
      case when coalesce(new.raw_user_meta_data->>'daily_reminder_opt_in','false') = 'true'
        then nullif(new.raw_user_meta_data->>'reminder_consent_at','')::timestamptz else null end)
    on conflict(user_id) do nothing;
  insert into public.learning_progress(user_id) values(new.id) on conflict(user_id) do nothing;
  return new;
end $$;
revoke all on function private.create_portulgiza_subscriber() from public, anon, authenticated;
drop trigger if exists on_portulgiza_user_created on auth.users;
create trigger on_portulgiza_user_created after insert on auth.users
  for each row execute function private.create_portulgiza_subscriber();
-- Remove public execution permission from the old trigger function if present.
do $$ begin
  if to_regprocedure('public.create_portulgiza_subscriber()') is not null then
    execute 'revoke all on function public.create_portulgiza_subscriber() from public, anon, authenticated';
  end if;
end $$;
