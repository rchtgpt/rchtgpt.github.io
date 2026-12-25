create or replace function walker.sync_steps(p_day date, p_page uuid, p_steps integer)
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

    -- A fast round trip can earn 200 steps before the first sync.
    -- Limit sustained submissions to one page per second per page ID.
    accepted := greatest(previous, least(p_steps, previous+200,
      200+floor(100*extract(epoch from now()-started))::integer));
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
