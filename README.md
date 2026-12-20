# Metro Rail Bangladesh

An independent, source-aware Next.js portal for Dhaka Metro Rail (DMTCL/MRT): commuter guides, MRT line and station directories, fares/passes FAQ, and a live news feed built from publisher headlines.

> Not affiliated with DMTCL. Always verify travel decisions against official DMTCL notices.

## Stack

- Next.js App Router (TypeScript, Tailwind CSS)
- `rss-parser` for Google News RSS
- `gray-matter`, `remark`, `remark-html`, `remark-gfm` for Markdown guides
- `reading-time` and `zod` installed for future content tooling
- JSON cache with ISR/SWR-style revalidation

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Environment variables

Create `.env.local`:

```env
# Public site URL used for canonical, hreflang, sitemap, and OG images
NEXT_PUBLIC_SITE_URL=https://metrorail-blog.vercel.app

# Secret for POST/GET /api/news/refresh
NEWS_REFRESH_TOKEN=replace-with-a-long-random-string

# Cron secret (Vercel sends Authorization: Bearer $CRON_SECRET)
CRON_SECRET=replace-with-a-long-random-string

# Optional News API fallback (used only when Google News feeds return nothing)
NEWS_API_KEY=
NEWS_API_ENDPOINT=https://newsapi.org/v2/everything

# Optional cache location (defaults to ./.cache locally and /tmp/metrorail-cache on Vercel)
NEWS_CACHE_DIR=

# Testing only: skip network fetches and serve the cached feed as stale
NEWS_FORCE_OFFLINE=0
```

If neither refresh secret is configured, the refresh endpoint is open only in development and returns `401` in production.

## News pipeline

- Sources: Google News RSS search feeds for `Dhaka Metro Rail`, `MRT Line 6 Dhaka`, `DMTCL Bangladesh`, and Bangla `ঢাকা মেট্রোরেল`.
- Normalization: strips HTML snippets, parses publisher from the RSS title suffix, standardizes timestamps to ISO, canonicalizes URLs by removing tracking parameters and hashes.
- Deduplication: canonical URL match plus normalized title similarity (Jaccard-style token overlap ≥ 0.82) within the same language.
- Cache: `.cache/news.json` locally (`/tmp/metrorail-cache/news.json` on Vercel). Fresh for 15 minutes, then refreshed on the next request.
- Offline fallback: if feeds fail and a cache exists, stale items are served with a `stale` flag and a UI notice.
- Optional fallback: if Google News yields no items and `NEWS_API_KEY` is present, `NEWS_API_ENDPOINT` is queried.
- Attribution: items show publisher, timestamp, snippet, language, and a link to the original publisher. Full articles are never stored or republished.

### Endpoints

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/news?lang=en\|bn&limit=40` | GET | Cached, rate-limited JSON feed |
| `/api/news/refresh` | POST | Protected manual refresh |
| `/api/news/refresh` | GET | Protected cron refresh |

Manual refresh:

```bash
curl -X POST http://localhost:3000/api/news/refresh \
  -H "Authorization: Bearer $NEWS_REFRESH_TOKEN"
```

Rate limits are in-memory per client IP: 60 feed requests/minute and 6 refresh requests/hour. For multi-instance deployments, replace `src/lib/rate-limit.ts` with Redis or a managed rate limiter.

### Cron

`vercel.json` example:

```json
{
  "crons": [
    { "path": "/api/news/refresh", "schedule": "*/15 * * * *" }
  ]
}
```

Vercel Cron sends `Authorization: Bearer $CRON_SECRET`, which the refresh endpoint accepts.

## SEO

Reusable helpers live in `src/lib/seo.ts` and `src/lib/schema.ts`.

Every route includes:

- Unique `<title>` using root template `%s | Metro Rail Bangladesh`
- Unique 140–160 character meta descriptions
- 60+ bilingual keyword bank plus dynamic page keywords
- Canonical URL, `robots` with `index,follow,max-image-preview:large,max-snippet:-1`
- `hreflang` links for `en`, `bn`, and `x-default`
- Open Graph and Twitter `summary_large_image` metadata
- Dynamic 1200×630 images through `next/og` (`/og?title=...` route plus root `opengraph-image.tsx`)
- JSON-LD `@graph` with `WebSite` + `SearchAction`, `Organization`, `WebPage`/`CollectionPage`, `NewsArticle`/`BlogPosting`, `BreadcrumbList`, `FAQPage`, and `ItemList`/route nodes
- `sitemap.xml` and `robots.txt`

Bangla readiness: EN/BN RSS ingestion, Bangla keyword bank, localized metadata fields, and a client language toggle. Full page-by-page Bangla translations are pending; current Bangla-facing content is marked in the data files with `nameBn`, `titleBn`, and `excerptBn` fields.

## Content model

Seeded reference data lives in:

- `src/data/sources.ts` — every source with `sourceName`, `sourceUrl`, and `fetchedAt`
- `src/data/lines.ts` — MRT line directory
- `src/data/stations.ts` — MRT Line 6 station sequence and Kamalapur status
- `src/data/guides.ts` — Markdown guides
- `src/data/faq.ts` — FAQ answers and citations
- `src/lib/types.ts` — shared types

Uncertain values are labelled **Unconfirmed / Pending official update** rather than given invented numbers.

## Sources used for seeded facts

| Source | URL |
|---|---|
| DMTCL — At a Glance | https://dmtcl.gov.bd/site/page/ccdc49ad-c632-4953-bbce-acfdad3e830d/At-a-Glance-Dhaka-Mass-Transit-Company-Limited |
| DMTCL — Home | https://dmtcl.gov.bd/ |
| Wikipedia — Dhaka Metro Rail | https://en.wikipedia.org/wiki/Dhaka_Metro_Rail |
| Wikipedia — MRT Line 6 | https://en.wikipedia.org/wiki/MRT_Line_6_(Dhaka_Metro) |
| The Daily Star — Dhaka metro rail tag | https://www.thedailystar.net/tags/dhaka-metro-rail |
| Google News RSS (EN/BN) | https://news.google.com/rss/ |

Dynamic news headlines come from the original publishers linked in the feed. Their names and URLs are visible in `/news` and `/api/news`.

## Unconfirmed / pending official update

- Exact current fare chart and concession amounts
- First/last train times and Friday/holiday timetable
- Kamalapur station opening timeline
- Final alignment, station list, and delivery dates for planned MRT corridors
- Contract values and construction progress percentages not backed by a current official notice

## Legal and attribution

Google News RSS is used only as a discovery index. The feed's copyright notice restricts use to personal, non-commercial feed-reader rendering; this project links to original publishers and does not republish full article text. Check each publisher's terms and robots policy before any commercial reuse. The site includes an attribution note in the footer, on news detail pages, in JSON-LD `isBasedOn`/`citation` fields, and in the JSON API response.

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm run start    # production server
npm run lint     # ESLint
npx tsc --noEmit # TypeScript typecheck
```
