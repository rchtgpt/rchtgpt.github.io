begin;
grant execute on function public.remove_book(bigint,uuid) to anon;
grant execute on function public.list_books() to anon;
commit;
