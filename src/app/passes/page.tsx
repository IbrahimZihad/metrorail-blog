import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { SourceList } from "@/components/SourceList";
import { PASS_SOURCES } from "@/data/fares";
import { buildMetadata, metaDescription } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, graphSchema, organizationSchema, webPageSchema, websiteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "MRT Pass & Rapid Pass: How to Buy, Recharge and Replace",
  description: metaDescription("Step-by-step Dhaka Metro Rail MRT Pass and Rapid Pass instructions: prices, 10% fare discount, online top-up, balance check, concessions, and lost-card replacement fees from MetroDhaka."),
  path: "/passes",
  keywords: ["MRT Pass Dhaka", "Rapid Pass registration", "MRT Pass lost replacement", "Dhaka Metro Rail online recharge"],
});

const PASS_FAQS = [
  {
    question: "What is to be done in case the ticket is lost?",
    answer: "For a lost MRT Pass, apply for a replacement on the prescribed form at the ticket office. Re-issuing a lost pass costs ৳400 (৳200 security deposit plus ৳200 processing), and the unused balance transfers to the new card automatically. For a registered Rapid Pass, report the loss at once on the 24-hour helpline 02226603745; re-issue costs ৳400 (৳200 deposit plus ৳200 re-issue fee), with the unused balance moved to the new card, collected within 15 days of the voucher. A Single Journey Ticket is single-use and kept by the exit gate, so it cannot be replaced. For a blocked or unreadable MRT Pass, visit the Excess Fare Office (EFO).",
  },
  {
    question: "How much does an MRT Pass or Rapid Pass cost?",
    answer: "An MRT Pass costs ৳500 (৳200 refundable security deposit plus ৳300 travel credit). A Rapid Pass costs ৳400 (৳200 deposit plus ৳200 travel credit). Both give a 10% discount on every metro journey.",
  },
  {
    question: "Can I recharge an MRT Pass online?",
    answer: "Yes. Since 25 November 2025, registered MRT and Rapid Passes can be topped up online with ৳100–৳5,000. The amount is written to the card when you tap it on an Add Value Machine at a station. You can also top up at ticket vending machines (TVMs), the ticket office (TOM), or the Excess Fare Office (EFO).",
  },
];

