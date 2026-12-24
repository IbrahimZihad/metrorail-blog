import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SourceLogo } from "@/components/SourceLogo";
import { SOURCES } from "@/data/sources";
import { formatDate } from "@/lib/format";
import { buildMetadata, metaDescription } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { SourceRef } from "@/lib/types";

export const metadata: Metadata = buildMetadata({
  title: "About, Sources & Methodology",
  description: metaDescription(`How ${SITE_NAME} gathers Dhaka Metro Rail fares, MRT and Rapid Pass rules, timetables, MRT line routes, and news, cites sources with logos, and labels unconfirmed data.`),
  path: "/about",
  keywords: ["Dhaka Metro Blog sources", "DMTCL source verification", "Dhaka Metro Rail methodology"],
});

const UNCONFIRMED = [
  "Kamalapur station opening timeline for MRT Line 6",
  "Station-by-station clock arrival and departure times (DMTCL publishes terminal departures and interval bands only)",
  "Final alignment, station list, and delivery dates for planned MRT corridors",
  "Contract values and construction progress percentages not backed by a current official notice",
  "Holiday and special-event service changes not yet announced by DMTCL",
];

const IMAGE_CREDITS = [
  { title: "Dhaka MRT Network (en) map", author: "Tanvir Anjum Adib", file: "File:Dhaka_MRT_Network_(en).svg", used: "Network map and line routes" },
  { title: "Uttara Uttor Dhaka Metro Rail Station platform 3", author: "Dead.rabbit", file: "File:Uttara_Uttor_Dhaka_Metro_Rail_Station_platform_3.jpg", used: "Fare chart page" },
  { title: "Agargaon Metro Rail Station Platform 01", author: "Frameofashik", file: "File:Agargaon_Metro_Rail_Station_Platform_01.jpg", used: "Passes page" },
  { title: "Dhaka Metro Rail near Uttor Uttara", author: "Dead.rabbit", file: "File:Dhaka_Metro_Rail_near_Uttor_Uttara.jpg", used: "Timetable page" },
  { title: "Metro Rail Station at Uttara Center in Dhaka, Bangladesh", author: "Serajus Salekin Himel", file: "File:Metro_Rail_Station_at_Uttara_Center_in_Dhaka,_Bangladesh.jpg", used: "Home page" },
];

export default function AboutPage() {
  const url = `${SITE_URL}/about`;
  const sourceList: SourceRef[] = Object.values(SOURCES);
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: `About ${SITE_NAME}`, description: "Sources, methodology, and attribution policy.", url }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "About", item: url }]),
      ])} />
      <h1 className="text-3xl font-black tracking-tight text-foreground">About, Sources &amp; Methodology</h1>
      <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
        {SITE_NAME} is an independent commuter information portal. We organise public information about Dhaka Metro Rail, DMTCL, MRT lines, stations, fares, passes, timetables, and service updates, with source logos and retrieval dates shown on every reference page.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-foreground">How we handle facts</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-400">
          <li>Each guide, line, station, fare, pass, timetable, and FAQ answer includes source links with retrieval dates.</li>
          <li>Fares are taken from <a href="https://dhakametrorail.org/fares/" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">dhakametrorail.org/fares/</a>; MRT Pass, Rapid Pass and schedule instructions are taken from <a href="https://metrodhaka.com/fares-and-tickets/" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">metrodhaka.com/fares-and-tickets/</a>, <a href="https://metrodhaka.com/mrt-pass/" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">metrodhaka.com/mrt-pass/</a> and <a href="https://metrodhaka.com/schedule/" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">metrodhaka.com/schedule/</a>.</li>
          <li>Numbers are only presented as current facts when supported by the cited source.</li>
          <li>Anything not verified against a current official notice is labelled <strong>Unconfirmed / Pending official update</strong>.</li>
          <li>Live news is aggregated from Google News RSS (English and Bangla) and optional News API fallback. We show title, publisher logo, timestamp, snippet, and a link to the original article. We do not reproduce full articles.</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-foreground">Sources used for reference data</h2>
        <div className="table-scroll mt-4 rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-surface-muted text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <tr><th className="p-3">Source</th><th className="p-3">URL</th><th className="p-3">Fetched</th></tr>
            </thead>
            <tbody>
              {sourceList.map((s) => (
                <tr key={s.sourceUrl} className="border-t border-line">
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <SourceLogo name={s.sourceName} url={s.sourceUrl} logo={s.logo} size={18} />
                      <span className="font-semibold text-foreground">{s.sourceName}</span>
                    </div>
                    {s.note && <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">{s.note}</span>}
                  </td>
                  <td className="p-3 break-all"><a href={s.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline dark:text-emerald-400">{s.sourceUrl} ↗</a></td>
                  <td className="p-3 text-slate-500 dark:text-slate-400">{formatDate(s.fetchedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-foreground">Image credits</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Photos and the network map are used from Wikimedia Commons under the CC BY-SA 4.0 licence.</p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-400">
          {IMAGE_CREDITS.map((img) => (
            <li key={img.file}>
              <a href={`https://commons.wikimedia.org/wiki/${encodeURIComponent(img.file).replace(/%3A/g, ":")}`} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">{img.title}</a>
              {" "}by {img.author} — {img.used}.
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-bold text-foreground">Currently unconfirmed data points</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-400">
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
