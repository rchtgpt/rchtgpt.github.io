-- Reconcile the CMS snapshot without clearing the table on every deploy.
-- Keep this invoker-only function's existing service_role grants.
create or replace function public.sync_read_books(books jsonb) returns integer
language plpgsql security invoker set search_path = '' as $$
declare
  incoming shelf_internal.read_books[];
  total integer;
begin
  if jsonb_typeof(books) is distinct from 'array' then
    raise sqlstate 'PT400' using message='Expected reading list';
  end if;
  select array(
    select row(b.work_id,regexp_replace(lower(normalize(b.title,NFKC)), '[^[:alnum:]]','','g'))::shelf_internal.read_books
    from jsonb_to_recordset(books) as b(work_id text,title text)
  ) into incoming;

  lock table shelf_internal.read_books in share row exclusive mode;
  -- A renamed work is replaced in this same transaction. Visitor picks
  -- are kept separately and never modified by a reading list sync.
  delete from shelf_internal.read_books as old
  where not exists (
    select from unnest(incoming) as b
    where (b.work_id,b.title_key)=(old.work_id,old.title_key)
  );
  insert into shelf_internal.read_books(work_id,title_key)
  select b.work_id,b.title_key from unnest(incoming) as b
  where not exists (
    select from shelf_internal.read_books as old where old.work_id=b.work_id
  );

  select count(*) into total from shelf_internal.read_books;
  if total<>jsonb_array_length(books) then
    raise sqlstate 'PT400' using message='Repeated work in reading list';
  end if;
  return total;
end $$;
