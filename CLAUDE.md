# blog.thezdev.com

Michael Milford's blog, under The Z Dev name (his Zoho consulting business for small businesses and nonprofits). It is not Zoho-only: Zoho posts sit alongside personal projects and other thoughts, separated by tags. Prospective clients are an important audience, so Zoho posts are written for owners and operators, not developers. Astro static site, deployed to GitHub Pages at https://blog.thezdev.com.

Site-wide copy (header, tagline in `src/site.ts`) stays general: don't make it Zoho-specific, and don't put years of experience on it (Michael's call, 2026-11-17). The tagline speaks to potential employers and clients: it's about learning tech and AI by building real tools (Michael's call, 2026-12-21). Zoho is not a header link (same call).

This is not the main site. thezdev.com is his portfolio. The header links to it, to labs.thezdev.com and to GitHub (`SITES` in `src/site.ts`; Michael's call, 2026-12-24).

## Writing a post

- One Markdown file per post in `src/content/posts/`. The file name is the URL: `zoho-one-vs-crm-plus.md` publishes at `/posts/zoho-one-vs-crm-plus/`. Use short lowercase slugs and don't rename a file once it's published (that breaks links).
- Frontmatter: `title`, `description` (one or two sentences; used on the home page, in search results, and in link previews), `date` (YYYY-MM-DD), optional `updated`, `tags`, `draft`.
- Tags are how posts are grouped (each tag gets a page under `/tags/`). Every post gets exactly one of the two broad tags (the header links), spelled exactly like this:
  - `Projects`: things Michael builds.
  - `Notes`: everything else, including Zoho how-tos, implementation lessons and product opinions.
  Add a few specific tags after it (e.g. `Zoho`, `Zoho CRM`, `Deluge`). Zoho posts carry the `Zoho` tag, which has its own page under `/tags/` but no header link. Reuse existing tags before inventing new ones; check `/tags/` or grep the posts.
- `draft: true` keeps a post off the live site. Note the repo is public, so drafts are readable on GitHub.
- `src/content/posts/example-post.md` shows every formatting option. It stays a draft.
- Images go in `public/images/` and are referenced as `/images/name.png`. Always write alt text. To make a picture open in the post's image viewer (`src/components/Lightbox.astro`: arrows, swipes, Escape), wrap it in a link to its own file, as the job tracker posts do: `<figure class="shot"><a href="/images/x.webp"><img src="/images/x.webp" alt="..."></a><figcaption>...</figcaption></figure>`.
- Posts with three or more `##`/`###` headings get an "On this page" contents list automatically (`src/components/Toc.astro`): a sticky left sidebar on wide screens, a collapsed box under the title on smaller ones. Headings are the navigation, so keep them short.

## Voice

Michael's voice rules apply to every post:

- Plain, direct, conversational. Short over long. In Zoho posts, write for a business owner, not an engineer, and explain Zoho terms the first time they come up.
- No corporate buzzwords, no boilerplate, no "it's not X, it's Y", no rule-of-three flourishes, no "in today's landscape".
- No em dashes.
- Evidence over enthusiasm: no invented metrics, no unsupported comparisons, no overclaiming. If a number or client story isn't confirmed by Michael, ask.
- Never name BusinessNext clients or describe BusinessNext client work. Zoho-era customers only with Michael's say-so.
- No call to action or contact method yet (Michael's call, 2026-11-17). Don't add one until he asks.

## Build and publish

```bash
npm install
npm run dev      # local preview at localhost:4321, drafts included
npm run build    # production build into dist/, drafts excluded
```

Push straight to `main`; no pull requests. Every push to `main` deploys (`.github/workflows/deploy.yml`), so run `npm run build` first and check the post renders. Look at a screenshot of any new post in light and dark mode and at phone width before pushing.
