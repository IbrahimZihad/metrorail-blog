import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { GuideFeed } from "@/components/GuideFeed";
import { JsonLd } from "@/components/JsonLd";
import { NewsTicker } from "@/components/NewsTicker";
import { GUIDES } from "@/data/guides";
import { MRT_LINES } from "@/data/lines";
import { fetchLiveNews } from "@/lib/news";
import { buildMetadata, metaDescription } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Dhaka Metro Rail Guides, MRT Updates & Live News",
  description: metaDescription("Independent Dhaka Metro Rail portal: MRT Line 6 stations, fares and passes, line status, commuter guides, and source-linked live metro news in English and Bangla."),
  path: "/",
  keywords: ["Dhaka Metro Rail", "Metro Rail Bangladesh", "MRT Line 6", "live metro news"],
});

async function getHomeNews() {
  "use cache";
  cacheLife("minutes");
  return fetchLiveNews({ limit: 12 });
}

export default async function Home() {
  const { items, fetchedAt, stale } = await getHomeNews();
  const url = SITE_URL;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: `${SITE_NAME} home`, description: "Dhaka Metro Rail guides and live news.", url }),
        breadcrumbSchema([{ name: "Home", item: url }]),
      ])} />

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-700 px-6 py-12 text-white sm:px-10 sm:py-16">
        <div className="relative z-10 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">Dhaka Metro Rail · DMTCL · MRT</p>
          <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl">Ride smarter with source-backed metro rail information.</h1>
          <p className="mt-4 text-lg text-emerald-50/90">MRT Line 6 stations, fares and passes, construction status, commuter guides, and live headlines — all in one place.</p>
          <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
            <Link href="/guides" className="rounded-xl bg-white px-5 py-3 text-emerald-900 hover:bg-emerald-50">Explore guides</Link>
            <Link href="/news" className="rounded-xl border border-white/50 px-5 py-3 hover:bg-white/10">Live metro news</Link>
            <Link href="/lines" className="rounded-xl border border-white/50 px-5 py-3 hover:bg-white/10">MRT line directory</Link>
          </div>
        </div>
        <div className="absolute -right-16 -top-16 size-72 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
        <div className="absolute -bottom-24 right-24 size-64 rounded-full bg-emerald-300/20 blur-2xl" aria-hidden="true" />
      </section>

      <div className="mt-8"><NewsTicker items={items} fetchedAt={fetchedAt} /></div>

      <section aria-label="Quick reference" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { href: "/lines/mrt-line-6", title: "MRT Line 6", text: "Stations, route, and current status." },
          { href: "/stations", title: "Station explorer", text: "Search by name, area, or Bengali." },
          { href: "/faq", title: "Fares & passes FAQ", text: "Verified guidance without invented numbers." },
          { href: "/about", title: "Sources & method", text: "See every source and unconfirmed data point." },
        ].map((card) => (
          <Link key={card.href} href={card.href} className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-bold text-slate-900 dark:text-white">{card.title} →</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{card.text}</p>
          </Link>
        ))}
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Editorial feed</h2><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Guides written from public sources and updated with verification notes.</p></div>
          <Link href="/guides" className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">View all guides →</Link>
        </div>
        <div className="mt-6"><GuideFeed guides={GUIDES} /></div>
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">Network at a glance</h2><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Operational, under-construction, approved, and planned corridors.</p></div>
          <Link href="/lines" className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Full line directory →</Link>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MRT_LINES.map((line) => (
            <Link key={line.id} href={`/lines/${line.id}`} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <span className="h-2 w-10 rounded-full" style={{ backgroundColor: line.color }} aria-hidden="true" />
              <span className="flex-1"><span className="block font-semibold">{line.name}</span><span className="block text-xs text-slate-500">{line.status}</span></span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      {stale && <p className="mt-10 rounded-xl bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">Live news is temporarily serving cached data. Check the news page for the latest fetch status.</p>}
    </div>
  );
}
