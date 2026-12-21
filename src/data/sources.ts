import type { SourceRef } from "@/lib/types";

export const FETCHED_AT = "2026-12-21";

export const SOURCES = {
  dmtclAtAGlance: {
    sourceName: "Dhaka Mass Transit Company Limited (DMTCL) - At a Glance",
    sourceUrl: "https://dmtcl.gov.bd/site/page/ccdc49ad-c632-4953-bbce-acfdad3e830d/At-a-Glance-Dhaka-Mass-Transit-Company-Limited",
    fetchedAt: FETCHED_AT,
    note: "Official DMTCL page; used for network planning context and official project framing.",
  },
  dmtclHome: {
    sourceName: "Dhaka Mass Transit Company Limited (DMTCL)",
    sourceUrl: "https://dmtcl.gov.bd/",
    fetchedAt: FETCHED_AT,
  },
  dmtclServiceHours: {
    sourceName: "DMTCL - Metro Rail Service Hours Notice (16 October 2025)",
    sourceUrl: "https://dmtcl.gov.bd/pages/notices/মেট্রোরেল-চলাচলের-সময়-বৃদ্ধি-b50291-6922f2dbdbfbab28ce0db17e",
    fetchedAt: FETCHED_AT,
    note: "Official terminal departure times; the notice does not provide station-by-station arrival and departure times.",
  },
  wikipediaDhakaMetro: {
    sourceName: "Wikipedia - Dhaka Metro Rail",
    sourceUrl: "https://en.wikipedia.org/wiki/Dhaka_Metro_Rail",
    fetchedAt: FETCHED_AT,
    note: "Secondary summary; key facts cross-checked where possible against official/primary reporting.",
  },
  wikipediaLine6: {
    sourceName: "Wikipedia - MRT Line 6",
    sourceUrl: "https://en.wikipedia.org/wiki/MRT_Line_6_(Dhaka_Metro)",
    fetchedAt: FETCHED_AT,
    note: "Secondary summary for line/station context; operational details should be confirmed with DMTCL notices.",
  },
  dailyStarTag: {
    sourceName: "The Daily Star - Dhaka metro rail coverage",
    sourceUrl: "https://www.thedailystar.net/tags/dhaka-metro-rail",
    fetchedAt: FETCHED_AT,
  },
} satisfies Record<string, SourceRef>;
