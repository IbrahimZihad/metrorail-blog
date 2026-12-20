import Link from "next/link";
import { LanguageToggle } from "./LanguageToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/news", label: "Live News" },
  { href: "/guides", label: "Guides" },
  { href: "/lines", label: "MRT Lines" },
  { href: "/stations", label: "Stations" },
  { href: "/faq", label: "FAQ" },
  { href: "/search", label: "Search" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Metro Rail Bangladesh home">
          <span className="grid size-10 place-items-center rounded-xl bg-emerald-700 text-lg font-black text-white" aria-hidden="true">MR</span>
          <span>
            <span className="block text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50">Metro Rail Bangladesh</span>
            <span className="block text-xs text-slate-500">Dhaka MRT guides & updates</span>
          </span>
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-slate-700 hover:text-emerald-700 hover:underline dark:text-slate-200">
              {l.label}
            </Link>
          ))}
          <LanguageToggle />
          <a href="https://dmtcl.gov.bd/" target="_blank" rel="noopener noreferrer" className="rounded-full bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800">
            DMTCL Official ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
