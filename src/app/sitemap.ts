import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { GUIDES } from "@/data/guides";
import { MRT_LINES } from "@/data/lines";
import { fetchLiveNews } from "@/lib/news";
import { SITE_URL } from "@/lib/site";

type SitemapEntry = MetadataRoute.Sitemap[number];

function languagesFor(url: string) {
  return { languages: { en: url, bn: url, "x-default": url } };
}

function makeEntry(
  path: string,
  lastModified: string | Date,
  changeFrequency: NonNullable<SitemapEntry["changeFrequency"]>,
  priority: number,
  images: string[] = [],
): SitemapEntry {
  const url = `${SITE_URL}${path}`;
  return {
    url,
    lastModified,
    changeFrequency,
    priority,
    alternates: languagesFor(url),
    ...(images.length > 0 ? { images: images.map((img) => `${SITE_URL}${img}`) } : {}),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  const now = new Date();
  const staticRoutes: SitemapEntry[] = [
    makeEntry("/", now, "daily", 1, [
      "/images/dhaka-metro-train.jpg",
      "/opengraph-image",
    ]),
    makeEntry("/news", now, "hourly", 0.9),
    makeEntry("/fares", now, "weekly", 0.9, ["/images/uttara-north-platform.jpg"]),
    makeEntry("/passes", now, "weekly", 0.9, ["/images/agargaon-platform.jpg"]),
    makeEntry("/timetable", now, "weekly", 0.9, ["/images/dhaka-metro-train.jpg"]),
    makeEntry("/map", now, "monthly", 0.9, ["/images/Dhaka_MRT_Network_en.png"]),
    makeEntry("/guides", now, "weekly", 0.8),
    makeEntry("/lines", now, "weekly", 0.8, ["/images/Dhaka_MRT_Network_en.png"]),
    makeEntry("/stations", now, "weekly", 0.8),
    makeEntry("/faq", now, "monthly", 0.7),
    makeEntry("/about", now, "monthly", 0.6),
  ];

  const guides = GUIDES.map((g) =>
    makeEntry(`/guides/${g.slug}`, new Date(g.updatedAt), "monthly", 0.7),
  );

  const lines = MRT_LINES.map((l) =>
    makeEntry(`/lines/${l.id}`, new Date(l.updatedAt), "monthly", 0.7),
  );

  let news: SitemapEntry[] = [];
  try {
    const { items } = await fetchLiveNews({ limit: 100 });
    news = items.map((item) =>
      makeEntry(`/news/${item.id}`, new Date(item.publishedAt), "daily", 0.5),
    );
  } catch {
    // If the live feed is unavailable, still publish the static and editorial routes.
  }

  return [...staticRoutes, ...guides, ...lines, ...news];
}
