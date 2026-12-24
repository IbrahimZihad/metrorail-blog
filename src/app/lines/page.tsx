import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { MRT_LINES } from "@/data/lines";
import { SOURCES } from "@/data/sources";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Dhaka MRT Line Directory",
  description: "Directory of all Dhaka MRT lines: operational Line 6, Lines 1, 2, 4, and 5, with full routes, interchanges, status labels, and the network map.",
  path: "/lines",
  keywords: ["Dhaka MRT lines", "MRT Line 6 status", "Dhaka metro rail network", "MRT line routes"],
});

const statusColors: Record<string, string> = {
  Operational: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
  "Under construction": "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
  Planned: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300",
  Approved: "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300",
};

export default function LinesPage() {
  const url = `${SITE_URL}/lines`;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "Dhaka MRT Line Directory", description: "Directory of Dhaka MRT lines, routes, and project status.", url, type: "CollectionPage" }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "MRT Lines", item: url }]),
      ])} />
      <h1 className="text-3xl font-black tracking-tight text-foreground">Dhaka MRT Line Directory</h1>
      <p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-400">
        Routes and current status for every operational, under-construction, approved, and planned metro corridor. Project status and timelines can change; verify against DMTCL notices or view the <Link href="/map" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">full network map</Link>.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
        <div className="grid gap-5 md:grid-cols-2">
          {MRT_LINES.map((line) => (
            <article key={line.id} className="card card-hover p-5">
              <div className="flex items-start justify-between gap-3">
                <span className="h-3 w-12 rounded-full" style={{ backgroundColor: line.color }} aria-hidden="true" />
                <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${statusColors[line.status]}`}>{line.status}</span>
              </div>
              <h2 className="mt-4 text-lg font-bold text-foreground"><Link href={`/lines/${line.id}`} className="hover:underline">{line.name}</Link></h2>
              {line.nameBn && <p className="text-sm text-slate-500 dark:text-slate-400">{line.nameBn}</p>}
              <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">{line.route}</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{line.description}</p>
              <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div><dt className="font-semibold text-slate-700 dark:text-slate-200">Length</dt><dd>{line.lengthKm ? `${line.lengthKm} km` : "Not confirmed"}</dd></div>
                <div><dt className="font-semibold text-slate-700 dark:text-slate-200">Stations</dt><dd>{line.stationsCount ?? "Not confirmed"}</dd></div>
              </dl>
            </article>
          ))}
        </div>
        <figure className="card overflow-hidden p-3">
          <Link href="/map" aria-label="Open the full Dhaka MRT network map">
            <Image src="/images/Dhaka_MRT_Network_en.png" alt="Dhaka MRT network map" width={999} height={1025} className="h-auto w-full rounded-lg bg-white" />
          </Link>
          <figcaption className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">Dhaka MRT Network (en), Tanvir Anjum Adib, CC BY-SA 4.0. <Link href="/map" className="font-semibold text-emerald-700 underline dark:text-emerald-400">All routes →</Link></figcaption>
        </figure>
      </div>

      <div className="mt-8 rounded-2xl border border-line bg-surface-muted/50 p-5 text-sm text-slate-600 dark:text-slate-400">
        Route information is compiled from <a href={SOURCES.wikipediaDhakaMetro.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Wikipedia&apos;s Dhaka Metro Rail article</a> and the <a href={SOURCES.wikipediaNetworkMap.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">network map</a>. DMTCL&apos;s official notices govern operations.
      </div>
    </div>
  );
}
