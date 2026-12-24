import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SourceLogo } from "@/components/SourceLogo";
import { FAQS } from "@/data/faq";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Dhaka Metro Rail FAQ: Fares, Passes & Schedules",
  description: "Answers to common Dhaka Metro Rail questions about fares, MRT Pass, Rapid Pass, lost tickets and cards, MRT Line 6 stations, Friday schedules, rules, and official sources.",
  path: "/faq",
  keywords: ["Dhaka Metro Rail FAQ", "MRT Pass registration", "ticket lost metro rail", "মেট্রোরেল টিকিট হারালে"],
});

export default function FaqPage() {
  const url = `${SITE_URL}/faq`;
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "Dhaka Metro Rail FAQ", description: "Frequently asked questions about Dhaka Metro Rail fares, passes, and schedules.", url }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "FAQ", item: url }]),
        faqSchema(FAQS.map((f) => ({ question: f.question, answer: f.answer })), url),
      ])} />
      <h1 className="text-3xl font-black tracking-tight text-foreground">Dhaka Metro Rail FAQ</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">Fares, passes, and timetables change. Answers are cited to their sources and avoid unverified numbers; official DMTCL channels govern travel decisions.</p>

      <div className="mt-8 space-y-4">
        {FAQS.map((f, i) => (
          <details key={f.question} className="card p-5" open={i === 0}>
            <summary className="cursor-pointer font-bold text-foreground">{f.question}</summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.answer}</p>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              Source: <SourceLogo name={f.source.sourceName} url={f.source.sourceUrl} logo={f.source.logo} size={16} />
              <a href={f.source.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">{f.source.sourceName} ↗</a>
              <span>· Fetched {formatDate(f.source.fetchedAt)}</span>
            </p>
          </details>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-emerald-50 p-5 text-sm dark:bg-emerald-950/40">
        Need more detail? Read the <Link href="/passes" className="font-semibold text-emerald-800 underline dark:text-emerald-300">MRT &amp; Rapid Pass guide</Link>, the <Link href="/fares" className="font-semibold text-emerald-800 underline dark:text-emerald-300">fare chart</Link>, the <Link href="/timetable" className="font-semibold text-emerald-800 underline dark:text-emerald-300">timetable</Link>, or browse all <Link href="/guides" className="font-semibold text-emerald-800 underline dark:text-emerald-300">Metro Rail guides</Link>.
      </div>
    </div>
  );
}
