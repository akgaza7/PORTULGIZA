-- Apply only to the matching project environment before releasing the analytics code.
-- No user-level data, identifiers, IPs or answers are stored.
create table if not exists public.pg_usage_daily (
  day date not null default ((now() at time zone 'UTC')::date),
  kind text not null check (kind in ('visit','game','preview','study')),
  level text not null check (level in ('none','start','smooth','sturdy')),
  item text not null check (length(item) between 1 and 40),
  total bigint not null default 1 check (total > 0),
  primary key (day,kind,level,item)
);
alter table public.pg_usage_daily enable row level security;
revoke all on public.pg_usage_daily from public, anon, authenticated;
grant select, insert, update on public.pg_usage_daily to service_role;

create or replace function public.pg_record_usage(p_kind text,p_level text,p_item text)
returns void language sql security invoker set search_path = '' as $$
  insert into public.pg_usage_daily(day,kind,level,item,total)
  values ((now() at time zone 'UTC')::date,p_kind,p_level,p_item,1)
  on conflict (day,kind,level,item)
  do update set total = public.pg_usage_daily.total + 1;
$$;
revoke all on function public.pg_record_usage(text,text,text) from public, anon, authenticated;
grant execute on function public.pg_record_usage(text,text,text) to service_role;

create or replace function public.pg_usage_summary()
returns table(kind text,level text,item text,total bigint)
language sql stable security invoker set search_path = '' as $$
  select u.kind,u.level,u.item,sum(u.total)::bigint
  from public.pg_usage_daily u
  where u.day >= ((now() at time zone 'UTC')::date - 29)
  group by u.kind,u.level,u.item
  order by sum(u.total) desc;
$$;
revoke all on function public.pg_usage_summary() from public, anon, authenticated;
grant execute on function public.pg_usage_summary() to service_role;
