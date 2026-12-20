import Parser from "rss-parser";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "fs/promises";
import path from "path";
import type { NewsItem } from "./types";

const CACHE_DIR = process.env.NEWS_CACHE_DIR ?? (process.env.VERCEL ? "/tmp/metrorail-cache" : path.join(process.cwd(), ".cache"));
const CACHE_FILE = path.join(CACHE_DIR, "news.json");
const TTL_MS = 15 * 60 * 1000;

type CacheShape = { fetchedAt: string; items: NewsItem[] };

const FEEDS: { url: string; language: "en" | "bn"; query: string }[] = [
  {
    url: "https://news.google.com/rss/search?q=Dhaka+Metro+Rail+when:14d&hl=en-US&gl=US&ceid=US:en",
    language: "en",
    query: "Dhaka Metro Rail",
  },
  {
    url: "https://news.google.com/rss/search?q=MRT+Line+6+Dhaka+when:14d&hl=en-US&gl=US&ceid=US:en",
    language: "en",
    query: "MRT Line 6 Dhaka",
  },
  {
    url: "https://news.google.com/rss/search?q=DMTCL+Bangladesh+when:30d&hl=en-US&gl=US&ceid=US:en",
    language: "en",
    query: "DMTCL Bangladesh",
  },
  {
    url: "https://news.google.com/rss/search?q=%E0%A6%A2%E0%A6%BE%E0%A6%95%E0%A6%BE+%E0%A6%AE%E0%A7%87%E0%A6%9F%E0%A7%8D%E0%A6%B0%E0%A7%8B%E0%A6%B0%E0%A7%87%E0%A6%B2+when:14d&hl=bn&gl=BD&ceid=BD:bn",
    language: "bn",
    query: "ঢাকা মেট্রোরেল",
  },
];

const parser = new Parser({
  timeout: 10000,
  headers: { "User-Agent": "MetroRailBangladeshBot/1.0 (+https://metrorail-blog.vercel.app)" },
});

function stripHtml(input = ""): string {
  return input
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\u0980-\u09ff\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function canonicalizeUrl(raw: string): string {
  try {
    const u = new URL(raw);
    // Google News RSS links often redirect; keep as-is but normalize tracking params.
    ["utm_source", "utm_medium", "utm_campaign", "oc"].forEach((p) => u.searchParams.delete(p));
    u.hash = "";
    return u.toString();
  } catch {
    return raw;
  }
}

function titleSimilarity(a: string, b: string): number {
  const as = new Set(normalizeTitle(a).split(" ").filter((w) => w.length > 2));
  const bs = new Set(normalizeTitle(b).split(" ").filter((w) => w.length > 2));
  if (as.size === 0 || bs.size === 0) return 0;
  let inter = 0;
  for (const w of as) if (bs.has(w)) inter++;
  return inter / Math.max(as.size, bs.size);
}

function extractSourceFromTitle(title: string, fallback?: string): { cleanTitle: string; source: string } {
  const parts = title.split(" - ");
  if (parts.length > 1) {
    const source = parts.pop()!.trim();
    return { cleanTitle: parts.join(" - ").trim(), source: source || fallback || "Unknown" };
  }
  return { cleanTitle: title.trim(), source: fallback || "Unknown" };
}

type NewsApiArticle = {
  title?: string;
  url?: string;
  publishedAt?: string;
  description?: string;
  source?: { name?: string };
  language?: string;
};

async function fetchNewsApiFallback(fetchedAt: string): Promise<NewsItem[]> {
  const key = process.env.NEWS_API_KEY;
  if (!key) return [];
  const endpoint = process.env.NEWS_API_ENDPOINT ?? "https://newsapi.org/v2/everything";
  const params = new URLSearchParams({
    q: '("Dhaka Metro Rail" OR DMTCL OR "MRT Line 6")',
    language: "en",
    sortBy: "publishedAt",
    pageSize: "30",
    apiKey: key,
  });
  try {
    const res = await fetch(`${endpoint}?${params.toString()}`, { headers: { "User-Agent": "MetroRailBangladeshBot/1.0" }, cache: "no-store" });
    if (!res.ok) return [];
    const data = (await res.json()) as { articles?: NewsApiArticle[] };
    return (data.articles ?? []).flatMap((a): NewsItem[] => {
      if (!a.title || !a.url) return [];
      const canonicalUrl = canonicalizeUrl(a.url);
      const snippet = stripHtml(a.description ?? "").slice(0, 220);
      return [{
        id: createHash("sha256").update(canonicalUrl).digest("hex").slice(0, 16),
        title: a.title,
        url: a.url,
        canonicalUrl,
        source: a.source?.name ?? "News API",
        publishedAt: new Date(a.publishedAt ?? fetchedAt).toISOString(),
        fetchedAt,
        snippet,
        language: "en" as const,
        query: "News API fallback",
      }];
    });
  } catch {
    return [];
  }
}

function toNewsItem(item: Parser.Item, language: "en" | "bn", query: string, fetchedAt: string): NewsItem | null {
  const rawTitle = (item.title || "").trim();
  const url = (item.link || "").trim();
  if (!rawTitle || !url) return null;
  const { cleanTitle, source } = extractSourceFromTitle(rawTitle, item.creator);
  const publishedAt = item.isoDate || item.pubDate || new Date().toISOString();
  const snippet = stripHtml(item.contentSnippet || item.content || item.summary || "").slice(0, 220);
  const canonicalUrl = canonicalizeUrl(url);
  return {
    id: createHash("sha256").update(canonicalUrl).digest("hex").slice(0, 16),
    title: cleanTitle,
    url,
    canonicalUrl,
    source,
    publishedAt: new Date(publishedAt).toISOString(),
    fetchedAt,
    snippet,
    language,
    query,
  };
}

function dedupe(items: NewsItem[]): NewsItem[] {
  const sorted = [...items].sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt));
  const out: NewsItem[] = [];
  const seenUrls = new Set<string>();
  for (const item of sorted) {
    if (seenUrls.has(item.canonicalUrl)) continue;
    const dup = out.find((o) => o.language === item.language && titleSimilarity(o.title, item.title) >= 0.82);
    if (dup) continue;
    seenUrls.add(item.canonicalUrl);
    out.push(item);
  }
  return out;
}

