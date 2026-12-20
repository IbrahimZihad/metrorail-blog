import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SOURCES } from "@/data/sources";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About, Sources & Methodology",
  description: "How Metro Rail Bangladesh gathers Dhaka Metro Rail information, cites sources, labels unconfirmed data, and handles news attribution.",
  path: "/about",
  keywords: ["Metro Rail Bangladesh sources", "DMTCL source verification", "Dhaka Metro Rail methodology"],
});

const UNCONFIRMED = [
  "Exact current fare chart and concession amounts",
  "Current first/last train times and Friday/holiday timetable",
  "Kamalapur station opening timeline",
  "Final alignment, station list, and delivery dates for planned MRT corridors",
  "Contract values and construction progress percentages not backed by a current official notice",
];

export default function AboutPage() {
  const url = `${SITE_URL}/about`;
  const sourceList = Object.values(SOURCES);
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "About Metro Rail Bangladesh", description: "Sources, methodology, and attribution policy.", url }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "About", item: url }]),
      ])} />
      <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">About, Sources & Methodology</h1>
      <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">Metro Rail Bangladesh is an independent commuter information portal. We organise public information about Dhaka Metro Rail, DMTCL, MRT lines, stations, fares, passes, and service updates.</p>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">How we handle facts</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>Each guide, line, station, and FAQ answer includes source links with retrieval dates.</li>
          <li>Numbers are only presented as current facts when supported by the cited source.</li>
          <li>Anything not verified against a current official notice is labelled <strong>Unconfirmed / Pending official update</strong>.</li>
          <li>Live news is aggregated from publisher feeds and search RSS. We show title, publisher, timestamp, snippet, and a link to the original article. We do not reproduce full articles.</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Sources used for seeded reference data</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900"><tr><th className="p-3">Source</th><th className="p-3">URL</th><th className="p-3">Fetched</th></tr></thead>
            <tbody>
              {sourceList.map((s) => (
                <tr key={s.sourceUrl} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="p-3 font-semibold">{s.sourceName}</td>
                  <td className="p-3 break-all"><a href={s.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline dark:text-emerald-400">{s.sourceUrl} ↗</a></td>
                  <td className="p-3 text-slate-500">{formatDate(s.fetchedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Currently unconfirmed data points</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
          {UNCONFIRMED.map((u) => <li key={u}>{u}</li>)}
        </ul>
      </section>

      <section className="mt-10 rounded-2xl bg-amber-50 p-5 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
        <h2 className="font-bold">Official verification</h2>
        <p className="mt-2">For travel decisions, confirm service changes with <a href="https://dmtcl.gov.bd/" target="_blank" rel="noopener noreferrer" className="font-semibold underline">DMTCL</a> and station notices. Browse our <Link href="/guides" className="font-semibold underline">guides</Link> for practical context.</p>
      </section>
    </div>
  );
}
