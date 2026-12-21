import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { StationExplorer } from "@/components/StationExplorer";
import { STATIONS } from "@/data/stations";
import { SOURCES } from "@/data/sources";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Dhaka Metro Rail Station Explorer",
  description: "Explore Dhaka Metro Rail stations on Google Maps, check station details, and find official fare and schedule updates.",
  path: "/stations",
  keywords: ["Dhaka Metro Rail stations list", "MRT Line 6 stations", "মেট্রোরেল স্টেশন তালিকা"],
});

export default function StationsPage() {
  const url = `${SITE_URL}/stations`;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "Dhaka Metro Rail Station Explorer", description: "Searchable station directory.", url, type: "CollectionPage" }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "Stations", item: url }]),
      ])} />
      <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Station Explorer</h1>
      <p className="mt-2 max-w-2xl text-slate-600 dark:text-slate-300">Browse the published MRT Line 6 station sequence and check status labels. Kamalapur is marked separately because its opening is subject to official updates.</p>
      <section className="mt-8" aria-labelledby="station-map-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="station-map-heading" className="text-xl font-bold text-slate-900 dark:text-white">MRT Line 6 on Google Maps</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Explore metro station locations in Dhaka. Google Maps search results may not include every station.</p>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Dhaka+Metro+Rail+MRT+Line+6+stations"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            Open Google Maps ↗
          </a>
        </div>
        <iframe
          title="Google Maps search for Dhaka Metro Rail MRT Line 6 stations"
          src="https://www.google.com/maps?q=Dhaka+Metro+Rail+MRT+Line+6+stations&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="mt-4 h-[420px] w-full rounded-2xl border border-slate-200 dark:border-slate-800"
        />
      </section>
      <section className="mt-10" aria-labelledby="travel-info-heading">
        <h2 id="travel-info-heading" className="text-xl font-bold text-slate-900 dark:text-white">Fares and train schedule</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          DMTCL’s official service-hours notice lists departures from the two operational terminals, but does not provide verified arrival and departure times for every station. We show only the published terminal times rather than estimate station times.
        </p>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-bold text-slate-900 dark:text-white">Metro fare</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Confirm the fare for your origin and destination through DMTCL’s official channels or at the station.</p>
            <a href="https://dmtcl.gov.bd/" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">DMTCL official website ↗</a>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-bold text-slate-900 dark:text-white">Official terminal departures</h3>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[360px] text-left text-sm">
                <thead className="text-slate-500 dark:text-slate-400">
                  <tr>
                    <th scope="col" className="pb-2 pr-3 font-semibold">Direction</th>
                    <th scope="col" className="pb-2 pr-3 font-semibold">First</th>
                    <th scope="col" className="pb-2 font-semibold">Last</th>
                  </tr>
                </thead>
                <tbody className="text-slate-700 dark:text-slate-200">
                  <tr className="border-t border-slate-200 dark:border-slate-700">
                    <th scope="row" className="py-2 pr-3 font-medium">Uttara North → Motijheel</th>
                    <td className="py-2 pr-3">06:30</td>
                    <td className="py-2">21:30</td>
                  </tr>
                  <tr className="border-t border-slate-200 dark:border-slate-700">
                    <th scope="row" className="py-2 pr-3 font-medium">Motijheel → Uttara North</th>
                    <td className="py-2 pr-3">07:15</td>
                    <td className="py-2">22:10</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              These are terminal departure times, not station-by-station arrival times. Check station displays for current service information.
            </p>
            <a href={SOURCES.dmtclServiceHours.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400">
              DMTCL service-hours notice (16 Oct 2025) ↗
            </a>
          </div>
        </div>
      </section>
      <div className="mt-8"><StationExplorer stations={STATIONS} /></div>
    </div>
  );
}
