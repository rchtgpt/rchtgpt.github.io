begin;
create table public.shelf_picks (
  id bigint generated always as identity primary key,
  work_id text unique not null,
  receipt_hash bytea not null,
  added_at timestamptz not null default now(),
  title text not null,
  author text not null,
  title_key text unique not null
);
alter table public.shelf_picks enable row level security;
revoke all on public.shelf_picks from public, anon, authenticated;

create function public.list_books() returns table(title text, author text, work_id text, pick_id text)
language sql stable security definer set search_path = '' as $$
  select title, author, work_id, id::text from public.shelf_picks order by id desc limit 200
$$;

create function public.recommend_book(pick jsonb) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  t text := btrim(regexp_replace(pick->>'title','[[:space:]]+',' ','g'));
  a text := btrim(regexp_replace(coalesce(pick->>'author',''),'[[:space:]]+',' ','g'));
  k text;
  new_id bigint;
  receipt uuid := gen_random_uuid();
begin
  if pick is null or jsonb_typeof(pick) <> 'object' or length(pick::text)>2048 then
    raise sqlstate 'PT400' using message='Invalid submission';
  end if;
  if jsonb_typeof(pick->'title') is distinct from 'string'
    or (pick ? 'author' and jsonb_typeof(pick->'author') <> 'string')
    or coalesce(pick->>'work_id','') !~ '^OL[0-9]{1,12}W$'
    or pick - 'title' - 'author' - 'work_id' <> '{}'::jsonb then
    raise sqlstate 'PT400' using message='Invalid book';
  end if;
  k := regexp_replace(lower(normalize(t,NFKC)), '[^[:alnum:]]','','g');
  if k='' or length(t)>90 or length(a)>60 or (t||a) ~* 'https?:|www[.]|[@<>[:cntrl:]]' then
    raise sqlstate 'PT400' using message='Invalid text';
  end if;
  if (pick->>'work_id') in ('OL27846746W',
    'OL17357767W',
    'OL8928012W',
    'OL17592794W',
    'OL19293745W',
    'OL16027047W',
    'OL264706W',
    'OL44579953W',
    'OL35713502W',
    'OL46696818W',
    'OL45588122W',
    'OL1185120W',
    'OL8982032W',
    'OL27630278W',
    'OL17078706W',
    'OL1822313W') or k in ('iwillteachyoutoberich',
    'poorcharliesalmanack',
    'theartofdoingscienceandengineering',
    'thetotalmoneymakeover',
    'designingdataintensiveapplications',
    'algorithmstoliveby',
    'zerotoone',
    'scalingpeople',
    'tuesdayswithmorrie',
    'chipwar',
    'presuasion',
    'bhagavadgita',
    'thephilosopherinthevalley',
    'doppelganger',
    'mobilize',
    'heartland') then
    raise sqlstate 'PT409' using message='Already on shelf';
  end if;
  lock table public.shelf_picks in share row exclusive mode;
  if (select count(*) from public.shelf_picks)>=200 or
     (select count(*) from public.shelf_picks where added_at > now() - interval '1 minute')>=6 then
    raise sqlstate 'PT429' using message='Shelf full';
  end if;
  insert into public.shelf_picks(title,author,title_key,work_id,receipt_hash)
    values (t,a,k,pick->>'work_id',sha256(convert_to(receipt::text, 'UTF8')))
    returning id into new_id;
  return jsonb_build_object('title',t,'author',a,'work_id',pick->>'work_id',
                            'pick_id',new_id::text,'receipt',receipt);
end $$;

-- A fresh receipt belongs to one insertion, even if the work is added again.
create function public.remove_book(p_id bigint, p_receipt uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.shelf_picks
    where id = p_id and receipt_hash = sha256(convert_to(p_receipt::text, 'UTF8'));
  return found;
end $$;

revoke all on function public.remove_book(bigint,uuid) from public, anon, authenticated;
revoke all on function public.list_books(), public.recommend_book(jsonb) from public, anon, authenticated;
grant execute on function public.recommend_book(jsonb) to service_role;
commit;
