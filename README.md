# Dhaka Metro Blog

An independent, source-aware Next.js portal for Dhaka Metro Rail (DMTCL/MRT): fare chart and calculator, MRT Pass and Rapid Pass instructions, timetable, MRT network map and all line routes, commuter guides, station directory, FAQ, and a live news feed built from publisher headlines.

> Not affiliated with DMTCL. Always verify travel decisions against official DMTCL notices.

## Stack

- Next.js App Router (TypeScript, Tailwind CSS, light/dark themes)
- `rss-parser` for Google News RSS
- `gray-matter`, `remark`, `remark-html`, `remark-gfm` for Markdown guides
- `reading-time` and `zod` installed for content tooling
- JSON cache with 15-minute freshness and stale fallback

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

- Sources: Google News RSS search feeds for `Dhaka Metro Rail`, `MRT Line 6 Dhaka`, `DMTCL Bangladesh`, and Bangla `ঢাকা মেট্রোরেল`; optional News API fallback.
- Normalization: strips HTML snippets, parses publisher from the RSS title suffix, standardizes timestamps to ISO, canonicalizes URLs by removing tracking parameters and hashes.
- Deduplication: canonical URL match plus normalized title similarity (Jaccard-style token overlap ≥ 0.82) within the same language.
- Cache: `.cache/news.json` locally (`/tmp/metrorail-cache/news.json` on Vercel). Fresh for 15 minutes, then refreshed on the next request.
- Offline fallback: if feeds fail and a cache exists, stale items are served with a `stale` flag and a UI notice.
- Attribution: items show publisher logo, publisher name, timestamp, snippet, language, and a link to the original article. Full articles are never stored or republished.
- Live news page: language/publisher/keyword filters plus pagination (12 headlines per page).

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

- Unique `<title>` using root template `%s | Dhaka Metro Blog`
- Unique 140–160 character meta descriptions
- 70+ bilingual keyword bank plus dynamic page keywords
- Canonical URL, `robots` with `index,follow,max-image-preview:large,max-snippet:-1`
- `hreflang` links for `en`, `bn`, and `x-default`
- Open Graph and Twitter `summary_large_image` metadata
- Dynamic 1200×630 images through `next/og` (`/og?title=...` route plus root `opengraph-image.tsx`)
- JSON-LD `@graph` with `WebSite` + `SearchAction`, `Organization`, `WebPage`/`CollectionPage`, `NewsArticle`/`BlogPosting`, `BreadcrumbList`, `FAQPage`, and `ItemList`/route nodes
- `sitemap.xml` and `robots.txt`

Bangla readiness: EN/BN RSS ingestion, Bangla keyword bank, localized metadata fields, and a client language toggle. Full page-by-page Bangla translations are pending; current Bangla-facing content is marked in the data files with `nameBn`, `titleBn`, and `excerptBn` fields.

## Content model

Seeded reference data lives in:

- `src/data/sources.ts` — every source with `sourceName`, `sourceUrl`, `fetchedAt`, and local logo
- `src/data/fares.ts` — 16×16 MRT Line 6 fare matrix, interval bands, and source lists
- `src/data/lines.ts` — all six MRT lines, routes, stations, interchanges, and status
- `src/data/stations.ts` — MRT Line 6 station sequence and Kamalapur status
- `src/data/guides.ts` — Markdown guides
- `src/data/faq.ts` — FAQ answers and citations (including lost-ticket/lost-card rules)
- `src/data/source-logos.ts` — local logos and monogram fallbacks for reference sites and news publishers
- `src/lib/types.ts` — shared types

Uncertain values are labelled **Unconfirmed / Pending official update** rather than given invented numbers.

## Sources used for seeded facts

| Source | URL |
|---|---|
| Dhaka Metro Rail Guide — Fare Chart | https://dhakametrorail.org/fares/ |
| MetroDhaka — Fares & Tickets | https://metrodhaka.com/fares-and-tickets/ |
| MetroDhaka — MRT Pass | https://metrodhaka.com/mrt-pass/ |
| MetroDhaka — Schedule | https://metrodhaka.com/schedule/ |
| DMTCL — At a Glance | https://dmtcl.gov.bd/site/page/ccdc49ad-c632-4953-bbce-acfdad3e830d/At-a-Glance-Dhaka-Mass-Transit-Company-Limited |
| DMTCL — Home | https://dmtcl.gov.bd/ |
| Wikipedia — Dhaka Metro Rail | https://en.wikipedia.org/wiki/Dhaka_Metro_Rail |
| Wikipedia — Dhaka MRT Network (en) map | https://en.wikipedia.org/wiki/File:Dhaka_MRT_Network_(en).svg |
| Wikipedia — MRT Line 6 | https://en.wikipedia.org/wiki/MRT_Line_6_(Dhaka_Metro) |
| The Daily Star — Dhaka metro rail tag | https://www.thedailystar.net/tags/dhaka-metro-rail |
| Google News RSS (EN/BN) | https://news.google.com/rss/ |

Images in `public/images` (network map and station/train photos) and publisher/reference logos in `public/logos` are stored locally. Wikimedia Commons images are CC BY-SA 4.0 with credits on `/about` and the pages where they appear.

## Unconfirmed / pending official update

- Kamalapur station opening timeline for MRT Line 6
- Station-by-station clock arrival and departure times
- Final alignment, station list, and delivery dates for planned MRT corridors
- Contract values and construction progress percentages not backed by a current official notice
- Holiday and special-event service changes not yet announced by DMTCL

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
