begin;
create schema shelf_internal;
revoke all on schema shelf_internal from public;
grant usage on schema shelf_internal to anon;

create table shelf_internal.read_books (
  work_id text primary key check (work_id ~ '^OL[0-9]{1,12}W$'),
  title_key text not null
);
create table shelf_internal.deploy_key (
  singleton boolean primary key default true check(singleton),
  digest bytea not null
);
alter table shelf_internal.read_books enable row level security;
alter table shelf_internal.deploy_key enable row level security;
revoke all on shelf_internal.read_books, shelf_internal.deploy_key from public, anon, authenticated;

-- Initial snapshot until the next successful Pages deployment.
insert into shelf_internal.read_books(work_id,title_key)
select work_id,regexp_replace(lower(normalize(title,NFKC)), '[^[:alnum:]]','','g')
from jsonb_to_recordset($books$[{"work_id":"OL27846746W","title":"Chip War"},{"work_id":"OL17357767W","title":"Algorithms to Live By"},{"work_id":"OL8928012W","title":"Poor Charlie’s Almanack"},{"work_id":"OL17592794W","title":"Pre-Suasion"},{"work_id":"OL19293745W","title":"Designing Data-Intensive Applications"},{"work_id":"OL16027047W","title":"The Total Money Makeover"},{"work_id":"OL264706W","title":"Bhagavad Gita"},{"work_id":"OL44579953W","title":"The Philosopher in the Valley"},{"work_id":"OL35713502W","title":"Doppelganger"},{"work_id":"OL46696818W","title":"Mobilize"},{"work_id":"OL45588122W","title":"Heartland"},{"work_id":"OL1185120W","title":"The Art of Doing Science and Engineering"},{"work_id":"OL8982032W","title":"I Will Teach You to Be Rich"},{"work_id":"OL27630278W","title":"Scaling People"},{"work_id":"OL17078706W","title":"Zero to One"},{"work_id":"OL1822313W","title":"Tuesdays with Morrie"},{"work_id":"OL15474046W","title":"Just Kids"}]$books$::jsonb) as b(work_id text,title text);

-- The Pages job can replace only the public reading list, never visitor data.
create function shelf_internal.sync_read_books(books jsonb, token text) returns integer
language plpgsql security definer set search_path = '' as $$
declare n integer;
begin
  if not exists (select 1 from shelf_internal.deploy_key
                 where digest=sha256(convert_to(token,'UTF8'))) then
    raise sqlstate 'PT403' using message='Invalid deployment key';
  end if;
  if jsonb_typeof(books) is distinct from 'array' then
    raise sqlstate 'PT400' using message='Expected reading list';
  end if;
  lock table public.shelf_picks in share row exclusive mode;
  delete from shelf_internal.read_books;
  insert into shelf_internal.read_books(work_id,title_key)
  select work_id,regexp_replace(lower(normalize(title,NFKC)), '[^[:alnum:]]','','g')
  from jsonb_to_recordset(books) as b(work_id text,title text);
  get diagnostics n = row_count;
  return n;
end $$;

create function public.sync_read_books(books jsonb, token text) returns integer
language sql security invoker set search_path = '' as $$
  select shelf_internal.sync_read_books(books,token)
$$;
revoke all on function shelf_internal.sync_read_books(jsonb,text), public.sync_read_books(jsonb,text)
  from public,anon,authenticated;
grant execute on function shelf_internal.sync_read_books(jsonb,text), public.sync_read_books(jsonb,text) to anon;

create or replace function public.list_books() returns table(title text, author text, work_id text, pick_id text)
language sql stable security definer set search_path = '' as $$
  select p.title,p.author,p.work_id,p.id::text from public.shelf_picks p
  where not exists (select 1 from shelf_internal.read_books r
                    where r.work_id=p.work_id or r.title_key=p.title_key)
  order by p.id desc limit 200
$$;

create or replace function public.recommend_book(pick jsonb) returns jsonb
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
  lock table public.shelf_picks in share row exclusive mode;
  if exists (select 1 from shelf_internal.read_books r
             where r.work_id=pick->>'work_id' or r.title_key=k)
     or exists (select 1 from public.shelf_picks p
                where p.work_id=pick->>'work_id' or p.title_key=k) then
    raise sqlstate 'PT409' using message='Already on shelf';
  end if;
  if (select count(*) from public.list_books())>=200 or
     (select count(*) from public.shelf_picks where added_at > now() - interval '1 minute')>=6 then
    raise sqlstate 'PT429' using message='Shelf full';
  end if;
  insert into public.shelf_picks(title,author,title_key,work_id,receipt_hash)
    values (t,a,k,pick->>'work_id',sha256(convert_to(receipt::text, 'UTF8')))
    returning id into new_id;
  return jsonb_build_object('title',t,'author',a,'work_id',pick->>'work_id',
                            'pick_id',new_id::text,'receipt',receipt);
end $$;

commit;
