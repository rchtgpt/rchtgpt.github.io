begin;
-- Retire the unused token endpoint. Only the backend may replace the list.
drop function public.sync_read_books(jsonb,text);
drop function shelf_internal.sync_read_books(jsonb,text);
drop table shelf_internal.deploy_key;
revoke usage on schema shelf_internal from anon;
grant usage on schema shelf_internal to service_role;
grant select,insert,delete on shelf_internal.read_books to service_role;

create function public.sync_read_books(books jsonb) returns integer
language plpgsql security invoker set search_path = '' as $$
declare n integer;
begin
  if jsonb_typeof(books) is distinct from 'array' then
    raise sqlstate 'PT400' using message='Expected reading list';
  end if;
  lock table shelf_internal.read_books in share row exclusive mode;
  delete from shelf_internal.read_books;
  insert into shelf_internal.read_books(work_id,title_key)
  select work_id,regexp_replace(lower(normalize(title,NFKC)), '[^[:alnum:]]','','g')
  from jsonb_to_recordset(books) as b(work_id text,title text);
  get diagnostics n = row_count;
  return n;
end $$;
revoke all on function public.sync_read_books(jsonb) from public, anon, authenticated;
grant execute on function public.sync_read_books(jsonb) to service_role;
commit;
