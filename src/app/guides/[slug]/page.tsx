import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { getGuideBySlug, GUIDES } from "@/data/guides";
import { formatDate } from "@/lib/format";
import { extractToc, renderMarkdown } from "@/lib/markdown";
import { buildMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema, faqSchema } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return buildMetadata({ title: "Guide not found", description: "This metro rail guide was not found.", path: `/guides/${slug}` });
  return buildMetadata({
    title: guide.title,
    description: guide.excerpt,
    path: `/guides/${slug}`,
    keywords: guide.tags,
    type: "article",
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
    section: guide.category,
    tags: guide.tags,
    locale: guide.language,
  });
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();
  const html = await renderMarkdown(guide.body);
  const toc = extractToc(guide.body);
  const url = `https://metrorail-blog.vercel.app/guides/${slug}`;
  const related = GUIDES.filter((g) => g.slug !== slug && g.tags.some((t) => guide.tags.includes(t))).slice(0, 3);
  const faqs = slug === "mrt-rapid-pass-and-ticket-basics"
    ? [
        { question: "Can I use a single journey ticket on Dhaka Metro Rail?", answer: "Single journey tickets are reported in public coverage; availability and rules should be confirmed with a current DMTCL notice before travel." },
        { question: "How do I recharge an MRT/Rapid Pass?", answer: "Use official DMTCL channels and station facilities. Exact recharge methods and locations should be confirmed on DMTCL's current notices." },
        { question: "Are fare discounts available for students or seniors?", answer: "Discount eligibility is reported in public sources, but amounts and document requirements are Unconfirmed / Pending official update. Verify with DMTCL." },
      ]
    : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: guide.title, description: guide.excerpt, url, type: "WebPage", datePublished: guide.publishedAt, dateModified: guide.updatedAt, inLanguage: guide.language }),
        breadcrumbSchema([{ name: "Home", item: "https://metrorail-blog.vercel.app" }, { name: "Guides", item: "https://metrorail-blog.vercel.app/guides" }, { name: guide.title, item: url }]),
        articleSchema(guide, url),
        ...(faqs.length ? [faqSchema(faqs, url)] : []),
      ])} />
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article className="min-w-0">
          <nav className="text-xs text-slate-500"><Link href="/guides">← All guides</Link></nav>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">{guide.category} · {guide.readingTime}</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white">{guide.title}</h1>
          <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">{guide.excerpt}</p>
          <p className="mt-3 text-xs text-slate-500">Published {formatDate(guide.publishedAt)} · Updated {formatDate(guide.updatedAt)}</p>

          <div className="prose prose-slate mt-8 max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-a:text-emerald-700 prose-table:w-full prose-table:text-sm" dangerouslySetInnerHTML={{ __html: html }} />

          <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Sources & verification</h2>
            <ul className="mt-3 space-y-3 text-sm">
              {guide.sources.map((s) => (
                <li key={s.sourceUrl}>
                  <a href={s.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline dark:text-emerald-400">{s.sourceName} ↗</a>
                  <span className="block text-xs text-slate-500">Fetched {formatDate(s.fetchedAt)}{s.note ? ` · ${s.note}` : ""}</span>
                </li>
              ))}
            </ul>
          </section>

          {related.length > 0 && (
            <section className="mt-10">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">Related guides</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {related.map((r) => <Link key={r.slug} href={`/guides/${r.slug}`} className="rounded-xl border border-slate-200 p-4 text-sm font-semibold hover:border-emerald-500 dark:border-slate-800">{r.title}</Link>)}
              </div>
            </section>
          )}
        </article>

        {toc.length > 0 && (
          <aside className="order-first lg:order-last">
            <div className="sticky top-6 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">On this page</h2>
              <nav className="mt-3 space-y-2 text-sm" aria-label="Table of contents">
                {toc.map((entry) => (
                  <a key={entry.id} href={`#${entry.id}`} className={`block text-slate-600 hover:text-emerald-700 dark:text-slate-300 ${entry.depth > 3 ? "pl-3 text-xs" : ""}`}>{entry.text}</a>
                ))}
              </nav>
              <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-slate-800">
                <p className="font-semibold text-slate-700 dark:text-slate-200">MRT line tags</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {guide.tags.map((t) => <span key={t} className="rounded-full bg-emerald-50 px-2 py-1 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">{t}</span>)}
                </div>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
