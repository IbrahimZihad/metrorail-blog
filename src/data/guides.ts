import type { Guide } from "@/lib/types";
import { SOURCES } from "./sources";

const commonSources = [SOURCES.dmtclAtAGlance, SOURCES.dmtclHome, SOURCES.wikipediaDhakaMetro, SOURCES.wikipediaLine6];

export const GUIDES: Guide[] = [
  {
    slug: "dhaka-metro-rail-overview",
    title: "Dhaka Metro Rail Overview: What Riders Should Know",
    titleBn: "ঢাকা মেট্রোরেল সংক্ষিপ্ত পরিচিতি",
    excerpt:
      "A factual overview of Dhaka Metro Rail (MRT), the operator DMTCL, and the current state of MRT Line 6 with source-backed notes.",
    excerptBn: "ডিএমটিসিএল, এমআরটি লাইন ৬ এবং ঢাকা মেট্রোরেলের বর্তমান অবস্থা নিয়ে তথ্যভিত্তিক পরিচিতি।",
    category: "Guide",
    tags: ["MRT Line 6", "DMTCL", "Dhaka Metro Rail", "Overview"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingTime: "5 min read",
    sources: commonSources,
    body: `## What is Dhaka Metro Rail?

Dhaka Metro Rail is Bangladesh's mass rapid transit (MRT) system serving Dhaka. It is commonly known as Dhaka Metro and is developed under the Road Transport and Highways Division with Dhaka Mass Transit Company Limited (DMTCL) as the implementing/operating company.

## Current operations (verified context)

- **MRT Line 6** is the first operational metro rail line in Bangladesh.
- Public sources report the operational section as **Uttara North to Motijheel** (Line 6), with extension work toward **Kamalapur**.
- For real-time service notices, station closures, schedule changes, and official instructions, always check DMTCL's official channels.

## Why it matters

Dhaka Metro Rail provides a grade-separated rapid transit option intended to reduce travel time and pressure on road transport in major corridors, especially along the Uttara–Mirpur–Agargaon–Farmgate–Motijheel route.

## Important caution

Fares, exact opening hours, and temporary service changes can change by official notice. This site labels uncertain details as **Unconfirmed / Pending official update** when an official current notice is not available.

## Sources

Use the citations at the bottom of this page for the source links and retrieval dates.`,
  },
  {
    slug: "mrt-line-6-stations-and-route",
    title: "MRT Line 6 Stations and Route Guide (Uttara to Motijheel)",
    titleBn: "এমআরটি লাইন ৬ স্টেশন ও রুট গাইড",
    excerpt:
      "Station list for MRT Line 6 from Uttara North to Motijheel, including Kamalapur extension status and commuter planning tips.",
    excerptBn: "উত্তরা উত্তর থেকে মতিঝিল পর্যন্ত এমআরটি লাইন ৬ স্টেশনের তালিকা ও যাত্রা পরিকল্পনার টিপস।",
    category: "Operations",
    tags: ["MRT Line 6", "Stations", "Route", "Uttara to Motijheel"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingTime: "4 min read",
    sources: [SOURCES.wikipediaLine6, SOURCES.dmtclAtAGlance],
    body: `## MRT Line 6 route

MRT Line 6 runs along Dhaka's key north-south corridor. Public references list the line as Uttara North to Motijheel (operational) with Kamalapur as an extension station.

## Operational stations (Line 6)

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

## Extension / under construction (context)

- **Kamalapur** is listed as the extension station. Opening date/timeline: **Unconfirmed / Pending official update** (check DMTCL notices before travel planning).

## Commuter planning tips

- Check the latest DMTCL notice before travel on Fridays, holidays, or special-event days.
- Arrive early during peak hours and follow station queue/signage instructions.
- Keep your MRT/Rapid Pass or ticket ready before gate entry.
`,
  },
  {
    slug: "mrt-rapid-pass-and-ticket-basics",
    title: "MRT Pass, Rapid Pass, and Ticket Basics for Dhaka Metro",
    titleBn: "এমআরটি পাস, র‍্যাপিড পাস ও টিকিটের মৌলিক তথ্য",
    excerpt:
      "How metro cards and tickets are generally used, with safety notes and a reminder to verify current fare/rules from DMTCL.",
    excerptBn: "মেট্রোরেল কার্ড ও টিকিট ব্যবহারের সাধারণ নিয়ম এবং ডিএমটিসিএল থেকে ভাড়া/নিয়ম যাচাই করার পরামর্শ।",
    category: "Fares & Passes",
    tags: ["MRT Pass", "Rapid Pass", "Ticket", "Fare"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingTime: "4 min read",
    sources: [SOURCES.dmtclHome, SOURCES.wikipediaDhakaMetro, SOURCES.dailyStarTag],
    body: `## Cards and tickets

Dhaka Metro Rail commuters commonly use single-journey tickets and rechargeable cards (including MRT Pass/Rapid Pass ecosystem references in public reporting). Exact card availability, recharge methods, and discounts can change.

## What to verify before relying on a fare

- Current fare chart for your origin/destination.
- Card registration/recharge process.
- Discount eligibility (students/seniors/freedom fighters/persons with disabilities) and required documents.
- Refund/replacement rules for lost cards.

**Status:** Specific fare amounts and discount rules are not hardcoded here unless confirmed by an official current DMTCL notice. Treat unverified numbers as **Unconfirmed / Pending official update**.

## Practical tips

- Tap/scan as instructed at gates; keep your card/ticket until exit.
- Maintain sufficient balance before entering.
- Use official DMTCL channels for lost-card or recharge issues.
`,
  },
  {
    slug: "metro-rail-safety-rules-and-etiquette",
    title: "Dhaka Metro Rail Safety, Rules, and Commuter Etiquette",
    titleBn: "মেট্রোরেল নিরাপত্তা, নিয়ম ও যাত্রী শিষ্টাচার",
    excerpt:
      "Essential commuter etiquette and safety guidance for Dhaka Metro Rail, based on common transit rules and official-safety-first practice.",
    excerptBn: "ঢাকা মেট্রোরেলে নিরাপদ ও শিষ্টাচারপূর্ণ ভ্রমণের জন্য গুরুত্বপূর্ণ নির্দেশনা।",
    category: "Safety & Policy",
    tags: ["Safety", "Rules", "Commuter guide", "DMTCL"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingTime: "3 min read",
    sources: [SOURCES.dmtclHome, SOURCES.wikipediaDhakaMetro],
    body: `## Safety basics

- Stand behind the platform safety line and follow staff instructions.
- Do not rush doors; wait for passengers to exit first.
- Keep bags clear of closing doors and avoid blocking aisles.
- In an emergency, follow official announcements and station staff.

## Rules and etiquette

- Follow DMTCL's prohibited items and conduct rules.
- Offer priority seating where applicable and be respectful to women, children, elderly passengers, and people with disabilities.
- Avoid littering and do not damage station/rail infrastructure.
- Do not place posters or unauthorized materials on metro property; DMTCL has publicly warned against such acts.

## Reporting issues

For service disruptions, lost items, or safety concerns, use official DMTCL contact channels and station staff. For emergencies, contact national emergency services.
`,
  },
  {
    slug: "mrt-network-expansion-lines",
    title: "Dhaka MRT Expansion: Lines 1, 2, 4 and 5 at a Glance",
    titleBn: "ঢাকা এমআরটি সম্প্রসারণ: লাইন ১, ২, ৪ ও ৫",
    excerpt:
      "A source-aware snapshot of planned and under-construction MRT lines in Dhaka, with status labels and official-update cautions.",
    excerptBn: "ঢাকার পরিকল্পিত ও নির্মাণাধীন এমআরটি লাইনসমূহের বর্তমান অবস্থা সংক্ষেপে।",
    category: "Expansion",
    tags: ["MRT Line 1", "MRT Line 2", "MRT Line 4", "MRT Line 5", "Expansion"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingTime: "5 min read",
    sources: [SOURCES.dmtclAtAGlance, SOURCES.wikipediaDhakaMetro],
    body: `## Network plan (high level)

DMTCL's network plan includes multiple MRT lines. Public project pages and reporting indicate different statuses across lines.

## Line snapshot

| Line | Status (public reporting) | Notes |
|---|---|---|
| MRT Line 6 | Operational (Uttara North–Motijheel) | Kamalapur extension under construction / pending opening update. |
| MRT Line 1 | Under construction | Airport and Purbachal routes; underground/elevated mix reported. |
| MRT Line 5 Northern | Under construction | Northern route; timelines may change. |
| MRT Line 5 Southern | Approved/planned | Subject to implementation schedule updates. |
| MRT Line 2 | Planned | Final alignment/details subject to official confirmation. |
| MRT Line 4 | Planned | Kamalapur–Narayanganj corridor reported. |

## Data quality note

Project timelines, costs, and contract packages change. This page avoids presenting unverified current budget figures as final. For procurement and progress, consult official DMTCL/project notices.
`,
  },
  {
    slug: "dhaka-metro-rail-timetable-and-service-notices",
    title: "Dhaka Metro Rail Timetable: How to Check Official Service Hours",
    titleBn: "ঢাকা মেট্রোরেল সময়সূচী: অফিসিয়াল সার্ভিস সময় যেভাবে দেখবেন",
    excerpt:
      "Service hours can change by day and notice. This guide explains where to check official MRT timetable updates safely.",
    excerptBn: "মেট্রোরেলের সময়সূচী পরিবর্তন হতে পারে—অফিসিয়াল নোটিশ কোথায় দেখবেন তা জানুন।",
    category: "Operations",
    tags: ["Timetable", "Opening hours", "Service notice", "Friday schedule"],
    language: "en",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingTime: "3 min read",
    sources: [SOURCES.dmtclHome, SOURCES.dailyStarTag],
    body: `## Why we don't hardcode a single timetable

Dhaka Metro Rail operating hours may differ by weekday, Friday/holiday schedules, special events, maintenance, or emergency notices.

## How to check the latest official timetable

1. Visit DMTCL's official website (dmtcl.gov.bd) and look for notices/service updates.
2. Check DMTCL's verified social/media announcements when available.
3. Confirm station-specific notices before travel during holidays or major events.

## Practical commuter checklist

- Check first/last train timing for your direction.
- Allow extra time for security screening and queue.
- If a station is temporarily closed, use the nearest operational station and follow official guidance.

**Unconfirmed / Pending official update:** This page intentionally does not publish a fixed timetable without a current official notice snapshot.
`,
  },
];

export function getGuideBySlug(slug: string) {
  return GUIDES.find((g) => g.slug === slug);
}

export function getGuidesByCategory(category?: string) {
  if (!category) return GUIDES;
  return GUIDES.filter((g) => g.category === category);
}
