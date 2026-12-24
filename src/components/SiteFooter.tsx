import Image from "next/image";
import Link from "next/link";
import { SourceLogo } from "./SourceLogo";
import { SOURCE_BRANDS } from "@/data/source-logos";
import { SITE_NAME } from "@/lib/site";

const featuredBrands = [
  "DMTCL", "DTCA", "Wikipedia", "Dhaka Metro Rail Guide", "MetroDhaka",
  "The Daily Star", "Dhaka Tribune", "Prothom Alo", "New Age", "bdnews24.com",
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-surface-muted/60 py-10 text-sm">
      <div className="mx-auto max-w-6xl space-y-8 px-4">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <Image src="/logo.png" alt="" width={36} height={36} className="size-9 rounded-lg object-contain" aria-hidden="true" />
              <h2 className="font-bold text-foreground">{SITE_NAME}</h2>
            </div>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Independent commuter information portal for Dhaka Metro Rail. Not affiliated with DMTCL. Always verify service changes on official DMTCL channels.
            </p>
          </div>
          <div>
            <h2 className="font-bold text-foreground">Explore</h2>
            <ul className="mt-2 space-y-1 text-slate-600 dark:text-slate-400">
              <li><Link href="/fares" className="hover:text-emerald-700 dark:hover:text-emerald-400">Fare chart &amp; calculator</Link></li>
              <li><Link href="/passes" className="hover:text-emerald-700 dark:hover:text-emerald-400">MRT &amp; Rapid Pass</Link></li>
              <li><Link href="/timetable" className="hover:text-emerald-700 dark:hover:text-emerald-400">Timetable</Link></li>
              <li><Link href="/map" className="hover:text-emerald-700 dark:hover:text-emerald-400">MRT network map</Link></li>
              <li><Link href="/lines" className="hover:text-emerald-700 dark:hover:text-emerald-400">MRT line directory</Link></li>
              <li><Link href="/stations" className="hover:text-emerald-700 dark:hover:text-emerald-400">Station explorer</Link></li>
              <li><Link href="/faq" className="hover:text-emerald-700 dark:hover:text-emerald-400">FAQ</Link></li>
              <li><Link href="/about" className="hover:text-emerald-700 dark:hover:text-emerald-400">Sources &amp; methodology</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="font-bold text-foreground">Attribution</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              News items link to original publishers; we do not republish full articles. Sources and retrieval dates are listed on information pages.
            </p>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Emergency helpline: 16130 (DMTCL).
            </p>
          </div>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Information sources &amp; news publishers</h2>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {featuredBrands.map((name) => {
              const brand = SOURCE_BRANDS.find((b) => b.name === name);
              return brand ? <SourceLogo key={name} name={brand.name} logo={brand.logo} size={20} /> : null;
            })}
            <Link href="/about" className="ml-1 text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400">All sources →</Link>
          </div>
        </div>
        <p className="border-t border-line pt-5 text-xs text-slate-500 dark:text-slate-400">
          © {SITE_NAME}. Reference content is cited to its original sources; site icons and publisher logos remain the property of their respective owners.
        </p>
      </div>
    </footer>
  );
}
