import { createOgImage } from "@/lib/og-image";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") ?? SITE_NAME).slice(0, 110);
  const subtitle = (searchParams.get("subtitle") ?? SITE_TAGLINE).slice(0, 130);
  const badge = (searchParams.get("badge") ?? "DHAKA METRO RAIL").slice(0, 34);

  return createOgImage({ title, subtitle, badge });
}
