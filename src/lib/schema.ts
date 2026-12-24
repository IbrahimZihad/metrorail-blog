import { ogImageUrl } from "./seo";
import { PUBLISHER, SITE_DESCRIPTION, SITE_NAME, SITE_OG_IMAGE, SITE_URL } from "./site";
import type { Guide, MrtLine, NewsItem, Station } from "./types";

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: ["en", "bn"],
    image: SITE_OG_IMAGE,
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: PUBLISHER.name,
    url: PUBLISHER.url,
    description: PUBLISHER.description,
    logo: {
      "@type": "ImageObject",
      url: PUBLISHER.logo,
      width: 512,
      height: 512,
    },
  };
}

export function subjectSchema() {
  return {
    "@type": "Thing",
    "@id": `${SITE_URL}/#dhaka-metro-rail`,
    name: "Dhaka Metro Rail",
    alternateName: ["Dhaka MRT", "Mass Rapid Transit Dhaka"],
    description: "Mass rapid transit system serving Dhaka, Bangladesh, operated by DMTCL.",
    sameAs: ["https://en.wikipedia.org/wiki/Dhaka_Metro_Rail"],
  };
}

export function webPageSchema(args: {
  name: string;
  description: string;
  url: string;
  type?: string;
  datePublished?: string;
  dateModified?: string;
  inLanguage?: string;
}) {
  const imageId = `${args.url}#primaryimage`;
  const primaryImage = {
    "@type": "ImageObject",
    "@id": imageId,
    url: ogImageUrl(args.name),
    width: 1200,
    height: 630,
    caption: args.name,
  };
  return {
    "@type": args.type ?? "WebPage",
    "@id": `${args.url}#webpage`,
    url: args.url,
    name: args.name,
    description: args.description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    about: { "@id": `${SITE_URL}/#dhaka-metro-rail` },
    primaryImageOfPage: { "@id": imageId },
    image: primaryImage,
    inLanguage: args.inLanguage ?? "en",
    ...(args.datePublished ? { datePublished: args.datePublished } : {}),
    ...(args.dateModified ? { dateModified: args.dateModified } : {}),
  };
}

export function breadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${items[items.length - 1]?.item ?? SITE_URL}#breadcrumb`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.item,
    })),
  };
}

export function articleSchema(guide: Guide, url: string) {
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: guide.title,
    description: guide.excerpt,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    inLanguage: guide.language,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    image: [ogImageUrl(guide.title, guide.category)],
    keywords: guide.tags.join(", "),
    articleSection: guide.category,
    wordCount: guide.body.split(/\s+/).filter(Boolean).length,
    citation: guide.sources.map((s) => s.sourceUrl),
  };
}

export function newsArticleSchema(item: NewsItem, pageUrl: string) {
  return {
    "@type": "NewsArticle",
    "@id": `${pageUrl}#news`,
    headline: item.title,
    description: item.snippet,
    datePublished: item.publishedAt,
    dateModified: item.publishedAt,
    inLanguage: item.language,
    url: pageUrl,
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    image: [ogImageUrl(item.title.slice(0, 100), item.source)],
    author: { "@type": "Organization", name: item.source },
    publisher: { "@type": "Organization", name: item.source },
    copyrightHolder: { "@type": "Organization", name: item.source },
    isAccessibleForFree: true,
    isBasedOn: item.url,
    citation: item.url,
  };
}

export function faqSchema(items: { question: string; answer: string }[], url: string) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: items.map((qa) => ({
      "@type": "Question",
      name: qa.question,
      acceptedAnswer: { "@type": "Answer", text: qa.answer },
    })),
  };
}

export function stationListSchema(line: MrtLine, stations: Station[], url: string) {
  return {
    "@type": "ItemList",
    "@id": `${url}#stations`,
    name: `${line.name} stations`,
    itemListElement: stations.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.name,
      item: `${SITE_URL}/stations#${s.id}`,
    })),
  };
}

export function transitRouteSchema(line: MrtLine, url: string) {
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: line.name,
    alternateName: line.nameBn,
    description: line.description,
    serviceType: "Dhaka MRT line",
    url,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "City", name: "Dhaka" },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Project status", value: line.status },
      ...(line.route ? [{ "@type": "PropertyValue", name: "Route", value: line.route }] : []),
    ],
  };
}

export function graphSchema(nodes: Record<string, unknown>[]) {
  // Every page shares the site-level identity and subject nodes, de-duplicated by @id.
  const seen = new Set<string>();
  const unique = [websiteSchema(), organizationSchema(), subjectSchema(), ...nodes].filter((node) => {
    const id = node["@id"];
    if (typeof id === "string") {
      if (seen.has(id)) return false;
      seen.add(id);
    }
    return true;
  });
  return {
    "@context": "https://schema.org",
    "@graph": unique,
  };
}
