import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/data/guides";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { websiteSchema, organizationSchema, webPageSchema, breadcrumbSchema, graphSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Metro Rail Guides",
  description: "Practical Dhaka Metro Rail guides covering MRT Line 6 stations, routes, MRT and Rapid Passes, fares, timetables, and safety rules.",
  path: "/guides",
  keywords: ["Dhaka Metro Blog guides", "Dhaka Metro Rail commuter guide", "MRT Pass recharge guide"],
});

export default function GuidesPage() {
  const url = `${SITE_URL}/guides`;
  const categories = Array.from(new Set(GUIDES.map((g) => g.category)));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "Metro Rail Guides", description: "Practical Dhaka Metro Rail commuter guides.", url, type: "CollectionPage" }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "Guides", item: url }]),
      ])} />
      <h1 className="text-3xl font-black tracking-tight text-foreground">Metro Rail Guides</h1>
      <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-400">Source-aware guides for Dhaka Metro Rail riders. Fares, hours, and service notices are verified against the cited sources and official DMTCL channels where possible.</p>
      <div className="mt-8 flex flex-wrap gap-2 text-xs">
        {categories.map((c) => <span key={c} className="rounded-full border border-line bg-surface px-3 py-1 text-slate-600 dark:text-slate-300">{c}</span>)}
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {GUIDES.map((g) => (
          <article key={g.slug} className="card card-hover p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">{g.category} · {g.readingTime}</p>
            <h2 className="mt-2 text-xl font-bold text-foreground"><Link href={`/guides/${g.slug}`} className="hover:underline">{g.title}</Link></h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{g.excerpt}</p>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Updated {formatDate(g.updatedAt)} · {g.sources.length} sources</p>
          </article>
        ))}
      </div>
    </div>
  );
}
