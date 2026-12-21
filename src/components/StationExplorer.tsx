"use client";

import { useMemo, useState } from "react";
import type { Station } from "@/lib/types";

export function StationExplorer({ stations }: { stations: Station[] }) {
  const [query, setQuery] = useState("");
  const [line, setLine] = useState("all");
  const [status, setStatus] = useState("all");

  const lines = useMemo(() => Array.from(new Set(stations.map((s) => s.lineId))), [stations]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stations.filter((s) => {
      if (line !== "all" && s.lineId !== line) return false;
      if (status !== "all" && s.status !== status) return false;
      if (!q) return true;
      return [s.name, s.nameBn ?? "", s.area ?? "", s.id].some((v) => v.toLowerCase().includes(q));
    });
  }, [stations, query, line, status]);

  return (
    <div>
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:grid-cols-3">
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          Search station
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name, area, or Bengali" className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal dark:border-slate-700 dark:bg-slate-950" />
        </label>
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          Line
          <select value={line} onChange={(e) => setLine(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal dark:border-slate-700 dark:bg-slate-950">
            <option value="all">All lines</option>
            {lines.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          Status
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-normal dark:border-slate-700 dark:bg-slate-950">
            <option value="all">All statuses</option>
            <option value="Operational">Operational</option>
            <option value="Under construction">Under construction</option>
            <option value="Planned">Planned</option>
          </select>
        </label>
      </div>
      <p className="mt-3 text-xs text-slate-500">Showing {filtered.length} of {stations.length} stations</p>
      <ol className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <li key={s.id} id={s.id} className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-3">
              <span className="font-bold text-slate-900 dark:text-white">{s.name}</span>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${s.status === "Operational" ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"}`}>{s.status}</span>
            </div>
            {s.nameBn && <p className="text-sm text-slate-500">{s.nameBn}</p>}
            <p className="mt-2 text-xs text-slate-500">{s.lineId}{s.area ? ` · ${s.area}` : ""}</p>
            {s.notes && <p className="mt-2 text-xs text-slate-500">{s.notes}</p>}
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.name} Metro Station, Dhaka`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                View on Google Maps ↗
              </a>
              {s.sources[0] && (
                <a href={s.sources[0].sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400">Source ↗</a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
