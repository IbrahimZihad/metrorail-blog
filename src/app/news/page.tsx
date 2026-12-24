import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { JsonLd } from "@/components/JsonLd";
import { NewsList } from "@/components/NewsList";
import { NewsTicker } from "@/components/NewsTicker";
import { fetchLiveNews } from "@/lib/news";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Live Dhaka Metro Rail News",
  description: "Live Dhaka Metro Rail, DMTCL, and MRT Line 6 headlines in English and Bangla, sourced from publishers and link-only — no full article republishing.",
  path: "/news",
  keywords: ["Dhaka Metro Rail live news", "DMTCL news", "মেট্রোরেল আজকের খবর"],
});

async function getNewsFeed() {
  "use cache";
  cacheLife("minutes");
  return fetchLiveNews({ limit: 100 });
}

export default async function NewsPage() {
  const { items, fetchedAt, stale, error } = await getNewsFeed();
  const url = `${SITE_URL}/news`;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "Live Metro News", description: "Source-linked Dhaka Metro Rail headlines.", url, type: "CollectionPage" }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "Live News", item: url }]),
      ])} />
      <h1 className="text-3xl font-black tracking-tight text-foreground">Live Metro News</h1>
      <p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-400">Headlines are collected from Google News RSS (English and Bangla) with an optional News API fallback. Each item shows the publisher logo and links to the original article; full articles are not reproduced here. Use the controls and pagination below to browse.</p>

      {items.length > 0 && <div className="mt-6"><NewsTicker items={items.slice(0, 8)} fetchedAt={fetchedAt} /></div>}
      {error && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">Feed notice: {error}</p>}

      <div className="mt-8"><NewsList items={items} fetchedAt={fetchedAt} stale={stale} /></div>
    </div>
  );
}
