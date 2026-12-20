import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { FAQS } from "@/data/faq";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Dhaka Metro Rail FAQ: Fares, Passes & Schedules",
  description: "Answers to common Dhaka Metro Rail questions about fares, MRT Pass, Rapid Pass, MRT Line 6 stations, Friday schedules, rules, and official sources.",
  path: "/faq",
  keywords: ["Dhaka Metro Rail FAQ", "MRT Pass registration", "মেট্রোরেল ভাড়ার তালিকা", "মেট্রোরেল সময়সূচী"],
});

export default function FaqPage() {
  const url = `${SITE_URL}/faq`;
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "Dhaka Metro Rail FAQ", description: "Frequently asked questions about Dhaka Metro Rail.", url }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "FAQ", item: url }]),
        faqSchema(FAQS.map((f) => ({ question: f.question, answer: f.answer })), url),
      ])} />
      <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Dhaka Metro Rail FAQ</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">Fares, passes, and timetables change. Answers below avoid unverified numbers and point to official DMTCL channels where confirmation is required.</p>

      <div className="mt-8 space-y-4">
        {FAQS.map((f, i) => (
          <details key={f.question} className="group rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900" open={i === 0}>
            <summary className="cursor-pointer font-bold text-slate-900 dark:text-white">{f.question}</summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{f.answer}</p>
            <p className="mt-3 text-xs text-slate-500">
              Source: <a href={f.source.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline dark:text-emerald-400">{f.source.sourceName} ↗</a> · Fetched {formatDate(f.source.fetchedAt)}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-emerald-50 p-5 text-sm dark:bg-emerald-950/40">
        Need more detail? Read the <Link href="/guides/mrt-rapid-pass-and-ticket-basics" className="font-semibold text-emerald-800 underline dark:text-emerald-300">MRT Pass and ticket basics guide</Link> or browse all <Link href="/guides" className="font-semibold text-emerald-800 underline dark:text-emerald-300">Metro Rail guides</Link>.
      </div>
    </div>
  );
}
