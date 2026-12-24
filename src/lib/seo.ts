import type { Metadata } from "next";
import { SITE_DESCRIPTION, SITE_LOCALE_BN, SITE_LOCALE_EN, SITE_NAME, SITE_OG_IMAGE, SITE_URL } from "./site";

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
  "Dhaka MRT network map",
  "Dhaka Metro Rail route map",
  "Uttara to Motijheel Metro Rail",
  "Uttara North to Kamalapur",
  "Dhaka Metro Rail stations list",
  "Dhaka Metro Rail schedule",
  "Dhaka Metro Rail timetable",
  "Dhaka Metro Rail opening hours",
  "Dhaka Metro Rail Friday schedule",
  "Dhaka Metro Rail Friday timetable",
  "Dhaka Metro Rail ticket fare",
  "Dhaka Metro Rail fare chart",
  "Dhaka Metro Rail fare calculator",
  "MRT Pass registration",
  "MRT Pass recharge",
  "MRT Pass lost replacement",
  "Rapid Pass Dhaka",
  "Rapid Pass registration",
  "Rapid Pass balance check",
  "Single journey ticket Dhaka Metro",
  "Dhaka Metro Rail ticket lost",
  "Dhaka Metro Rail rules and fines",
  "Dhaka Metro Rail women coach",
  "Dhaka Metro Rail expansion news",
  "Dhaka Metro Rail off peak hours",
  "Dhaka Metro Rail FAQ",
  "Dhaka Metro Rail interchanges",
  "Kamalapur metro rail station",
  "Motijheel metro rail station",
  "Uttara North metro rail station",
  "Agargaon metro rail station",
  "Mirpur 10 metro rail station",
  "Dhaka Metro Rail helpline",
  "Dhaka Metro Rail news English",
  "Dhaka Metro Rail news Bangla",
];

export const BASE_KEYWORDS_BN = [
  "ঢাকা মেট্রোরেল",
  "বাংলাদেশ মেট্রোরেল",
  "ডিএমটিসিএল",
  "ঢাকা মেট্রো ব্লগ",
  "মেট্রোরেল সময়সূচী",
  "মেট্রোরেল ভাড়ার তালিকা",
  "মেট্রোরেল ভাড়া ক্যালকুলেটর",
  "মেট্রোরেল রুট ম্যাপ",
  "ঢাকা মেট্রোরেল নেটওয়ার্ক ম্যাপ",
  "মেট্রোরেল স্টেশন তালিকা",
  "এমআরটি লাইন ৬",
  "এমআরটি লাইন ১",
  "এমআরটি লাইন ২",
  "এমআরটি লাইন ৪",
  "এমআরটি লাইন ৫",
  "উত্তরা থেকে মতিঝিল মেট্রোরেল",
  "উত্তরা উত্তর থেকে কমলাপুর",
  "এমআরটি পাস",
  "এমআরটি পাস রিচার্জ",
  "এমআরটি পাস হারানো",
  "র‍্যাপিড পাস",
  "র‍্যাপিড পাস রিচার্জ",
  "মেট্রোরেল টিকিট কাটার নিয়ম",
  "মেট্রোরেল টিকিট হারালে",
  "মেট্রোরেল আজকের খবর",
  "মেট্রোরেল সর্বশেষ আপডেট",
  "মেট্রোরেল বন্ধের দিন",
  "মেট্রোরেল শুক্রবারের সময়সূচী",
  "মেট্রোরেল নিয়মাবলী",
  "মেট্রোরেল হেল্পলাইন",
  "কমলাপুর মেট্রোরেল স্টেশন",
  "মতিঝিল মেট্রোরেল স্টেশন",
  "উত্তরা উত্তর মেট্রোরেল স্টেশন",
  "আগারগাঁও মেট্রোরেল স্টেশন",
  "মিরপুর ১০ মেট্রোরেল স্টেশন",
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

export function ogImageUrl(title?: string, section?: string): string {
  if (!title && !section) return SITE_OG_IMAGE;
  const params = new URLSearchParams();
  if (title) params.set("title", title);
  if (section) params.set("subtitle", section);
  return absoluteUrl(`/og?${params.toString()}`);
}

export function buildMetadata({
  title: rawTitle,
  description: rawDescription,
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
  const description = metaDescription(rawDescription);
  const ogImage = image ?? ogImageUrl(rawTitle, section ?? SITE_NAME);
  const ogImageAlt = `${pageTitle(rawTitle)} — ${SITE_NAME}`;
  const ogLocale = locale === "bn" ? SITE_LOCALE_BN : SITE_LOCALE_EN;
  const altLocale = locale === "bn" ? SITE_LOCALE_EN : SITE_LOCALE_BN;
  const uniqueKeywords = Array.from(
    new Map([...ALL_BASE_KEYWORDS, ...keywords].map((k) => [k.trim().toLowerCase(), k.trim()])).values(),
  );
  const verification = {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
    ...(process.env.YANDEX_SITE_VERIFICATION ? { yandex: process.env.YANDEX_SITE_VERIFICATION } : {}),
  };

  return {
    title: { absolute: title },
    description,
    keywords: uniqueKeywords,
    authors: [{ name: SITE_NAME, url: SITE_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    applicationName: SITE_NAME,
    category: section,
    verification,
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
          type: "image/png",
          alt: ogImageAlt,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            section,
            tags: tags.length > 0 ? tags : keywords,
            authors: [SITE_NAME],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: ogImage, alt: ogImageAlt }],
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
  const combined = `${clean} ${SITE_DESCRIPTION}`.trim();
  if (combined.length <= 160) return combined;
  const cut = combined.slice(0, 157);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 140 ? cut.slice(0, lastSpace) : cut).trimEnd()}...`;
}
