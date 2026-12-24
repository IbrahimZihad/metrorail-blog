import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };
const HERO_PHOTO = join(process.cwd(), "public", "images", "dhaka-metro-train.jpg");
const LOGO_FILE = join(process.cwd(), "public", "logo.png");

// Read once at module scope; ImageResponse renders these as data URI images.
const photoDataUri = readFile(HERO_PHOTO)
  .then((buffer) => `data:image/jpeg;base64,${buffer.toString("base64")}`)
  .catch(() => "");
const logoDataUri = readFile(LOGO_FILE)
  .then((buffer) => `data:image/png;base64,${buffer.toString("base64")}`)
  .catch(() => "");

function clampText(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

export async function createOgImage({
  title = SITE_NAME,
  subtitle = SITE_TAGLINE,
  badge = "DHAKA METRO RAIL",
}: {
  title?: string;
  subtitle?: string;
  badge?: string;
} = {}): Promise<ImageResponse> {
  const [photo, logo] = await Promise.all([photoDataUri, logoDataUri]);
  const safeTitle = clampText(title, 110);
  const safeSubtitle = clampText(subtitle, 130);
  const safeBadge = clampText(badge, 34).toUpperCase();
  const titleSize = safeTitle.length > 70 ? 44 : safeTitle.length > 45 ? 54 : 66;
  const subtitleSize = safeSubtitle.length > 85 ? 22 : 26;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          background: "#052e22",
          color: "#ffffff",
          padding: 68,
          fontFamily: "sans-serif",
        }}
      >
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt=""
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "flex",
            }}
          />
        ) : null}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage:
              "linear-gradient(100deg, rgba(4, 30, 22, 0.96) 0%, rgba(4, 47, 36, 0.86) 55%, rgba(6, 78, 59, 0.45) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            display: "flex",
            backgroundImage:
              "linear-gradient(0deg, rgba(4, 30, 22, 0.75) 0%, rgba(4, 30, 22, 0.0) 45%, rgba(4, 30, 22, 0.4) 100%)",
          }}
        />

        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logo}
                alt=""
                style={{ display: "flex", width: 72, height: 72, objectFit: "contain" }}
              />
            ) : null}
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 28, fontWeight: 800, letterSpacing: 0.5 }}>{SITE_NAME}</div>
              <div style={{ display: "flex", fontSize: 16, color: "#a7f3d0", marginTop: 2 }}>{safeBadge}</div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              borderRadius: 999,
              border: "2px solid rgba(167, 243, 208, 0.55)",
              padding: "10px 20px",
              fontSize: 16,
              fontWeight: 700,
              color: "#d1fae5",
              letterSpacing: 1,
            }}
          >
            SOURCE-BACKED GUIDES
          </div>
        </div>

        <div style={{ position: "relative", display: "flex", flexDirection: "column", maxWidth: 980 }}>
          <div style={{ display: "flex", fontSize: titleSize, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1 }}>
            {safeTitle}
          </div>
          <div style={{ display: "flex", fontSize: subtitleSize, color: "#d1fae5", marginTop: 24, lineHeight: 1.3 }}>
            {safeSubtitle}
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(209, 250, 229, 0.3)",
            paddingTop: 20,
            fontSize: 18,
            color: "#a7f3d0",
          }}
        >
          <div style={{ display: "flex" }}>{new URL(SITE_URL).host}</div>
          <div style={{ display: "flex" }}>Fares · Passes · Timetable · Map · Live News</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    },
  );
}
