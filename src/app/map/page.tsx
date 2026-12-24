import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SourceList } from "@/components/SourceList";
import { MRT_LINES } from "@/data/lines";
import { SOURCES } from "@/data/sources";
import { buildMetadata, metaDescription } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Dhaka MRT Network Map & All Line Routes",
  description: metaDescription("Dhaka MRT network map with routes of all six MRT lines: Line 6 Uttara North to Motijheel, Line 1 Airport and Purbachal, Line 2 Gabtoli to Narayanganj, Line 4 Kamalapur to Madanpur, and Line 5 Northern and Southern routes."),
  path: "/map",
  keywords: ["Dhaka MRT network map", "Dhaka Metro Rail route map", "MRT Line 1 route", "MRT Line 5 route"],
});

export default function MapPage() {
  const url = `${SITE_URL}/map`;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "Dhaka MRT Network Map & All Line Routes", description: "Network diagram and route list for every Dhaka MRT line.", url }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "Route Map", item: url }]),
      ])} />

      <nav className="text-xs text-slate-500 dark:text-slate-400"><Link href="/">← Home</Link> / Route Map</nav>
      <h1 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl">Dhaka MRT Network Map</h1>
      <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-400">
        The diagram below shows the planned and operational Dhaka Mass Rapid Transit network. Click any line for its route, interchanges, and current status. Project alignments and timelines can change; verify against DMTCL notices.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
        <figure className="card overflow-hidden p-3 sm:p-5">
          <a href="/images/Dhaka_MRT_Network_en.png" target="_blank" rel="noopener noreferrer" title="Open full-size network map">
            <Image
              src="/images/Dhaka_MRT_Network_en.png"
              alt="English Dhaka MRT network map showing all planned and operational metro rail lines"
              width={999}
              height={1025}
              priority
              className="mx-auto h-auto w-full max-w-[760px] rounded-xl bg-white"
            />
          </a>
          <figcaption className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Dhaka MRT Network (en) diagram by Tanvir Anjum Adib, <a href="https://commons.wikimedia.org/wiki/File:Dhaka_MRT_Network_(en).svg" target="_blank" rel="noopener noreferrer" className="underline">Wikimedia Commons</a> (CC BY-SA 4.0). Click the map to view it full size.
          </figcaption>
        </figure>

        <div className="space-y-4">
          <div className="card p-5">
            <h2 className="text-lg font-bold text-foreground">All MRT line routes</h2>
            <ul className="mt-4 space-y-4">
              {MRT_LINES.map((line) => (
                <li key={line.id} className="border-l-4 pl-3" style={{ borderColor: line.color }}>
                  <div className="flex flex-wrap items-center gap-2">
                    <Link href={`/lines/${line.id}`} className="font-bold text-foreground hover:text-emerald-700 dark:hover:text-emerald-400">{line.name}</Link>
                    <span className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:text-slate-300">{line.status}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{line.route}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-5">
            <h2 className="text-lg font-bold text-foreground">Key interchanges</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-xs text-slate-600 dark:text-slate-400">
              <li>Kamalapur — Lines 1, 2, 4 and 6</li>
              <li>Gabtoli — Lines 2, 5N and 5S</li>
              <li>Notun Bazar — Line 1 (Airport &amp; Purbachal) and Line 5N</li>
              <li>Mirpur 10 — Lines 5N and 6</li>
              <li>Karwan Bazar — Lines 5S and 6</li>
              <li>Motijheel — Lines 2 and 6</li>
              <li>Aftabnagar — Lines 1 and 5S</li>
              <li>Signboard — Lines 2 and 4</li>
            </ul>
          </div>
        </div>
      </div>

      <section className="mt-10" aria-labelledby="all-routes-heading">
        <h2 id="all-routes-heading" className="text-2xl font-black tracking-tight text-foreground">Station sequences by line</h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Routes compiled from Wikipedia&apos;s Dhaka Metro Rail network tables; full station details are on each line page.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {MRT_LINES.map((line) => (
            <article key={line.id} className="card p-5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-8 rounded-full" style={{ backgroundColor: line.color }} aria-hidden="true" />
                <h3 className="text-lg font-bold text-foreground"><Link href={`/lines/${line.id}`} className="hover:underline">{line.name}</Link></h3>
              </div>
              <p className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">{line.route}</p>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
                {(line.routeStations ?? []).map((st) => <li key={st}>{st}</li>)}
              </ol>
              {line.interchanges && line.interchanges.length > 0 && (
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400"><strong>Interchanges:</strong> {line.interchanges.join("; ")}</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <div className="mt-8">
        <SourceList sources={[SOURCES.wikipediaNetworkMap, SOURCES.wikipediaDhakaMetro, SOURCES.dmtclAtAGlance]} note="This network map is a planning diagram. Operational status is confirmed against DMTCL notices; planned corridors are subject to revision." />
      </div>
    </div>
  );
}
