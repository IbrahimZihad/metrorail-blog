import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { JsonLd } from "@/components/JsonLd";
import { getLineById, MRT_LINES } from "@/data/lines";
import { getStationsByLine } from "@/data/stations";
import { formatDate } from "@/lib/format";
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
      <nav className="text-xs text-slate-500"><Link href="/lines">← All MRT lines</Link></nav>
      <Suspense
        fallback={
          <div className="mt-8 rounded-2xl border border-slate-200 p-6 dark:border-slate-800" role="status">
            <p className="text-sm text-slate-500">Loading MRT line details...</p>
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
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold dark:bg-slate-800">{line.status}</span>
      </div>
      <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-900 dark:text-white">{line.name}</h1>
      {line.nameBn && <p className="text-lg text-slate-500">{line.nameBn}</p>}
      <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">{line.description}</p>
      {line.descriptionBn && <p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-300">{line.descriptionBn}</p>}

      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800"><dt className="text-xs text-slate-500">Length</dt><dd className="mt-1 font-bold">{line.lengthKm ? `${line.lengthKm} km` : "Unconfirmed / Pending official update"}</dd></div>
        <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800"><dt className="text-xs text-slate-500">Stations</dt><dd className="mt-1 font-bold">{line.stationsCount ?? "Unconfirmed / Pending official update"}</dd></div>
        <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800"><dt className="text-xs text-slate-500">Route</dt><dd className="mt-1 text-sm font-semibold">{line.route ?? "Unconfirmed / Pending official update"}</dd></div>
      </dl>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Stations on this line</h2>
        {stations.length > 0 ? (
          <ol className="mt-4 space-y-2">
            {stations.map((s) => (
              <li key={s.id} id={s.id} className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900">
                <span className="grid size-7 place-items-center rounded-full bg-emerald-700 text-xs font-bold text-white">{s.order}</span>
                <span className="flex-1"><span className="font-semibold">{s.name}</span> {s.nameBn && <span className="text-sm text-slate-500">({s.nameBn})</span>}</span>
                <span className="text-xs text-slate-500">{s.status}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-3 rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500 dark:border-slate-700">Detailed station list is Unconfirmed / Pending official update for this corridor.</p>
        )}
      </section>

      <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold">Sources & verification</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {line.sources.map((s) => (
            <li key={s.sourceUrl}><a href={s.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline dark:text-emerald-400">{s.sourceName} ↗</a><span className="block text-xs text-slate-500">Fetched {formatDate(s.fetchedAt)}{s.note ? ` · ${s.note}` : ""}</span></li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-slate-500">Data last reviewed: {formatDate(line.updatedAt)}</p>
      </section>
    </>
  );
}
