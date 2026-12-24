import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { GuideFeed } from "@/components/GuideFeed";
import { JsonLd } from "@/components/JsonLd";
import { NewsTicker } from "@/components/NewsTicker";
import { SourceLogo } from "@/components/SourceLogo";
import { GUIDES } from "@/data/guides";
import { MRT_LINES } from "@/data/lines";
import { SOURCE_BRANDS } from "@/data/source-logos";
import { fetchLiveNews } from "@/lib/news";
import { buildMetadata, metaDescription } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Dhaka Metro Rail Fares, Timetables, Routes & Live News",
  description: metaDescription("Dhaka Metro Blog is an independent Dhaka Metro Rail portal with the MRT Line 6 fare chart, MRT and Rapid Pass instructions, timetables, network map, all MRT line routes, commuter guides, and live news."),
  path: "/",
  keywords: ["Dhaka Metro Blog", "Dhaka Metro Rail", "MRT Line 6", "live metro news"],
});

async function getHomeNews() {
  "use cache";
  cacheLife("minutes");
  return fetchLiveNews({ limit: 12 });
}

const quickLinks = [
  { href: "/fares", title: "Fare chart", text: "৳20–৳100 fares for every station pair." },
  { href: "/passes", title: "MRT & Rapid Pass", text: "How to buy, recharge and replace cards." },
  { href: "/timetable", title: "Timetable", text: "First, last trains and interval bands." },
  { href: "/map", title: "Network map", text: "Routes of all six Dhaka MRT lines." },
  { href: "/lines/mrt-line-6", title: "MRT Line 6", text: "Stations, route, and current status." },
  { href: "/stations", title: "Station explorer", text: "Search by name, area, or Bengali." },
  { href: "/faq", title: "Fares & passes FAQ", text: "Including lost-ticket and lost-card rules." },
  { href: "/about", title: "Sources & method", text: "See every source and unconfirmed data point." },
];

export default async function Home() {
  const { items, fetchedAt, stale } = await getHomeNews();
  const url = SITE_URL;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: `${SITE_NAME} home`, description: "Dhaka Metro Rail fares, passes, timetables, network map, guides, and live news.", url }),
        breadcrumbSchema([{ name: "Home", item: url }]),
      ])} />

      <section className="relative isolate overflow-hidden rounded-3xl bg-emerald-950 px-6 py-14 text-white sm:px-10 sm:py-20">
        <Image
          src="/images/dhaka-metro-train.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="-z-20 object-cover object-center"
          aria-hidden="true"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-emerald-950/95 via-emerald-950/80 to-emerald-900/40" aria-hidden="true" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-emerald-950/50 via-transparent to-emerald-950/30" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">{SITE_NAME} · Dhaka Metro Rail · DMTCL</p>
          <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight sm:text-5xl">Ride smarter with source-backed Dhaka Metro Rail information.</h1>
          <p className="mt-4 text-lg text-emerald-50/90">
            Fare chart, MRT and Rapid Pass steps, timetables, network map, all MRT line routes, commuter guides, and source-linked headlines in one place.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
            <Link href="/fares" className="rounded-xl bg-white px-5 py-3 text-emerald-900 hover:bg-emerald-50">Check fares</Link>
            <Link href="/news" className="rounded-xl border border-white/50 px-5 py-3 hover:bg-white/10">Live metro news</Link>
            <Link href="/map" className="rounded-xl border border-white/50 px-5 py-3 hover:bg-white/10">MRT network map</Link>
            <Link href="/guides" className="rounded-xl border border-white/50 px-5 py-3 hover:bg-white/10">Guides</Link>
          </div>
        </div>
        <p className="absolute bottom-3 right-4 z-10 text-[10px] text-white/70">
          Photo: Dead.rabbit, <a href="https://commons.wikimedia.org/wiki/File:Dhaka_Metro_Rail_near_Uttor_Uttara.jpg" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">Wikimedia Commons</a> (CC BY-SA 4.0)
        </p>
      </section>

      <div className="mt-8"><NewsTicker items={items} fetchedAt={fetchedAt} /></div>

      <section aria-label="Quick reference" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((card) => (
          <Link key={card.href} href={card.href} className="card card-hover p-5">
            <h2 className="font-bold text-foreground">{card.title} →</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{card.text}</p>
          </Link>
        ))}
      </section>

      <section className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><h2 className="text-2xl font-black tracking-tight text-foreground">Editorial feed</h2><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Guides written from public sources and updated with verification notes.</p></div>
            <Link href="/guides" className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">View all guides →</Link>
          </div>
          <div className="mt-6"><GuideFeed guides={GUIDES} /></div>
        </div>
        <aside className="card overflow-hidden">
          <Image src="/images/uttara-center-station.jpg" alt="Uttara Center metro rail station in Dhaka" width={960} height={540} className="h-44 w-full object-cover" />
          <div className="p-5">
            <h2 className="text-lg font-bold text-foreground">Dhaka MRT network</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Explore the attached network map and routes of Lines 1, 2, 4, 5N, 5S and 6.</p>
            <Link href="/map" className="mt-3 inline-block text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">View network map →</Link>
            <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">Station photo: Serajus Salekin Himel, Wikimedia Commons (CC BY-SA 4.0).</p>
          </div>
        </aside>
      </section>

      <section className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h2 className="text-2xl font-black tracking-tight text-foreground">Network at a glance</h2><p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Operational, under-construction, approved, and planned corridors.</p></div>
          <Link href="/lines" className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Full line directory →</Link>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MRT_LINES.map((line) => (
            <Link key={line.id} href={`/lines/${line.id}`} className="card card-hover flex items-center gap-3 p-4">
              <span className="h-2 w-10 rounded-full" style={{ backgroundColor: line.color }} aria-hidden="true" />
              <span className="flex-1"><span className="block font-semibold text-foreground">{line.name}</span><span className="block text-xs text-slate-500 dark:text-slate-400">{line.status}</span></span>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14" aria-label="Information sources">
        <h2 className="text-xl font-bold text-foreground">Our information sources</h2>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {SOURCE_BRANDS.slice(0, 14).map((b) => <SourceLogo key={b.name} name={b.name} logo={b.logo} size={20} />)}
          <Link href="/about" className="ml-1 text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">See all sources →</Link>
        </div>
      </section>

      {stale && <p className="mt-10 rounded-xl bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">Live news is temporarily serving cached data. Check the news page for the latest fetch status.</p>}
    </div>
  );
}
