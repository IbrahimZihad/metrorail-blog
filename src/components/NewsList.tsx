"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { SourceLogo } from "./SourceLogo";
import { formatDateTime } from "@/lib/format";
import type { NewsItem } from "@/lib/types";

const PAGE_SIZE = 12;

export function NewsList({ items, fetchedAt, stale }: { items: NewsItem[]; fetchedAt: string; stale: boolean }) {
  const [lang, setLang] = useState<"all" | "en" | "bn">("all");
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("all");
  const [page, setPage] = useState(1);

  const sources = useMemo(() => Array.from(new Set(items.map((i) => i.source))).sort(), [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      if (lang !== "all" && i.language !== lang) return false;
      if (source !== "all" && i.source !== source) return false;
      if (!q) return true;
      return [i.title, i.snippet, i.source].join(" ").toLowerCase().includes(q);
    });
  }, [items, lang, source, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  const safePage = Math.min(page, totalPages);

  function changeLang(value: "all" | "en" | "bn") {
    setLang(value);
    setPage(1);
  }

  function changeSource(value: string) {
    setSource(value);
    setPage(1);
  }

  function changeQuery(value: string) {
    setQuery(value);
    setPage(1);
  }
  const start = (safePage - 1) * PAGE_SIZE;
  const visible = filtered.slice(start, start + PAGE_SIZE);

  function pageNumbers(): (number | "…")[] {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages: (number | "…")[] = [1];
    if (safePage > 3) pages.push("…");
    for (let p = Math.max(2, safePage - 1); p <= Math.min(totalPages - 1, safePage + 1); p++) pages.push(p);
    if (safePage < totalPages - 2) pages.push("…");
    pages.push(totalPages);
    return pages;
  }

  return (
    <div>
      <div className="grid gap-3 rounded-2xl border border-line bg-surface p-4 sm:grid-cols-[1fr_160px_200px]">
        <input
          value={query}
          onChange={(e) => changeQuery(e.target.value)}
          placeholder="Filter headlines..."
          aria-label="Filter headlines"
          className="field w-full"
        />
        <select value={lang} onChange={(e) => changeLang(e.target.value as "all" | "en" | "bn")} aria-label="Filter by language" className="field">
          <option value="all">All languages</option>
          <option value="en">English</option>
          <option value="bn">বাংলা</option>
        </select>
        <select value={source} onChange={(e) => changeSource(e.target.value)} aria-label="Filter by publisher" className="field">
          <option value="all">All publishers</option>
          {sources.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
        Showing {filtered.length === 0 ? 0 : start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)} of {filtered.length} headlines · Feed fetched {formatDateTime(fetchedAt)}{stale ? " · serving cached/stale data" : ""}
      </p>

      <ul className="mt-5 space-y-3">
        {visible.map((item) => (
          <li key={item.id} className="card card-hover p-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <SourceLogo name={item.source} size={18} />
              <span className="font-semibold text-slate-700 dark:text-slate-200">{item.source}</span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-bold uppercase text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">{item.language}</span>
              <span>· {formatDateTime(item.publishedAt)}</span>
            </div>
            <h2 className="mt-3 text-lg font-bold text-foreground"><Link href={`/news/${item.id}`} className="hover:text-emerald-700 hover:underline dark:hover:text-emerald-400">{item.title}</Link></h2>
            {item.snippet && <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-400">{item.snippet}</p>}
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Read at publisher ↗</a>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p className="mt-6 rounded-xl border border-dashed border-line p-6 text-sm text-slate-500 dark:text-slate-400">No headlines match those filters.</p>
      )}

      {totalPages > 1 && (
        <nav aria-label="News pagination" className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => { setPage(Math.max(1, safePage - 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            disabled={safePage === 1}
            className="field font-semibold disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Previous
          </button>
          {pageNumbers().map((p, i) => p === "…" ? (
            <span key={`ellipsis-${i}`} className="px-2 text-slate-500">…</span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              aria-current={p === safePage ? "page" : undefined}
              className={`size-9 rounded-lg border text-sm font-semibold transition ${
                p === safePage
                  ? "border-emerald-600 bg-emerald-700 text-white"
                  : "border-line bg-surface text-slate-700 hover:border-emerald-500 dark:text-slate-200"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            type="button"
            onClick={() => { setPage(Math.min(totalPages, safePage + 1)); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            disabled={safePage === totalPages}
            className="field font-semibold disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next →
          </button>
        </nav>
      )}
    </div>
  );
}
