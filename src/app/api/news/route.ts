import { NextResponse } from "next/server";
import { fetchLiveNews } from "@/lib/news";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const limited = rateLimit(`news:${clientKey(request)}`, 60, 60_000);
  if (!limited.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Try again shortly." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfter) } },
    );
  }

  const { searchParams } = new URL(request.url);
  const lang = searchParams.get("lang");
  const limit = Math.min(Math.max(Number(searchParams.get("limit") ?? 40) || 40, 1), 100);
  const result = await fetchLiveNews({ limit: 100 });

  let items = result.items;
  if (lang === "en" || lang === "bn") items = items.filter((i) => i.language === lang);
  items = items.slice(0, limit);

  return NextResponse.json(
    {
      items,
      fetchedAt: result.fetchedAt,
      stale: result.stale,
      error: result.error,
      attribution: "Headlines and snippets link to original publishers. Full articles are not republished.",
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=3600",
        "X-RateLimit-Remaining": String(limited.remaining),
      },
    },
  );
}
