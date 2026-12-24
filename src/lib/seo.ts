import type { Metadata } from "next";
import { SITE_LOCALE_BN, SITE_LOCALE_EN, SITE_NAME, SITE_URL } from "./site";

export const BASE_KEYWORDS_EN = [
  "Dhaka Metro Blog",
  "Dhaka Metro Rail",
  "Metro Rail Bangladesh",
  "DMTCL",
  "Dhaka Mass Transit Company Limited",
  "Bangladesh Metro",
  "Dhaka MRT",
  "Dhaka rapid transit",
  "Dhaka urban rail",
  "Bangladesh public transport",
  "Dhaka commuter train",
  "DMTCL official news",
  "Dhaka Metro Rail blog",
  "Dhaka Metro Blog updates",
  "Dhaka Metro Rail live news",
  "JICA Dhaka Metro",
  "MRT Line 6",
  "MRT Line 1",
  "MRT Line 2",
  "MRT Line 4",
  "MRT Line 5 Northern Route",
  "MRT Line 5 Southern Route",
  "Uttara to Motijheel Metro Rail",
  "Uttara North to Kamalapur",
  "Dhaka Metro Rail stations list",
  "Dhaka Metro Rail route map",
  "Dhaka Metro Rail schedule",
  "Dhaka Metro Rail timetable",
  "Dhaka Metro Rail opening hours",
  "Dhaka Metro Rail ticket fare",
  "Dhaka Metro Rail fare chart",
  "MRT Pass registration",
  "MRT Pass recharge",
  "Rapid Pass Dhaka",
  "Rapid Pass balance check",
  "Single journey ticket Dhaka Metro",
  "Dhaka Metro Rail off peak hours",
  "Dhaka Metro Rail Friday schedule",
  "Dhaka Metro Rail rules and fines",
  "Dhaka Metro Rail women coach",
  "Dhaka Metro Rail expansion news",
  "Dhaka Metro Rail fare calculator",
  "Dhaka Metro Rail ticket lost",
  "MRT Pass lost replacement",
  "Dhaka MRT network map",
  "Dhaka Metro Rail Friday timetable",
];

export const BASE_KEYWORDS_BN = [
  "ঢাকা মেট্রোরেল",
  "বাংলাদেশ মেট্রোরেল",
  "ডিএমটিসিএল",
  "মেট্রোরেল সময়সূচী",
  "মেট্রোরেল ভাড়ার তালিকা",
  "মেট্রোরেল রুট ম্যাপ",
  "মেট্রোরেল স্টেশন তালিকা",
  "এমআরটি লাইন ৬",
  "এমআরটি লাইন ১",
  "এমআরটি লাইন ৫",
  "উত্তরা থেকে মতিঝিল মেট্রোরেল",
  "উত্তরা উত্তর থেকে কমলাপুর",
  "এমআরটি পাস",
  "র‍্যাপিড পাস",
  "র‍্যাপিড পাস রিচার্জ",
  "মেট্রোরেল টিকিট কাটার নিয়ম",
  "মেট্রোরেল আজকের খবর",
  "মেট্রোরেল সর্বশেষ আপডেট",
  "মেট্রোরেল বন্ধের দিন",
  "মেট্রোরেল নিয়মাবলী",
  "মেট্রোরেল টিকিট হারালে",
  "এমআরটি পাস হারানো",
  "ঢাকা মেট্রোরেল নেটওয়ার্ক ম্যাপ",
];

export const ALL_BASE_KEYWORDS = [...BASE_KEYWORDS_EN, ...BASE_KEYWORDS_BN];

type BuildMetadataArgs = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  locale?: "en" | "bn";
  noIndex?: boolean;
};

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, SITE_URL).toString();
}

export function buildMetadata({
  title: rawTitle,
  description,
  path,
  keywords = [],
  type = "website",
  image,
  publishedTime,
  modifiedTime,
  section,
  tags = [],
  locale = "en",
  noIndex = false,
}: BuildMetadataArgs): Metadata {
  const url = absoluteUrl(path);
  const title = `${pageTitle(rawTitle)} | ${SITE_NAME}`;
  const ogImage =
    image ??
    absoluteUrl(
      `/og?title=${encodeURIComponent(rawTitle)}&subtitle=${encodeURIComponent(section ?? SITE_NAME)}`,
    );
  const ogLocale = locale === "bn" ? SITE_LOCALE_BN : SITE_LOCALE_EN;
  const altLocale = locale === "bn" ? SITE_LOCALE_EN : SITE_LOCALE_BN;

  return {
    title: { absolute: title },
    description: metaDescription(description),
    keywords: Array.from(new Set([...ALL_BASE_KEYWORDS, ...keywords])),
    alternates: {
      canonical: url,
      languages: {
        en: url,
        bn: url,
        "x-default": url,
      },
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: ogLocale,
      alternateLocale: [altLocale],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} | ${SITE_NAME}`,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            section,
            tags,
            authors: [SITE_NAME],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: ogImage, alt: `${title} | ${SITE_NAME}` }],
    },
    category: section,
    other: {
      "og:image:alt": `${title} | ${SITE_NAME}`,
    },
  };
}

export function pageTitle(title: string): string {
  const trimmed = title.replace(/\s+/g, " ").trim();
  const maxBaseLength = Math.max(20, 60 - SITE_NAME.length - 3);
  if (trimmed.length <= maxBaseLength) return trimmed;
  const cut = trimmed.slice(0, maxBaseLength - 3).trimEnd();
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 12 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:&-]+$/, "")}...`;
}

export function metaDescription(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length > 160) {
    const cut = clean.slice(0, 157);
    const lastSpace = cut.lastIndexOf(" ");
    return `${(lastSpace > 130 ? cut.slice(0, lastSpace) : cut).trimEnd()}...`;
  }
  if (clean.length >= 140) return clean;
  const pad = `${SITE_NAME} — source-backed Dhaka Metro Rail fares, passes, timetables, routes, and live news.`;
  const combined = `${clean} ${pad}`.trim();
  if (combined.length <= 160) return combined;
  const cut = combined.slice(0, 157);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 140 ? cut.slice(0, lastSpace) : cut).trimEnd()}...`;
}
