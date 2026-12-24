import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") ?? SITE_NAME).slice(0, 110);
  const subtitle = (searchParams.get("subtitle") ?? SITE_TAGLINE).slice(0, 130);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #052e22 0%, #0f766e 58%, #047857 100%)",
          color: "white",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", width: 82, height: 82, borderRadius: 22, background: "white", color: "#065f46", alignItems: "center", justifyContent: "center", fontSize: 36, fontWeight: 800 }}>MR</div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700 }}>{SITE_NAME}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: title.length > 64 ? 52 : 66, fontWeight: 800, lineHeight: 1.08 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 22, opacity: 0.9 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", fontSize: 23, opacity: 0.8 }}>{new URL(SITE_URL).host} · Line 6 · Fares · Passes · Live News</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
