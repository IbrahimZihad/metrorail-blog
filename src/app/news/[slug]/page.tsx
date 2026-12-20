import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { formatDateTime } from "@/lib/format";
import { fetchLiveNews } from "@/lib/news";
import { buildMetadata } from "@/lib/seo";
import { websiteSchema, organizationSchema, webPageSchema, breadcrumbSchema, newsArticleSchema, graphSchema } from "@/lib/schema";

// News detail data is runtime-only (live feed + dynamic slug).
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { items } = await fetchLiveNews();
  const item = items.find((n) => n.id === slug);
  if (!item) return buildMetadata({ title: "News item", description: "News item from aggregated metro rail coverage.", path: `/news/${slug}` });
  return buildMetadata({
    title: item.title.length > 60 ? `${item.title.slice(0, 56)}...` : item.title,
    description: item.snippet || "Read the original source for full details of this Dhaka metro rail news item.",
    path: `/news/${slug}`,
    keywords: [item.source, item.language === "bn" ? "মেট্রোরেল আজকের খবর" : "Dhaka Metro Rail live news"],
    type: "article",
    publishedTime: item.publishedAt,
    modifiedTime: item.fetchedAt,
    section: "Live Metro News",
    tags: [item.source, "Metro Rail Bangladesh"],
    locale: item.language,
  });
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const { items, fetchedAt } = await fetchLiveNews();
  const item = items.find((n) => n.id === slug);
  if (!item) notFound();
  const url = `https://metrorail-blog.vercel.app/news/${slug}`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(),
        organizationSchema(),
        webPageSchema({ name: item.title, description: item.snippet, url, type: "WebPage", datePublished: item.publishedAt, inLanguage: item.language }),
        breadcrumbSchema([{ name: "Home", item: "https://metrorail-blog.vercel.app" }, { name: "News", item: "https://metrorail-blog.vercel.app/news" }, { name: item.title, item: url }]),
        newsArticleSchema(item),
      ])} />
      <nav className="text-xs text-slate-500"><Link href="/news">← Live News</Link></nav>
      <p className="mt-4 text-xs text-slate-500">{item.source} · {formatDateTime(item.publishedAt)} · {item.language.toUpperCase()}</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white">{item.title}</h1>
      <p className="mt-4 text-lg text-slate-700 dark:text-slate-300">{item.snippet}</p>
      <div className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
        We link to the original publisher and do not reproduce the full article. Read the complete report at the source below.
      </div>
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
        Read full article at {item.source} ↗
      </a>
      <p className="mt-8 text-xs text-slate-500">Feed last updated: {formatDateTime(fetchedAt)}</p>
    </div>
  );
}
