"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";
import { SITE_NAME } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/news", label: "Live News" },
  { href: "/fares", label: "Fares" },
  { href: "/passes", label: "Passes" },
  { href: "/timetable", label: "Timetable" },
  { href: "/map", label: "Route Map" },
  { href: "/guides", label: "Guides" },
  { href: "/lines", label: "MRT Lines" },
  { href: "/stations", label: "Stations" },
  { href: "/faq", label: "FAQ" },
  { href: "/search", label: "Search" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string) {
    return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label={`${SITE_NAME} home`} onClick={() => setOpen(false)}>
          <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-700 to-teal-600 text-white shadow-sm" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="3" width="16" height="14" rx="3" /><path d="M4 11h16M8 21l2-4m6 4-2-4M8.5 14.5h.01M15.5 14.5h.01" />
            </svg>
          </span>
          <span>
            <span className="block text-base font-extrabold tracking-tight text-slate-900 dark:text-white">{SITE_NAME}</span>
            <span className="block text-[11px] text-slate-500 dark:text-slate-400">Dhaka MRT · Fares · Routes · News</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-x-3 gap-y-1 text-[13px] font-medium xl:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`rounded-full px-2 py-1 transition ${
                isActive(l.href)
                  ? "bg-emerald-100 font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "text-slate-700 hover:bg-slate-100 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-emerald-400"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            className="grid size-8 place-items-center rounded-full border border-slate-300 text-slate-700 dark:border-slate-700 dark:text-slate-200 xl:hidden"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="border-t border-line bg-surface px-4 py-3 xl:hidden">
          <div className="grid grid-cols-2 gap-2 text-sm font-medium sm:grid-cols-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`rounded-lg px-3 py-2 transition ${
                  isActive(l.href)
                    ? "bg-emerald-100 font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                    : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
