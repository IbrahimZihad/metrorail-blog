import { createOgImage, OG_SIZE } from "@/lib/og-image";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export const alt = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return createOgImage({
    title: SITE_NAME,
    subtitle: SITE_TAGLINE,
    badge: "DHAKA METRO RAIL PORTAL",
  });
}
