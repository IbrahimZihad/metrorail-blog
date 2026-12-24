import type { SourceRef } from "@/lib/types";

export const FETCHED_AT = "2026-12-24";
const FETCHED_AT_EARLIER = "2026-12-21";

export const SOURCES = {
  dmtclAtAGlance: {
    sourceName: "Dhaka Mass Transit Company Limited (DMTCL) — At a Glance",
    sourceUrl: "https://dmtcl.gov.bd/site/page/ccdc49ad-c632-4953-bbce-acfdad3e830d/At-a-Glance-Dhaka-Mass-Transit-Company-Limited",
    fetchedAt: FETCHED_AT_EARLIER,
    logo: "/logos/dmtcl-logo.png",
    domain: "dmtcl.gov.bd",
    note: "Official DMTCL page; used for network planning context and official project framing.",
  },
  dmtclHome: {
    sourceName: "Dhaka Mass Transit Company Limited (DMTCL)",
    sourceUrl: "https://dmtcl.gov.bd/",
    fetchedAt: FETCHED_AT_EARLIER,
    logo: "/logos/dmtcl-logo.png",
    domain: "dmtcl.gov.bd",
  },
  dmtclServiceHours: {
    sourceName: "DMTCL — Metro Rail Service Hours Notice (16 October 2025)",
    sourceUrl: "https://dmtcl.gov.bd/pages/notices/মেট্রোরেল-চলাচলের-সময়-বৃদ্ধি-b50291-6922f2dbdbfbab28ce0db17e",
    fetchedAt: FETCHED_AT_EARLIER,
    logo: "/logos/dmtcl-logo.png",
    domain: "dmtcl.gov.bd",
    note: "Official terminal departure times; the notice does not provide station-by-station arrival and departure times.",
  },
  wikipediaDhakaMetro: {
    sourceName: "Wikipedia — Dhaka Metro Rail",
    sourceUrl: "https://en.wikipedia.org/wiki/Dhaka_Metro_Rail",
    fetchedAt: FETCHED_AT,
    logo: "/logos/wikipedia.png",
    domain: "en.wikipedia.org",
    note: "Secondary summary for line routes and network status; operational details should be confirmed with DMTCL notices.",
  },
  wikipediaLine6: {
    sourceName: "Wikipedia — MRT Line 6",
    sourceUrl: "https://en.wikipedia.org/wiki/MRT_Line_6_(Dhaka_Metro)",
    fetchedAt: FETCHED_AT_EARLIER,
    logo: "/logos/wikipedia.png",
    domain: "en.wikipedia.org",
    note: "Secondary summary for line and station context; operational details should be confirmed with DMTCL notices.",
  },
  wikipediaNetworkMap: {
    sourceName: "Wikipedia — Dhaka MRT Network (en) map",
    sourceUrl: "https://en.wikipedia.org/wiki/File:Dhaka_MRT_Network_(en).svg",
    fetchedAt: FETCHED_AT,
    logo: "/logos/wikipedia.png",
    domain: "en.wikipedia.org",
    note: "Planned Dhaka MRT network diagram (CC BY-SA); used with attribution on the network map page.",
  },
  dhakaMetroRailFares: {
    sourceName: "Dhaka Metro Rail Guide — Fare Chart",
    sourceUrl: "https://dhakametrorail.org/fares/",
    fetchedAt: FETCHED_AT,
    logo: "/logos/dhakametrorail.svg",
    domain: "dhakametrorail.org",
    note: "Station-by-station MRT Line 6 fare matrix (৳20–৳100) and MRT Pass deposit details.",
  },
  metroDhakaFares: {
    sourceName: "MetroDhaka — Fares & Tickets",
    sourceUrl: "https://metrodhaka.com/fares-and-tickets/",
    fetchedAt: FETCHED_AT,
    logo: "/logos/metrodhaka-full.png",
    domain: "metrodhaka.com",
    note: "DTCA fare notification of 8 September 2022, MRT Pass purchase/recharge, and concession rules. Checked October 2026.",
  },
  metroDhakaPass: {
    sourceName: "MetroDhaka — MRT Pass",
    sourceUrl: "https://metrodhaka.com/mrt-pass/",
    fetchedAt: FETCHED_AT,
    logo: "/logos/metrodhaka-full.png",
    domain: "metrodhaka.com",
    note: "MRT Pass vs. Rapid Pass, where to buy, online recharge, and lost-card replacement rules. Verified December 2026.",
  },
  metroDhakaSchedule: {
    sourceName: "MetroDhaka — Schedule",
    sourceUrl: "https://metrodhaka.com/schedule/",
    fetchedAt: FETCHED_AT,
    logo: "/logos/metrodhaka-full.png",
    domain: "metrodhaka.com",
    note: "DMTCL terminal departure times and interval bands (timetable last updated 19 November 2026; checked 17 December 2026).",
  },
  dailyStarTag: {
    sourceName: "The Daily Star — Dhaka metro rail coverage",
    sourceUrl: "https://www.thedailystar.net/tags/dhaka-metro-rail",
    fetchedAt: FETCHED_AT_EARLIER,
    logo: "/logos/thedailystar-logo.svg",
    domain: "thedailystar.net",
  },
} satisfies Record<string, SourceRef>;
