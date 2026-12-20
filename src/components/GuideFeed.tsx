"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { Guide } from "@/lib/types";

export function GuideFeed({ guides }: { guides: Guide[] }) {
  const [category, setCategory] = useState("All");
  const categories = useMemo(() => ["All", ...Array.from(new Set(guides.map((g) => g.category)))], [guides]);
  const filtered = category === "All" ? guides : guides.filter((g) => g.category === category);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter guides by category">
        {categories.map((c) => (
          <button key={c} type="button" onClick={() => setCategory(c)} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${category === c ? "bg-emerald-700 text-white" : "border border-slate-300 text-slate-600 hover:border-emerald-500 dark:border-slate-700 dark:text-slate-300"}`}>
            {c}
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((g) => (
          <article key={g.slug} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">{g.category} · {g.readingTime}</p>
            <h3 className="mt-2 text-base font-bold text-slate-900 dark:text-white"><Link href={`/guides/${g.slug}`} className="hover:underline">{g.title}</Link></h3>
            <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-300">{g.excerpt}</p>
            <p className="mt-4 text-xs text-slate-500">Updated {formatDate(g.updatedAt)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
