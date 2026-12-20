import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { StationExplorer } from "@/components/StationExplorer";
import { STATIONS } from "@/data/stations";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Dhaka Metro Rail Station Explorer",
  description: "Search and filter Dhaka Metro Rail stations by name, Bengali name, area, MRT line, and operational status, with source links.",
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
      <div className="mt-8"><StationExplorer stations={STATIONS} /></div>
    </div>
  );
}
