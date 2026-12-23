# Bookshelf

Apply the first migration once to prepare the private database. Apply the second only when ready to enable anonymous listing and removal.
Use a dedicated project with the Data API enabled. Set NEXT_PUBLIC_SUPABASE_URL
(the project origin without a trailing slash) and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
(the sb_publishable_ key) in repository Actions variables for production.
For connected local testing use an ignored .env.local. Both values are visible
in the browser. Never expose a service role key in the frontend.

Deploy the recommend-book Supabase Edge Function from this repository
with supabase functions deploy recommend-book --project-ref YOUR_PROJECT_REF
after release approval. The public function uses Supabase's built-in server
credentials. Keep verify_jwt disabled for this anonymous endpoint. Test a
known work ID and a rejected free-text submission before enabling Pages.

Search terms go to Open Library. Visitors select a work and submit only
its work_id. The function checks the work and primary author against Open
Library. Only the service role can call recommend_book. Anonymous readers
can call list_books and remove_book. Table permissions and RLS block direct
access to public.shelf_picks.
Picks appear publicly immediately. Review unwanted titles in Supabase.
The shared shelf accepts six additions per minute and stores up to 200.
For development without Supabase, picks live only in memory until refresh.

Each successful addition returns a public pick ID and a private removal
receipt. The database stores only the receipt hash. The browser saves the
receipt in local storage for this site and sends it in the body of a
remove_book request with the matching ID. The public list omits receipts.
Anyone using the same browser profile can remove its own picks. Clearing
site data loses that ability. If browser storage is blocked, removal only
works until refresh. The owner can still moderate picks in Supabase.

Apply the remaining migrations in order and deploy the sync-shelf function
with the same Supabase project. The Pages workflow sends the SHA-256 digest
of the built read-books.json after publication. The function downloads the list
from https://rchtgpt.github.io/read-books.json and requires a matching digest
before replacing the database snapshot. If the site moves, update the source
URL in the function. No private database key goes into GitHub.
If sync fails, rerun the latest deployment. The previous snapshot stays active.

list_books hides picks matching the current shelf by Open Library work ID
or normalized title. recommend_book applies the same check before insertion.
Removing a book from the personal list makes its original visitor pick visible
again if the visitor has not removed it.

## Editing the personal shelf

Edit the list in content/books.md or use My bookshelf in Pages CMS after
connecting the repository. Paste one Open Library link per item. A work
link such as https://openlibrary.org/works/OL27846746W groups editions.
Use a /books/OL…M link for a specific edition. Reorder by moving lines.
Do not add two editions of the same work.

The first six entries stand on the left, the next five are stacked top to
bottom, and the next five stand on the right. Up to 25 more books stack on top
in groups of five. Books after 41 appear as links below the shelf. The original 16 have cached metadata in scripts/shelf-cache.json
to preserve their spine titles. New links require curl and access to Open
Library during the build. Missing cover images are optional. Extra stacks or changes to
the first 16 switch the non-WebGL fallback to text spines so the old
screenshot never links to different books.

Pages CMS saves commits to the selected GitHub branch. Keep changes on
a review branch until ready for the main branch deployment workflow.
