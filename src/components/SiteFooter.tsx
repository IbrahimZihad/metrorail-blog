import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 py-10 text-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-3">
        <div>
          <h2 className="font-bold text-slate-900 dark:text-slate-50">Metro Rail Bangladesh</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Independent commuter information portal. Not affiliated with DMTCL. Always verify service changes on official DMTCL channels.
          </p>
        </div>
        <div>
          <h2 className="font-bold text-slate-900 dark:text-slate-50">Explore</h2>
          <ul className="mt-2 space-y-1 text-slate-600 dark:text-slate-300">
            <li><Link href="/lines">MRT line directory</Link></li>
            <li><Link href="/stations">Station explorer</Link></li>
            <li><Link href="/faq">Fares & passes FAQ</Link></li>
            <li><Link href="/about">Sources & methodology</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-bold text-slate-900 dark:text-slate-50">Attribution</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            News items link to original publishers; we do not republish full articles. Sources and retrieval dates are listed on information pages.
          </p>
        </div>
      </div>
    </footer>
  );
}
