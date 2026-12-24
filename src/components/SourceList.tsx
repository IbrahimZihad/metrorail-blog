import { SourceLogo } from "./SourceLogo";
import { formatDate } from "@/lib/format";
import type { SourceRef } from "@/lib/types";

type Props = {
  sources: SourceRef[];
  note?: string;
  compact?: boolean;
};

/** Displays source logos, links, retrieval dates, and optional notes. */
export function SourceList({ sources, note, compact = false }: Props) {
  return (
    <section className={`rounded-2xl border border-line bg-surface-muted/50 ${compact ? "p-4" : "p-5"}`} aria-label="Sources and verification">
      <h2 className="text-lg font-bold text-foreground">Sources &amp; verification</h2>
      <ul className={`mt-3 space-y-3 ${compact ? "text-xs" : "text-sm"}`}>
        {sources.map((s) => (
          <li key={`${s.sourceUrl}-${s.sourceName}`} className="flex items-start gap-3">
            <SourceLogo name={s.sourceName} url={s.sourceUrl} logo={s.logo} size={20} />
            <div className="min-w-0">
              <a href={s.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400">
                {s.sourceName} ↗
              </a>
              <span className="block text-xs text-slate-500 dark:text-slate-400">
                Fetched {formatDate(s.fetchedAt)}{s.publishedAt ? ` · Published ${formatDate(s.publishedAt)}` : ""}{s.note ? ` · ${s.note}` : ""}
              </span>
            </div>
          </li>
        ))}
      </ul>
      {note && <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">{note}</p>}
    </section>
  );
}