export default function PassesPage() {
  const url = `${SITE_URL}/passes`;
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <JsonLd data={graphSchema([
        websiteSchema(), organizationSchema(),
        webPageSchema({ name: "MRT Pass & Rapid Pass Guide", description: "How to buy, recharge, and replace Dhaka Metro Rail smart cards.", url }),
        breadcrumbSchema([{ name: "Home", item: SITE_URL }, { name: "Passes", item: url }]),
        faqSchema(PASS_FAQS, url),
      ])} />

      <nav className="text-xs text-slate-500 dark:text-slate-400"><Link href="/">← Home</Link> / Passes</nav>
      <h1 className="mt-4 text-3xl font-black tracking-tight text-foreground sm:text-4xl">MRT Pass &amp; Rapid Pass Guide</h1>
      <p className="mt-3 max-w-3xl text-slate-600 dark:text-slate-400">
        Two smart cards work on Dhaka Metro Rail: the <strong>MRT Pass</strong> issued by DMTCL for metro travel, and the <strong>Rapid Pass</strong> issued by DTCA, which also works on selected buses. Both give a <strong>10% discount</strong> on every metro journey.
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="table-scroll rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-surface-muted text-xs uppercase tracking-wide text-slate-600 dark:text-slate-300">
              <tr><th className="p-4">Feature</th><th className="p-4">MRT Pass (DMTCL)</th><th className="p-4">Rapid Pass (DTCA)</th></tr>
            </thead>
            <tbody className="divide-y divide-line text-slate-700 dark:text-slate-200">
              <tr><th scope="row" className="p-4 font-semibold">Issue price</th><td className="p-4">৳500 = ৳200 deposit + ৳300 credit</td><td className="p-4">৳400 = ৳200 deposit + ৳200 credit</td></tr>
              <tr><th scope="row" className="p-4 font-semibold">Metro discount</th><td className="p-4">10% off every trip</td><td className="p-4">10% off every trip</td></tr>
              <tr><th scope="row" className="p-4 font-semibold">Where it works</th><td className="p-4">MRT Line 6</td><td className="p-4">MRT Line 6 and selected buses</td></tr>
              <tr><th scope="row" className="p-4 font-semibold">Validity &amp; limit</th><td className="p-4">10 years; maximum balance ৳10,000</td><td className="p-4">No fixed expiry</td></tr>
              <tr><th scope="row" className="p-4 font-semibold">Eligibility</th><td className="p-4">Any passenger</td><td className="p-4">Bangladeshi citizens with NID</td></tr>
              <tr><th scope="row" className="p-4 font-semibold">Lost card re-issue</th><td className="p-4">৳400 (৳200 deposit + ৳200 processing)</td><td className="p-4">৳400 (৳200 deposit + ৳200 re-issue fee); unused balance transferred</td></tr>
              <tr><th scope="row" className="p-4 font-semibold">Damaged card</th><td className="p-4">৳200</td><td className="p-4">Confirm at the ticket office</td></tr>
              <tr><th scope="row" className="p-4 font-semibold">Refund</th><td className="p-4">Deposit refundable minus ৳50</td><td className="p-4">Registered cards only, via official channels</td></tr>
            </tbody>
          </table>
        </div>
        <div className="card overflow-hidden">
          <Image src="/images/agargaon-platform.jpg" alt="Agargaon metro rail station platform in Dhaka" width={960} height={641} className="h-48 w-full object-cover" />
          <div className="p-4">
            <h2 className="text-sm font-bold text-foreground">Tap in, tap out</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Agargaon station platform. Photo: Frameofashik, <a href="https://commons.wikimedia.org/wiki/File:Agargaon_Metro_Rail_Station_Platform_01.jpg" target="_blank" rel="noopener noreferrer" className="underline">Wikimedia Commons</a> (CC BY-SA 4.0).
            </p>
          </div>
        </div>
      </div>

      <section className="mt-10 grid gap-5 md:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-xl font-bold text-foreground">How to buy an MRT Pass</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-400">
            <li>Visit the ticket office (TOM) at any MRT Line 6 station.</li>
            <li>Fill in the registration form; carry your National ID or passport if requested.</li>
            <li>Pay ৳500: ৳200 is a refundable security deposit and ৳300 is ready-to-use travel credit.</li>
            <li>Tap the card at the entry gate and again at the exit gate; the discounted fare is deducted automatically.</li>
          </ol>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Reference guide: <a href="/files/dhakametrorail-mrt-pass.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">MRT Pass PDF from dhakametrorail.org ↗</a>
          </p>
        </div>
        <div className="card p-6">
          <h2 className="text-xl font-bold text-foreground">How to buy a Rapid Pass</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-400">
            <li>Buy the card (৳400) at station ticket counters or Dutch-Bangla Bank Rapid Pass booths inside all 16 operational stations.</li>
            <li>Register the card on the Rapid Pass website or app; only a registered card can be refunded or re-issued with its balance.</li>
            <li>Tap in and tap out on every metro trip to receive the 10% discount.</li>
          </ol>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Registration is required before reporting a lost Rapid Pass.
          </p>
        </div>
      </section>

      <section className="mt-10 card p-6">
        <h2 className="text-xl font-bold text-foreground">Recharge, balance check &amp; lost cards</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-3 text-sm text-slate-600 dark:text-slate-400">
          <div>
            <h3 className="font-bold text-foreground">Recharge options</h3>
            <p className="mt-2">Top up at ticket vending machines (TVMs), the ticket office (TOM), or the Excess Fare Office (EFO). Online top-up (৳100–৳5,000) has been available since 25 November 2025 for registered cards; tap on an Add Value Machine at the station to write the value to your card.</p>
          </div>
          <div>
            <h3 className="font-bold text-foreground">Checking your balance</h3>
            <p className="mt-2">There is no public online balance check. View the balance on the gate display, at a TVM, or at the ticket office.</p>
          </div>
          <div>
            <h3 className="font-bold text-foreground">Lost or damaged card</h3>
            <p className="mt-2">Apply at the ticket office with the prescribed form. A lost MRT Pass costs ৳400 to re-issue; a damaged pass costs ৳200. For a registered Rapid Pass, call the 24-hour helpline <strong>02226603745</strong> and collect the replacement within 15 days of the voucher. Unused balances transfer to the new card. For a blocked or unreadable MRT Pass, visit the EFO.</p>
          </div>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="lost-ticket-heading">
        <h2 id="lost-ticket-heading" className="text-2xl font-black tracking-tight text-foreground">FAQ: what if the ticket is lost?</h2>
        <div className="mt-4 space-y-3">
          {PASS_FAQS.map((f) => (
            <details key={f.question} className="group card p-5" open={f.question.startsWith("What is to be done")}>
              <summary className="cursor-pointer font-bold text-foreground">{f.question}</summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-8">
        <SourceList sources={PASS_SOURCES} note="Card fees and recharge rules can change; confirm current terms at the station ticket office or on DMTCL/DTCA notices." />
      </div>
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">Next: <Link href="/fares" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">view the complete fare chart</Link> or <Link href="/timetable" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">check the train schedule</Link>.</p>
    </div>
  );
}
