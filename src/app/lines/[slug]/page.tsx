import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { SourceList } from "@/components/SourceList";
import { getLineById, MRT_LINES } from "@/data/lines";
import { getStationsByLine } from "@/data/stations";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, stationListSchema, transitRouteSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return MRT_LINES.map((line) => ({ slug: line.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const line = getLineById(slug);
  if (!line) return buildMetadata({ title: "MRT line not found", description: "This MRT line entry was not found.", path: `/lines/${slug}` });
  return buildMetadata({
    title: `${line.name}: Status, Route & Stations`,
    description: line.description.slice(0, 155),
    path: `/lines/${slug}`,
    keywords: [line.name, line.nameBn ?? "", `${line.name} stations`, `${line.name} route`].filter(Boolean),
  });
}

export default function LineDetailPage({ params }: Props) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="text-xs text-slate-500 dark:text-slate-400"><Link href="/lines">← All MRT lines</Link> · <Link href="/map">Network map</Link></nav>
      <Suspense
        fallback={
          <div className="card mt-8 p-6" role="status">
            <p className="text-sm text-slate-500 dark:text-slate-400">Loading MRT line details...</p>
          </div>
        }
      >
        <LineDetailContent params={params} />
      </Suspense>
    </div>
  );
}

async function LineDetailContent({ params }: Props) {
  const { slug } = await params;
  const line = getLineById(slug);
  if (!line) notFound();
  const stations = getStationsByLine(line.id);
  const url = `${SITE_URL}/lines/${slug}`;

  return (
    <>
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: line.name, description: line.description, url, dateModified: line.updatedAt }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "MRT Lines", item: `${SITE_URL}/lines` }, { name: line.name, item: url }]),
        transitRouteSchema(line, url),
        stationListSchema(line, stations, url),
      ])} />
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="h-4 w-20 rounded-full" style={{ backgroundColor: line.color }} aria-hidden="true" />
        <span className="rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-slate-700 dark:text-slate-200">{line.status}</span>
      </div>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-foreground">{line.name}</h1>
      {line.nameBn && <p className="text-lg text-slate-500 dark:text-slate-400">{line.nameBn}</p>}
      <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-400">{line.description}</p>
      {line.descriptionBn && <p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-400">{line.descriptionBn}</p>}

      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="card p-4"><dt className="text-xs text-slate-500 dark:text-slate-400">Length</dt><dd className="mt-1 font-bold">{line.lengthKm ? `${line.lengthKm} km` : "Unconfirmed / Pending official update"}</dd></div>
        <div className="card p-4"><dt className="text-xs text-slate-500 dark:text-slate-400">Stations</dt><dd className="mt-1 font-bold">{line.stationsCount ?? "Unconfirmed / Pending official update"}</dd></div>
        <div className="card p-4"><dt className="text-xs text-slate-500 dark:text-slate-400">Route</dt><dd className="mt-1 text-sm font-semibold">{line.route ?? "Unconfirmed / Pending official update"}</dd></div>
      </dl>

      {line.routeStations && line.routeStations.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold text-foreground">Full route &amp; station sequence</h2>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2">
            {line.routeStations.map((st, i) => (
              <li key={st} className="card flex items-start gap-3 px-4 py-3 text-sm">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-emerald-700 text-[11px] font-bold text-white">{i + 1}</span>
                <span className="text-slate-700 dark:text-slate-200">{st}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      {line.interchanges && line.interchanges.length > 0 && (
        <section className="mt-8">
          <h2 className="text-xl font-bold text-foreground">Interchanges</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {line.interchanges.map((ic) => <li key={ic} className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-slate-600 dark:text-slate-300">{ic}</li>)}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-xl font-bold text-foreground">Stations on this line</h2>
        {stations.length > 0 ? (
          <ol className="mt-4 space-y-2">
            {stations.map((s) => (
              <li key={s.id} id={s.id} className="card flex items-center gap-4 px-4 py-3">
                <span className="grid size-7 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">{s.order}</span>
                <span className="flex-1"><span className="font-semibold">{s.name}</span> {s.nameBn && <span className="text-sm text-slate-500 dark:text-slate-400">({s.nameBn})</span>}</span>
                <span className="text-xs text-slate-500 dark:text-slate-400">{s.status}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-3 rounded-xl border border-dashed border-line p-6 text-sm text-slate-500 dark:text-slate-400">
            Detailed station list is Unconfirmed / Pending official update for this corridor; see the route sequence above for sourced station names.
          </p>
        )}
      </section>

      <div className="mt-10">
        <SourceList sources={line.sources} note={`Data last reviewed: ${line.updatedAt}. Project status and alignments are subject to official revision.`} />
      </div>
    </>
  );
}
