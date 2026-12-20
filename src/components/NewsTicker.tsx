import Link from "next/link";
import type { NewsItem } from "@/lib/types";

export function NewsTicker({ items, fetchedAt }: { items: NewsItem[]; fetchedAt?: string }) {
  if (items.length === 0) return null;
  const loop = [...items, ...items];
  return (
    <section aria-label="Live metro news ticker" className="overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/40">
      <div className="flex items-center gap-3 border-b border-emerald-200 px-4 py-2 dark:border-emerald-900">
        <span className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300"><span className="size-2 animate-pulse rounded-full bg-emerald-600" />Live Metro News</span>
        {fetchedAt && <span className="ml-auto text-[11px] text-emerald-700/80 dark:text-emerald-400/80">Updated {new Date(fetchedAt).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" })} BST</span>}
      </div>
      <div className="ticker-viewport">
        <div className="ticker-track">
          {loop.map((item, i) => (
            <Link key={`${item.id}-${i}`} href={`/news/${item.id}`} className="flex shrink-0 items-center gap-2 px-5 py-3 text-sm text-emerald-950 hover:underline dark:text-emerald-100">
              <span className="rounded-full bg-emerald-700 px-2 py-0.5 text-[10px] font-bold uppercase text-white">{item.language}</span>
              <span className="font-semibold">{item.title}</span>
              <span className="text-emerald-700/70 dark:text-emerald-400/70">· {item.source}</span>
              <span aria-hidden="true">◆</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
