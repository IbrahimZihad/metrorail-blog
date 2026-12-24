import type { Guide } from "@/lib/types";
import { SOURCES } from "./sources";

const commonSources = [SOURCES.dmtclAtAGlance, SOURCES.dmtclHome, SOURCES.wikipediaDhakaMetro, SOURCES.wikipediaLine6];

export const GUIDES: Guide[] = [
  {
    slug: "dhaka-metro-rail-overview",
    title: "Dhaka Metro Rail Overview: What Riders Should Know",
    titleBn: "ঢাকা মেট্রোরেল সংক্ষিপ্ত পরিচিতি",
    excerpt:
      "A concise, source-backed overview of Dhaka Metro Rail, DMTCL, and the operational MRT Line 6 section.",
    excerptBn: "ডিএমটিসিএল, এমআরটি লাইন ৬ এবং ঢাকা মেট্রোরেলের বর্তমান অবস্থা সংক্ষেপে।",
    category: "Guide",
    tags: ["MRT Line 6", "DMTCL", "Dhaka Metro Rail", "Overview"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-24",
    readingTime: "3 min read",
    sources: commonSources,
    body: `## What is Dhaka Metro Rail?

Dhaka Metro Rail is Bangladesh's mass rapid transit (MRT) system for Dhaka. It is developed under the Road Transport and Highways Division, with Dhaka Mass Transit Company Limited (DMTCL) as the implementing and operating company.

## Current operations

- **MRT Line 6** is the first operational metro rail line in Bangladesh.
- The operational section runs from **Uttara North to Motijheel** (16 stations). The **Kamalapur** extension is under construction.
- For real-time service notices, station closures, and schedule changes, check DMTCL's official channels.

## Quick links

- [Fare chart and calculator](/fares) for every station pair.
- [Passes and ticketing](/passes) for MRT Pass and Rapid Pass steps.
- [Timetable](/timetable) for first and last trains and interval bands.
- [MRT network map](/map) for all planned and operational lines.

## Verification note

Fares, hours, and service notices can change. Uncertain details are labelled **Unconfirmed / Pending official update**.`,
  },
  {
    slug: "mrt-line-6-stations-and-route",
    title: "MRT Line 6 Stations and Route (Uttara North to Motijheel)",
    titleBn: "এমআরটি লাইন ৬ স্টেশন ও রুট গাইড",
    excerpt:
      "The 16 operational MRT Line 6 stations, the Kamalapur extension status, and practical travel tips.",
    excerptBn: "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত এমআরটি লাইন ৬ স্টেশনের তালিকা ও যাত্রা পরিকল্পনার টিপস।",
    category: "Operations",
    tags: ["MRT Line 6", "Stations", "Route", "Uttara to Motijheel"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-24",
    readingTime: "3 min read",
    sources: [SOURCES.wikipediaLine6, SOURCES.dmtclAtAGlance],
    body: `## MRT Line 6 route

MRT Line 6 runs along Dhaka's north–south corridor from Uttara North to Motijheel, with Kamalapur under construction.

## Operational stations

1. Uttara North
2. Uttara Center
3. Uttara South
4. Pallabi
5. Mirpur 11
6. Mirpur 10
7. Kazipara
8. Shewrapara
9. Agargaon
10. Bijoy Sarani
11. Farmgate
12. Karwan Bazar
13. Shahbagh
14. Dhaka University
15. Bangladesh Secretariat
16. Motijheel

## Extension

**Kamalapur:** under construction; opening date **Unconfirmed / Pending official update**.

## Travel tips

- Check DMTCL notices before travelling on Fridays, holidays, or event days.
- Keep your ticket or pass ready before the gate.
- See the [timetable](/timetable) and [fare chart](/fares) before you set off.`,
  },
  {
    slug: "mrt-rapid-pass-and-ticket-basics",
    title: "MRT Pass, Rapid Pass, and Ticket Basics",
    titleBn: "এমআরটি পাস, র‍্যাপিড পাস ও টিকিটের মৌলিক তথ্য",
    excerpt:
      "How to buy, recharge, and replace an MRT Pass or Rapid Pass, plus Single Journey Ticket rules.",
    excerptBn: "এমআরটি পাস ও র‍্যাপিড পাস কেনা, রিচার্জ ও হারানোর নিয়ম সংক্ষেপে।",
    category: "Fares & Passes",
    tags: ["MRT Pass", "Rapid Pass", "Ticket", "Fare"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-24",
    readingTime: "4 min read",
    sources: [SOURCES.metroDhakaPass, SOURCES.metroDhakaFares, SOURCES.dhakaMetroRailFares],
    body: `## Cards and tickets at a glance

| Option | Price | Discount | Notes |
|---|---|---|---|
| Single Journey Ticket | ৳20–৳100 | — | Single-use card; valid until midnight; exit gate keeps it. |
| MRT Pass | ৳500 (৳200 deposit + ৳300 credit) | 10% off | Issued by DMTCL; valid 10 years; max balance ৳10,000. |
| Rapid Pass | ৳400 (৳200 deposit + ৳200 credit) | 10% off | Issued by DTCA; no fixed expiry; also works on selected buses. |

## How to buy an MRT Pass

1. Visit the ticket office (TOM) at any MRT Line 6 station.
2. Fill in the registration form (carry your National ID or passport if asked).
3. Pay ৳500: ৳200 is a refundable security deposit and ৳300 is ready-to-use credit.
4. Tap the card at the entry gate and again at the exit gate; the fare is deducted automatically with a 10% discount.

## How to buy a Rapid Pass

Buy it at station ticket counters or Dutch-Bangla Bank Rapid Pass booths inside all 16 stations (and at selected bus counters). Register the card on the Rapid Pass website or app; only a registered card can be refunded or re-issued with its balance.

## Recharge and balance

Top up at ticket vending machines (TVMs), the ticket office (TOM), or the Excess Fare Office (EFO). Since 25 November 2025, registered MRT and Rapid Passes can also be topped up online (৳100–৳5,000); the amount is written to the card when you tap it on an Add Value Machine at a station. There is no public online balance check: view it on the gate display, at a TVM, or at the ticket office.

## Lost or damaged card

Apply at the ticket office with the prescribed form. Re-issuing a lost MRT Pass costs ৳400 (৳200 deposit + ৳200 processing); a damaged pass costs ৳200. For a registered Rapid Pass, report the loss on 02226603745; re-issue costs ৳400. Unused balances transfer to the replacement card.

Full details: [Passes & tickets](/passes).`,
  },
  {
    slug: "metro-rail-safety-rules-and-etiquette",
    title: "Dhaka Metro Rail Safety, Rules, and Commuter Etiquette",
    titleBn: "মেট্রোরেল নিরাপত্তা, নিয়ম ও যাত্রী শিষ্টাচার",
    excerpt:
      "Essential safety habits, station rules, and fare-area time limits for Dhaka Metro Rail riders.",
    excerptBn: "ঢাকা মেট্রোরেলে নিরাপদ ও শিষ্টাচারপূর্ণ ভ্রমণের জন্য গুরুত্বপূর্ণ নির্দেশনা।",
    category: "Safety & Policy",
    tags: ["Safety", "Rules", "Commuter guide", "DMTCL"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-24",
    readingTime: "3 min read",
    sources: [SOURCES.dmtclHome, SOURCES.metroDhakaFares, SOURCES.metroDhakaPass],
    body: `## Safety basics

- Stand behind the platform safety line and follow staff instructions.
- Let passengers exit before boarding, and keep bags clear of closing doors.
- In an emergency, follow official announcements and station staff.

## Rules and etiquette

- Offer priority seating to elderly passengers, pregnant women, children, and people with disabilities.
- Do not litter, damage station property, or post unauthorized materials.
- Tap in and tap out correctly. Failing to tap out costs a ৳200 fine charged the next day.
- You have 40 minutes inside the paid area between Uttara North and Agargaon (travel included); overstaying costs double the maximum fare for that section.

## Reporting issues

Use official DMTCL contact channels or speak to station staff about lost items, unreadable cards, or service disruptions. For lost cards, the Excess Fare Office (EFO) handles blocked MRT Passes.`,
  },
  {
    slug: "mrt-network-expansion-lines",
    title: "Dhaka MRT Expansion: Lines 1, 2, 4 and 5 at a Glance",
    titleBn: "ঢাকা এমআরটি সম্প্রসারণ: লাইন ১, ২, ৪ ও ৫",
    excerpt:
      "Routes, terminal stations, and current status for every MRT line in the planned Dhaka network.",
    excerptBn: "ঢাকার পরিকল্পিত ও নির্মাণাধীন এমআরটি লাইনসমূহের রুট ও বর্তমান অবস্থা।",
    category: "Expansion",
    tags: ["MRT Line 1", "MRT Line 2", "MRT Line 4", "MRT Line 5", "Expansion"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-24",
    readingTime: "4 min read",
    sources: [SOURCES.wikipediaDhakaMetro, SOURCES.wikipediaNetworkMap, SOURCES.dmtclAtAGlance],
    body: `## Network snapshot

| Line | Status | Route |
|---|---|---|
| MRT Line 6 | Operational | Uttara North – Motijheel (Kamalapur extension under construction) |
| MRT Line 1 | Under construction | Shahjalal International Airport – Kamalapur; Notun Bazar – Purbachal Terminal |
| MRT Line 5 Northern | Under construction | Hemayetpur – Vatara |
| MRT Line 5 Southern | Approved | Gabtoli – Dasherkandi |
| MRT Line 2 | Planned | Gabtoli – Narayanganj; Gulistan – Sadarghat branch |
| MRT Line 4 | Planned | Kamalapur – Madanpur (Narayanganj corridor) |

## Interchanges

Kamalapur connects Lines 1, 2, 4, and 6; Mirpur 10 connects Lines 5N and 6; Karwan Bazar connects Lines 5S and 6; Motijheel connects Lines 2 and 6; Gabtoli connects Lines 2, 5N, and 5S; Notun Bazar connects Line 1 and Line 5N.

See the [network map](/map) and [line directory](/lines) for full station lists. Project timelines and costs are subject to official updates.`,
  },
  {
    slug: "dhaka-metro-rail-timetable-and-service-notices",
    title: "Dhaka Metro Rail Timetable: First, Last Trains and Intervals",
    titleBn: "ঢাকা মেট্রোরেল সময়সূচী: প্রথম ও শেষ ট্রেন",
    excerpt:
      "Published MRT Line 6 terminal departure times and interval bands by day type, with an official verification note.",
    excerptBn: "এমআরটি লাইন ৬-এর প্রথম ও শেষ ট্রেনের সময় এবং দিনভিত্তিক অন্তর।",
    category: "Operations",
    tags: ["Timetable", "Opening hours", "Service notice", "Friday schedule"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-24",
    readingTime: "3 min read",
    sources: [SOURCES.metroDhakaSchedule, SOURCES.dmtclServiceHours],
    body: `## First and last trains

| Day | Uttara North → Motijheel | Motijheel → Uttara North |
|---|---|---|
| Sunday – Thursday | 06:30 – 21:50 | 07:15 – 22:30 |
| Friday | 15:00 – 21:50 | 15:20 – 22:30 |
| Saturday | 06:30 – 21:50 | 07:15 – 22:30 |

Train intervals range from **5 to 20 minutes**, shortest during peak periods and longest early and late in the day. See the full [timetable](/timetable) for interval bands.

## Checking official notices

Timetables can change for holidays, maintenance, or special events. Confirm the latest notices on DMTCL's website and at the station before travelling. DMTCL publishes terminal departure times and interval bands, not station-by-station clock times.`,
  },
];

export function getGuideBySlug(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}

export function getGuidesByCategory(category?: string) {
  if (!category) return GUIDES;
  return GUIDES.filter((g) => g.category === category);
}
