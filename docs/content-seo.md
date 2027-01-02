# Content (Prismic blogs) & SEO

## Website contact number

Use **+91 86903 33111** for calls and WhatsApp Business across pages, forms,
the footer, floating buttons, metadata and structured data. Link to
`tel:+918690333111` and `https://wa.me/918690333111`, preserving any prefilled message.

## Prismic (blogs)

Blog content lives in **Prismic** (custom type `blog_post`), not in the repo.
The web app only provides the rendering.

| File                                              | Role                                                    |
| ------------------------------------------------- | ------------------------------------------------------- |
| `src/prismicio.ts`                                | Client factory: repository name, route mapping, caching |
| `src/app/blogs/page.tsx`                          | Blog index (list of posts)                              |
| `src/app/blogs/[uid]/page.tsx`                    | Individual post (SliceZone + metadata)                  |
| `src/slices/RichText`, `src/slices/BlogsTitle`    | Custom slice components                                 |
| `src/app/api/preview/route.ts`                    | Prismic preview URL redirect                            |
| `src/app/api/exit-preview/route.ts`               | Clears preview cookie                                   |
| `src/app/api/revalidate/route.ts`                 | `revalidateTag("prismic")` cache purge                  |
| `src/components/PostCard.tsx`, `RichTextBlog.tsx` | Post card + rich text rendering                         |
| `src/lib/blog.ts`                                 | Date sorting + `[table]` parsing helpers (unit tested)  |

### Sorting

The blog index sorts posts **newest first** by `publication_date`, falling back
to `first_publication_date` for posts that lack the custom field (see
`sortPostsByDate` in `src/lib/blog.ts`). The post page uses the same ordering
and `getNextPost` for the "Next Blog" link, so it walks the same newest-first
list as the index (wrapping from the oldest back to the newest). Do not rely
on Prismic's `orderings` for this — the JS sort handles missing dates
deterministically.

### Tables in blog content

Prismic rich text has **no native tables**, so editors use the convention:

```
[table]
Factor | Group Class | Personal Session
Pace | Fixed for the group | Adjusted to you
[/table]
```

`RichTextBlog` detects `[table] ... [/table]` blocks, splits rows on `|`
(first line = header), and renders a real styled `<table>`. Blocks may span
multiple paragraphs; text before/after the markers is kept as normal
paragraphs. Plain text without the markers renders as before.

### Caching behavior (`src/prismicio.ts`)

- **Production**: `{ next: { tags: ["prismic"] }, cache: "force-cache" }` —
  pages are cached and only rebuilt when `/api/revalidate` is called (or the
  deployment is rebuilt).
- **Development**: `revalidate: 5` (ISR every 5s).

### Publishing workflow

1. Edit/create a `blog_post` in Prismic (title, rich text, meta title,
   meta description, meta image, publication date).
2. Previews: in Prismic use the preview URL (points at `/api/preview`) — works
   locally and in prod.
3. To publish new content to the live site, trigger `/api/revalidate` (POST)
   after publishing so cached pages rebuild. The endpoint requires the
   `x-revalidate-token` header to match `REVALIDATE_TOKEN` (returns 503 until
   that env var is set). Example:
   `curl -X POST https://athayogliving.com/api/revalidate -H "x-revalidate-token: <token>"`.

## SEO

### Metadata

- **Server component pages**: `export const metadata` with `title`,
  `description`, `alternates.canonical`. OG/Twitter/JSON-LD inheritance comes
  from the root layout — don't repeat it.
- **`"use client"` pages** (e.g. login, career): metadata lives in a sibling
  `layout.tsx` in the same folder.
- **Blog posts**: `generateMetadata` reads Prismic fields (`meta_title`,
  `meta_description`, `meta_image`).
- Exactly one `<h1>` per page, content wrapped in `<main>`.

### Files

| File                          | What it does                                                                                                                                                                      |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/robots.ts`           | Blocks AI crawlers (GPTBot, ClaudeBot, Google-Extended, etc.) entirely; allows search engines; disallows `/login`, `/account`, `/payment-success`, `/thank-you`, `/athayog-app/*` |
| `src/app/sitemap.ts`          | `indexedPages` array (15 static paths) + all Prismic blog posts                                                                                                                   |
| `src/app/opengraph-image.tsx` | Dynamic OG image (next/og, Edge runtime)                                                                                                                                          |
| `public/manifest.json`        | PWA manifest (brand name/colors)                                                                                                                                                  |
| `src/app/layout.tsx`          | Root metadata (title template, OG, twitter), `google-site-verification`                                                                                                           |

### Indexing rules to remember

- `/ld/*` landing pages are **noindex** (set in each `ld/*/layout.tsx` via
  `robots: { index: false, follow: false }`).
- `/payment-success` and `/thank-you` are noindex.
- When adding a **public** page: add it to `indexedPages` in `sitemap.ts` and
  give it metadata + `<main>` + one `<h1>`.
- When adding a **marketing/ads** page: put it under `/ld/` with a noindex
  layout so it never competes in search.

## How to update content

- Blog text/SEO → edit in Prismic, then revalidate.
- Page copy → edit the `src/app/*/page.tsx` JSX (see `ai-workflow.md` for
  conventions; be careful with the site's em-dash-free copy style in visible
  page text).
- Group class timetable → update the month-specific rows in
  `src/app/group-classes-indiranagar/page.tsx` from the approved schedule, and
  replace `public/schedule-group-classes.pdf` with the matching PDF. Keep the
  month label, HTML table, FAQ and both PDF links in sync. Refresh the
  `?v=YYYY-MM` query and check the aerial yoga page, structured data and
  enquiry form against the same timetable.
- Sitemap/robots → edit `src/app/sitemap.ts` / `src/app/robots.ts` and rebuild.
- OG image → `src/app/opengraph-image.tsx` (brand colors/tokens from
  `globals.css`).
- TATTVA retreat → update the copy and itinerary in
  [the landing page](../src/app/tattva-yoga-retreat-kerala/page.tsx) and
  replace images in `public/tattva-retreat/` as needed. The public route,
  canonical and sitemap use `/tattva-yoga-retreat-kerala`.
  For visual updates, compare the page with the supplied HTML preview. The
  retreat palette uses the `--tattva-*` tokens in `src/app/globals.css`.
  The landing page loads Newsreader and Open Sans for the retreat content.
