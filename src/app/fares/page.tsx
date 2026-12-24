import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { FareCalculator } from "@/components/FareCalculator";
import { SourceList } from "@/components/SourceList";
import { FARE_MATRIX, FARE_SOURCES, FARE_STATIONS, KAMALAPUR } from "@/data/fares";
import { buildMetadata, metaDescription } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Dhaka Metro Rail Fare Chart & Calculator",
  description: metaDescription("Dhaka Metro Rail MRT Line 6 fare chart from ৳20 to ৳100. Calculate Single Journey Ticket fares between all 16 operational stations, check MRT Pass discounts, concessions, and the official fare PDF."),
  path: "/fares",
  keywords: ["Dhaka Metro Rail fare chart", "Dhaka Metro Rail fare calculator", "MRT Line 6 ticket price", "DTCA fare notification"],
});

export default function FaresPage() {
  const url = `${SITE_URL}/fares`;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "Dhaka Metro Rail Fare Chart & Calculator", description: "Station-by-station MRT Line 6 fares, discounts, and concessions.", url }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "Fares", item: url }]),
      ])} />

      <nav className="text-xs text-slate-500 dark:text-slate-400"><Link href="/">← Home</Link> / Fares</nav>
      <h1 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl">Dhaka Metro Rail Fare Chart</h1>
      <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-400">
        Single Journey Ticket fares on MRT Line 6 range from <strong>৳20 to ৳100</strong>. The fare structure was set by the Dhaka Transport Coordination Authority (DTCA) notification of 8 September 2022 at
        {" "}<strong>৳5 per km</strong>, with a minimum of <strong>৳20</strong> and a maximum of <strong>৳100</strong>. MRT Pass and Rapid Pass holders get <strong>10% off</strong> every journey.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FareCalculator />
        <div className="card overflow-hidden">
          <Image src="/images/uttara-north-platform.jpg" alt="Uttara North metro rail station platform in Dhaka" width={1280} height={720} className="h-48 w-full object-cover" priority />
          <div className="p-4">
            <h2 className="text-sm font-bold text-foreground">MRT Line 6 in service</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Uttara North station platform. Photo: Dead.rabbit, <a href="https://commons.wikimedia.org/wiki/File:Uttara_Uttor_Dhaka_Metro_Rail_Station_platform_3.jpg" target="_blank" rel="noopener noreferrer" className="underline">Wikimedia Commons</a> (CC BY-SA 4.0).
            </p>
          </div>
        </div>
      </div>

      <section className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="card p-5">
          <h2 className="text-lg font-bold text-foreground">Single Journey Ticket</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">৳20–৳100 based on distance. Valid until midnight on the day of purchase; the exit gate retains the card.</p>
        </div>
        <div className="card p-5">
          <h2 className="text-lg font-bold text-foreground">Time limit inside gates</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">A 40-minute limit applies between Uttara North and Agargaon, including travel time. Overstaying costs double the maximum fare for that section.</p>
        </div>
        <div className="card p-5">
          <h2 className="text-lg font-bold text-foreground">Concessions at the ticket office</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Passengers aged 65+ and people with disabilities pay 25% less; children under 3 ft (about 91 cm) with a guardian and war-wounded freedom fighters travel free. No student fare.</p>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="fare-matrix-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="fare-matrix-heading" className="text-2xl font-black tracking-tight text-foreground">Complete station-by-station fare matrix</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Fares in Bangladeshi taka (৳). Rows are origin stations and columns are destinations.</p>
          </div>
          <a href="/files/dhakametrorail-fare-chart.pdf" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">
            Download fare-chart PDF ↗
          </a>
        </div>
        <div className="table-scroll mt-5 rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[900px] border-collapse text-left text-xs">
            <caption className="sr-only">Dhaka Metro Rail MRT Line 6 Single Journey Ticket fare matrix in taka</caption>
            <thead>
              <tr className="bg-surface-muted text-slate-700 dark:text-slate-200">
                <th scope="col" className="sticky left-0 z-10 bg-surface-muted p-3 font-bold">From ↓ / To →</th>
                {FARE_STATIONS.map((s) => (
                  <th key={s.id} scope="col" className="p-3 font-semibold whitespace-nowrap">{s.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FARE_STATIONS.map((row) => (
                <tr key={row.id} className="border-t border-line">
                  <th scope="row" className="sticky left-0 z-10 bg-surface p-3 font-semibold whitespace-nowrap">{row.name}</th>
                  {FARE_STATIONS.map((col) => {
                    const fare = FARE_MATRIX[row.id][col.id];
                    return (
                      <td key={col.id} className={`p-3 ${row.id === col.id ? "text-slate-400" : "text-slate-800 dark:text-slate-200"}`}>
                        {row.id === col.id ? "—" : `৳${fare}`}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          {KAMALAPUR.name} is not open yet; the fare chart published by dhakametrorail.org also lists {KAMALAPUR.name} for when the extension opens. Opening date is <strong>Unconfirmed / Pending official update</strong>.
        </p>
      </section>

      <div className="mt-8">
        <SourceList
          sources={FARE_SOURCES}
          note="Check DMTCL and station notices for any fare revision before travelling. Original fare-chart PDF: dhakametrorail.org/files/fare-chart.pdf."
        />
      </div>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
        Need card instructions? Read the <Link href="/passes" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">MRT Pass &amp; Rapid Pass guide</Link>, or check the <Link href="/timetable" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">train timetable</Link>.
      </p>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Emergency helpline: 16130 (DMTCL).</p>
    </div>
  );
}