async function readCache(): Promise<CacheShape | null> {
  try {
    const raw = await readFile(CACHE_FILE, "utf8");
    return JSON.parse(raw) as CacheShape;
  } catch {
    return null;
  }
}

async function writeCache(data: CacheShape): Promise<void> {
  await mkdir(CACHE_DIR, { recursive: true });
  await writeFile(CACHE_FILE, JSON.stringify(data, null, 2), "utf8");
}

export async function fetchLiveNews(options?: { force?: boolean; limit?: number }): Promise<{ items: NewsItem[]; fetchedAt: string; stale: boolean; error?: string }> {
  const limit = options?.limit ?? 40;
  const cache = await readCache();
  if (process.env.NEWS_FORCE_OFFLINE === "1") {
    if (cache) return { items: cache.items.slice(0, limit), fetchedAt: cache.fetchedAt, stale: true, error: "Offline mode: serving cached headline data." };
    return { items: [], fetchedAt: new Date().toISOString(), stale: true, error: "Offline mode: no cached headline data." };
  }
  const fresh = cache && Date.now() - new Date(cache.fetchedAt).getTime() < TTL_MS;
  if (cache && fresh && !options?.force) {
    return { items: cache.items.slice(0, limit), fetchedAt: cache.fetchedAt, stale: false };
  }

  const fetchedAt = new Date().toISOString();
  try {
    const results = await Promise.allSettled(
      FEEDS.map(async (feed) => {
        const parsed = await parser.parseURL(feed.url);
        return (parsed.items || [])
          .map((item) => toNewsItem(item, feed.language, feed.query, fetchedAt))
          .filter((x): x is NewsItem => Boolean(x));
      }),
    );

    let items = dedupe(results.flatMap((r) => (r.status === "fulfilled" ? r.value : [])));
    if (items.length === 0) items = dedupe(await fetchNewsApiFallback(fetchedAt));
    if (items.length > 0) {
      await writeCache({ fetchedAt, items });
      return { items: items.slice(0, limit), fetchedAt, stale: false };
    }

    if (cache) return { items: cache.items.slice(0, limit), fetchedAt: cache.fetchedAt, stale: true, error: "No fresh items; serving cache." };
    return { items: [], fetchedAt, stale: true, error: "No news items available." };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown news fetch error";
    if (cache) return { items: cache.items.slice(0, limit), fetchedAt: cache.fetchedAt, stale: true, error: message };
    return { items: [], fetchedAt, stale: true, error: message };
  }
}
