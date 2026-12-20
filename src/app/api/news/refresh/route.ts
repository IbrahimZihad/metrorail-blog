import { NextResponse } from "next/server";
import { fetchLiveNews } from "@/lib/news";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

function isAuthorized(request: Request): boolean {
  const expected = process.env.NEWS_REFRESH_TOKEN ?? process.env.CRON_SECRET;
  if (!expected) return process.env.NODE_ENV !== "production";
  const header = request.headers.get("authorization");
  if (header === `Bearer ${expected}`) return true;
  return request.headers.get("x-refresh-token") === expected;
}

async function refresh(request: Request) {
  if (!isAuthorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const limited = rateLimit(`refresh:${clientKey(request)}`, 6, 60 * 60_000);
  if (!limited.allowed) {
    return NextResponse.json({ error: "Refresh rate limit reached." }, { status: 429, headers: { "Retry-After": String(limited.retryAfter) } });
  }
  const result = await fetchLiveNews({ force: true, limit: 100 });
  return NextResponse.json({
    ok: !result.error,
    fetchedAt: result.fetchedAt,
    count: result.items.length,
    stale: result.stale,
    error: result.error,
  });
}

export async function POST(request: Request) {
  return refresh(request);
}

// Vercel Cron sends GET with Authorization: Bearer $CRON_SECRET.
export async function GET(request: Request) {
  return refresh(request);
}
