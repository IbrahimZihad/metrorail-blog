import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { GUIDES } from "@/data/guides";
import { STATIONS } from "@/data/stations";
import { MRT_LINES } from "@/data/lines";
import { formatDate } from "@/lib/format";
import { fetchLiveNews } from "@/lib/news";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

// Search results depend on request-time search params.
export const instant = false;

type Props = { searchParams: Promise<{ q?: string | string[] }> };

function readQuery(value?: string | string[]) {
  if (!value) return "";
  return (Array.isArray(value) ? value[0] : value).trim();
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const q = readQuery((await searchParams).q);
  const suffix = q ? ` for "${q.slice(0, 40)}"` : "";
  return buildMetadata({
    title: `Search Metro Rail${suffix}`,
    description: `Search Dhaka Metro Rail guides, MRT lines, stations, and live metro news${q ? ` matching ${q}` : ""}.`,
    path: "/search",
    keywords: q ? [q, "Metro Rail Bangladesh search"] : [],
    noIndex: true,
  });
}

export default async function SearchPage({ searchParams }: Props) {
  const q = readQuery((await searchParams).q);
  const needle = q.toLowerCase();
  const { items: news } = await fetchLiveNews({ limit: 100 });

  const guides = needle ? GUIDES.filter((g) => [g.title, g.titleBn ?? "", g.excerpt, g.body, ...g.tags].join(" ").toLowerCase().includes(needle)) : [];
  const lines = needle ? MRT_LINES.filter((l) => [l.name, l.nameBn ?? "", l.description, l.route ?? ""].join(" ").toLowerCase().includes(needle)) : [];
  const stations = needle ? STATIONS.filter((s) => [s.name, s.nameBn ?? "", s.area ?? "", s.id].join(" ").toLowerCase().includes(needle)) : [];
  const newsMatches = needle ? news.filter((n) => [n.title, n.snippet, n.source].join(" ").toLowerCase().includes(needle)) : [];
  const url = `${SITE_URL}/search`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "Search Metro Rail Bangladesh", description: "Search guides, lines, stations, and news.", url }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "Search", item: url }]),
      ])} />
      <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Search Metro Rail Bangladesh</h1>
      <form action="/search" method="get" className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input name="q" defaultValue={q} placeholder={'Try "MRT Pass", "Motijheel", or "Line 6"'} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm dark:border-slate-700 dark:bg-slate-900" />
        <button type="submit" className="rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800">Search</button>
      </form>

      {!q ? (
        <p className="mt-8 text-slate-600 dark:text-slate-300">Enter a search term to look across guides, MRT lines, stations, and the live news feed.</p>
      ) : (
        <div className="mt-8 space-y-10">
          <ResultSection title="Guides" count={guides.length}>
            {guides.map((g) => <Result key={g.slug} href={`/guides/${g.slug}`} title={g.title} description={g.excerpt} meta={`${g.category} · Updated ${formatDate(g.updatedAt)}`} />)}
          </ResultSection>
          <ResultSection title="MRT lines" count={lines.length}>
            {lines.map((l) => <Result key={l.id} href={`/lines/${l.id}`} title={l.name} description={l.description} meta={l.status} />)}
          </ResultSection>
          <ResultSection title="Stations" count={stations.length}>
            {stations.map((s) => <Result key={s.id} href={`/stations#${s.id}`} title={`${s.name}${s.nameBn ? ` (${s.nameBn})` : ""}`} description={`${s.lineId}${s.area ? ` · ${s.area}` : ""}`} meta={s.status} />)}
          </ResultSection>
          <ResultSection title="Live metro news" count={newsMatches.length}>
            {newsMatches.map((n) => <Result key={n.id} href={`/news/${n.id}`} title={n.title} description={n.snippet} meta={`${n.source} · ${formatDate(n.publishedAt)}`} />)}
          </ResultSection>
          {guides.length + lines.length + stations.length + newsMatches.length === 0 && (
            <p className="rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500 dark:border-slate-700">No matches found. Try a broader keyword such as “metro”, “pass”, or “Uttara”.</p>
          )}
        </div>
      )}
    </div>
  );
}

function ResultSection({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title} <span className="text-sm font-normal text-slate-500">({count})</span></h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

function Result({ href, title, description, meta }: { href: string; title: string; description: string; meta: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <Link href={href} className="font-bold text-emerald-700 hover:underline dark:text-emerald-400">{title}</Link>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{description}</p>
      <p className="mt-2 text-xs text-slate-500">{meta}</p>
    </div>
  );
}
