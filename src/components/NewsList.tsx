"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatDateTime } from "@/lib/format";
import type { NewsItem } from "@/lib/types";

export function NewsList({ items, fetchedAt, stale }: { items: NewsItem[]; fetchedAt: string; stale: boolean }) {
  const [lang, setLang] = useState<"all" | "en" | "bn">("all");
  const [query, setQuery] = useState("");

  const sources = useMemo(() => Array.from(new Set(items.map((i) => i.source))).sort(), [items]);
  const [source, setSource] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((i) => {
      if (lang !== "all" && i.language !== lang) return false;
      if (source !== "all" && i.source !== source) return false;
      if (!q) return true;
      return [i.title, i.snippet, i.source].join(" ").toLowerCase().includes(q);
    });
  }, [items, lang, source, query]);

  return (
    <div>
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-[1fr_160px_200px]">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter headlines..." className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950" />
        <select value={lang} onChange={(e) => setLang(e.target.value as "all" | "en" | "bn")} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">
          <option value="all">All languages</option><option value="en">English</option><option value="bn">বাংলা</option>
        </select>
        <select value={source} onChange={(e) => setSource(e.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950">
          <option value="all">All publishers</option>
          {sources.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <p className="mt-3 text-xs text-slate-500">Showing {filtered.length} headlines · Feed fetched {formatDateTime(fetchedAt)}{stale ? " · serving cached/stale data" : ""}</p>

      <ul className="mt-5 space-y-3">
        {filtered.map((item) => (
          <li key={item.id} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-bold uppercase text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">{item.language}</span>
              <span className="font-semibold text-slate-700 dark:text-slate-200">{item.source}</span>
              <span>· {formatDateTime(item.publishedAt)}</span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-white"><Link href={`/news/${item.id}`} className="hover:underline">{item.title}</Link></h2>
            {item.snippet && <p className="mt-2 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{item.snippet}</p>}
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Read at publisher ↗</a>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && <p className="mt-6 rounded-xl border border-dashed border-slate-300 p-6 text-sm text-slate-500 dark:border-slate-700">No headlines match those filters.</p>}
    </div>
  );
}
