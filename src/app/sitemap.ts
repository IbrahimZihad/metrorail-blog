import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { GUIDES } from "@/data/guides";
import { MRT_LINES } from "@/data/lines";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");
  const now = new Date();
  const staticRoutes = [
    "/",
    "/news",
    "/fares",
    "/passes",
    "/timetable",
    "/map",
    "/guides",
    "/lines",
    "/stations",
    "/faq",
    "/about",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const guides = GUIDES.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified: new Date(g.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const lines = MRT_LINES.map((l) => ({
    url: `${SITE_URL}/lines/${l.id}`,
    lastModified: new Date(l.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...guides, ...lines];
}
