"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FARE_MATRIX, FARE_STATIONS } from "@/data/fares";

export function FareCalculator() {
  const [from, setFrom] = useState<string>(FARE_STATIONS[0].id);
  const [to, setTo] = useState<string>(FARE_STATIONS[FARE_STATIONS.length - 1].id);

  const fare = useMemo(() => FARE_MATRIX[from]?.[to] ?? null, [from, to]);
  const nameOf = (id: string) => FARE_STATIONS.find((s) => s.id === id)?.name ?? id;

  return (
    <div className="card p-5 sm:p-6">
      <h2 className="text-xl font-bold text-foreground">Fare calculator</h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Single Journey Ticket fare between any two operational MRT Line 6 stations.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          From
          <select value={from} onChange={(e) => setFrom(e.target.value)} className="field mt-1 w-full font-normal">
            {FARE_STATIONS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
        <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
          To
          <select value={to} onChange={(e) => setTo(e.target.value)} className="field mt-1 w-full font-normal">
            {FARE_STATIONS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </label>
        <button
          type="button"
          onClick={() => { setFrom(to); setTo(from); }}
          className="field font-semibold hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-400"
          aria-label="Swap origin and destination"
        >
          ⇄ Swap
        </button>
      </div>
      <div className="mt-5 flex flex-wrap items-baseline gap-3 rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950/40">
        <span className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">{nameOf(from)} → {nameOf(to)}</span>
        <span className="ml-auto text-3xl font-black text-emerald-800 dark:text-emerald-300">
          {fare === 0 ? "—" : `৳${fare}`}
        </span>
      </div>
      {fare === 0 ? (
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Select two different stations to see the fare.</p>
      ) : (
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          MRT Pass or Rapid Pass holders pay 10% less. <Link href="/passes" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">See pass rules →</Link>
        </p>
      )}
    </div>
  );
}
