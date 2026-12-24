import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SourceList } from "@/components/SourceList";
import { INTERVAL_BANDS, SCHEDULE_BY_DAY, SCHEDULE_SOURCES } from "@/data/fares";
import { buildMetadata, metaDescription } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Dhaka Metro Rail Timetable: First & Last Trains",
  description: metaDescription("MRT Line 6 timetable for Sunday to Saturday: first and last trains from Uttara North and Motijheel, Friday hours, peak 5-minute intervals, and the official Dhaka Metro timetable PDF."),
  path: "/timetable",
  keywords: ["Dhaka Metro Rail timetable", "MRT Line 6 schedule", "Dhaka Metro Rail Friday timetable", "DMTCL service hours"],
});

type DayKey = "sundayToThursday" | "friday" | "saturday";
const dayGroups: { key: DayKey; label: string }[] = [
  { key: "sundayToThursday", label: "Sunday – Thursday" },
  { key: "friday", label: "Friday" },
  { key: "saturday", label: "Saturday" },
];

export default function TimetablePage() {
  const url = `${SITE_URL}/timetable`;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "Dhaka Metro Rail Timetable", description: "MRT Line 6 operating hours and train interval bands.", url }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "Timetable", item: url }]),
      ])} />

      <nav className="text-xs text-slate-500 dark:text-slate-400"><Link href="/">← Home</Link> / Timetable</nav>
      <h1 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl">Dhaka Metro Rail Timetable</h1>
      <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-400">
        MRT Line 6 operates from <strong>Uttara North</strong> to <strong>Motijheel</strong> seven days a week. Published first and last departures and interval bands are listed below. DMTCL publishes terminal departure times rather than station-by-station clock times, so check station displays for exact arrivals.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="table-scroll rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-surface-muted text-xs uppercase tracking-wide text-slate-600 dark:text-slate-300">
              <tr><th className="p-4">Day</th><th className="p-4">First (Uttara North / Motijheel)</th><th className="p-4">Last (Uttara North / Motijheel)</th><th className="p-4">Notes</th></tr>
            </thead>
            <tbody className="divide-y divide-line text-slate-700 dark:text-slate-200">
              {SCHEDULE_BY_DAY.map((row) => (
                <tr key={row.day}>
                  <th scope="row" className="p-4 font-semibold">{row.day}</th>
                  <td className="p-4">{row.first}</td>
                  <td className="p-4">{row.last}</td>
                  <td className="p-4 text-xs text-slate-500 dark:text-slate-400">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card overflow-hidden">
          <Image src="/images/dhaka-metro-train.jpg" alt="Dhaka Metro Rail train near Uttara" width={960} height={540} className="h-48 w-full object-cover" />
          <div className="p-4">
            <h2 className="text-sm font-bold text-foreground">Service hours</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              MRT Line 6 train near Uttara. Photo: Dead.rabbit, <a href="https://commons.wikimedia.org/wiki/File:Dhaka_Metro_Rail_near_Uttor_Uttara.jpg" target="_blank" rel="noopener noreferrer" className="underline">Wikimedia Commons</a> (CC BY-SA 4.0).
            </p>
          </div>
        </div>
      </div>

      <section className="mt-10" aria-labelledby="interval-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="interval-heading" className="text-2xl font-black tracking-tight text-foreground">Train interval bands</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Intervals range from 5 to 20 minutes; trains run most frequently during peak commuting hours.</p>
          </div>
          <a href="https://metrodhaka.com/wp-content/uploads/2026/06/dhaka-timetable.pdf" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">
            Official timetable PDF (MetroDhaka) ↗
          </a>
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-3">
          {dayGroups.map((group) => (
            <div key={group.key} className="card p-5">
              <h3 className="text-lg font-bold text-foreground">{group.label}</h3>
              {Object.entries(INTERVAL_BANDS[group.key]).map(([direction, bands]) => (
                <div key={direction} className="mt-4">
                  <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">{direction}</p>
                  <table className="mt-2 w-full text-left text-xs">
                    <tbody className="divide-y divide-line text-slate-600 dark:text-slate-400">
                      {bands.map(([window, interval]) => (
                        <tr key={window}><td className="py-1.5 pr-2">{window}</td><td className="py-1.5 text-right font-semibold text-foreground">{interval}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8">
        <SourceList sources={SCHEDULE_SOURCES} note="Timetables may change on holidays, during maintenance, or for special events. Confirm with station notices or DMTCL before travelling. Station-by-station arrival times are not published." />
      </div>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
        Check the <Link href="/fares" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">fare chart</Link> and <Link href="/passes" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">MRT Pass guide</Link> to plan your trip.
      </p>
    </div>
  );
}
