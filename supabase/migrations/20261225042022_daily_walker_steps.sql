-- Only the aggregate is public. A random, in-memory page ID lets retries
-- and a final pagehide request overlap without counting the same steps twice.
create schema walker;
revoke all on schema walker from public, anon, authenticated;
grant usage on schema walker to anon;

create table walker.days (
  day date primary key,
  total bigint not null default 0 check (total >= 0)
);
create table walker.pages (
  day date not null,
  page_id uuid not null,
  started_at timestamptz not null default now(),
  steps integer not null default 0,
  primary key(day, page_id)
);
alter table walker.days enable row level security;
alter table walker.pages enable row level security;
revoke all on walker.days, walker.pages from public, anon, authenticated;

create function walker.sync_steps(p_day date, p_page uuid, p_steps integer)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'America/New_York')::date;
  previous integer;
  started timestamptz;
  accepted integer := 0;
  result bigint;
begin
  -- Only anonymous portfolio visits use this endpoint. No user records.
  if auth.uid() is not null then raise insufficient_privilege; end if;
  if p_steps is null or p_steps not between 0 and 300000 then
    raise sqlstate 'PT400' using message = 'Invalid step count';
  end if;

  if p_day = today and p_page is not null and p_steps > 0 then
    insert into walker.days(day) values (today) on conflict do nothing;
    if found then
      delete from walker.pages where day < today;
    end if;
    insert into walker.pages(day,page_id) values (today,p_page) on conflict do nothing;
    select steps,started_at into previous,started
      from walker.pages where day=today and page_id=p_page for update;

    -- The animation can finish just over three steps per second. Allow
    -- for network delays, but never let a client set the shared total.
    accepted := greatest(previous, least(p_steps, previous+12,
      12+floor(4*extract(epoch from now()-started))::integer));
    if accepted > previous then
      update walker.pages set steps=accepted where day=today and page_id=p_page;
      update walker.days set total=total+(accepted-previous) where day=today returning total into result;
    end if;
  end if;

  if result is null then
    select total into result from walker.days where day=today;
  end if;
  return jsonb_build_object('day',today,'total',coalesce(result,0),'accepted',accepted);
end;
$$;

create function public.daily_walker_steps(p_day date default null, p_page uuid default null, p_steps integer default 0)
returns jsonb language sql security invoker set search_path = '' as $$
  select walker.sync_steps(p_day,p_page,p_steps)
$$;
revoke all on function walker.sync_steps(date,uuid,integer), public.daily_walker_steps(date,uuid,integer)
  from public, anon, authenticated;
grant execute on function walker.sync_steps(date,uuid,integer), public.daily_walker_steps(date,uuid,integer)
  to anon;
