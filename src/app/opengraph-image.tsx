import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";

export const alt = `${SITE_NAME} - Dhaka Metro Rail guides and live news`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #052e22 0%, #0f766e 55%, #047857 100%)",
          color: "white",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ display: "flex", width: 92, height: 92, borderRadius: 24, background: "white", color: "#065f46", alignItems: "center", justifyContent: "center", fontSize: 40, fontWeight: 800 }}>MR</div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: 1 }}>DHAKA METRO RAIL</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 74, fontWeight: 800, lineHeight: 1.05 }}>{SITE_NAME}</div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 22, opacity: 0.9 }}>{SITE_TAGLINE}</div>
        </div>
        <div style={{ display: "flex", fontSize: 24, opacity: 0.8 }}>{new URL(SITE_URL).host} · Line 6 · Stations · Fares · Passes · Live News</div>
      </div>
    ),
    size,
  );
}
