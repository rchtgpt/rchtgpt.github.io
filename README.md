# Rachit Gupta’s portfolio

Use Node 24 and pnpm 11.25.0. Run `pnpm install --frozen-lockfile` and
`pnpm dev` for http://localhost:3198. Run `pnpm build` in a separate
checkout while developing to avoid replacing the live server’s .next files.
The static output in out/ includes projects.html, about.html,
and books.html. GitHub Pages resolves these at the extensionless paths.

## Release after review


1. Confirm the local legacy branch still matches the current remote master.
   Preserve legacy on GitHub before switching the site to Actions.
2. Complete [bookshelf setup](BOOKS.md). Set both public values as GitHub
   repository Actions variables. Select GitHub Actions under Settings → Pages.
3. Review the source and changes on main before committing and pushing.
   Each push to main builds and deploys out/. Verify direct loads and refreshes
   of all three paths on the live domain and check a recommendation.

## Editing with Pages CMS or Markdown

Pages CMS reads the six files in content/ using .pages.yml. Sign in to
[Pages CMS](https://app.pagescms.org/) with GitHub after the configuration
is on a reviewed branch. Select the repository and that branch. Saving
makes a Git commit. A push to main triggers the deployment workflow.

| Editor | File | What to edit |
| --- | --- | --- |
| Homepage | [home.md](content/home.md) | Location, greeting, introduction, current role and scroll link |
| Projects | [projects.md](content/projects.md) | Heading, thumbnails, links, descriptions and dates |
| About and photos | [about.md](content/about.md) | Biography, links, photos and alt text |
| Navigation, footer and search previews | [site.md](content/site.md) | Page title, description, initials, navigation, social links and copyright |
| My bookshelf | [books.md](content/books.md) | Open Library links in shelf order. See [book editing](BOOKS.md). |
| Bookshelf and recommendation text | [bookshelf.md](content/bookshelf.md) | Section heading, invitation, dialog text and privacy note |

For hand edits, keep the lines containing three dashes and the indentation
between them. Quote values containing a colon followed by a space, a leading
asterisk, or a hex color. Use *asterisks* for blue emphasis in section
headings. In the biography and current role, use [link text](https://example.com).
Separate biography paragraphs with a blank line. The renderer supports these
links and emphasis without executing embedded HTML.

Projects appear newest first. Enter a quoted project date as `"YYYY-MM-DD"`,
`"YYYY-MM"` or `"YYYY"`. A partial date follows more specific dates in the
same period. Projects with equal dates and all other lists follow file order.
Duplicate an entry to add one, or remove its whole
block to delete it. Images live under public/. For public/project-gallery/demo.webp
enter /project-gallery/demo.webp. The CMS image picker fills that path in for you.
Anonymous recommendations stay separate from your personal shelf.
