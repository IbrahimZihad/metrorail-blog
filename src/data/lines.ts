import type { MrtLine } from "@/lib/types";
import { SOURCES } from "./sources";

export const MRT_LINES: MrtLine[] = [
  {
    id: "mrt-line-6",
    name: "MRT Line 6",
    nameBn: "এমআরটি লাইন ৬",
    status: "Operational",
    lengthKm: 21.26,
    stationsCount: 17,
    route: "Uttara North to Kamalapur (Motijheel section operational)",
    description:
      "Bangladesh's first metro rail line. The operational section currently serves Uttara North to Motijheel, with Kamalapur extension work continuing. It is the backbone of Dhaka's first rapid transit corridor.",
    descriptionBn:
      "বাংলাদেশের প্রথম মেট্রোরেল লাইন। বর্তমানে উত্তরা উত্তর থেকে মতিঝিল অংশ পরিচালিত হচ্ছে এবং কমলাপুর সম্প্রসারণের কাজ চলমান।",
    stations: [
      "uttara-north",
      "uttara-center",
      "uttara-south",
      "pallabi",
      "mirpur-11",
      "mirpur-10",
      "kazipara",
      "shewrapara",
      "agargaon",
      "bijoy-sarani",
      "farmgate",
      "karwan-bazar",
      "shahbagh",
      "dhaka-university",
      "bangladesh-secretariat",
      "motijheel",
      "kamalapur",
    ],
    color: "#0a7a4a",
    sources: [SOURCES.wikipediaLine6, SOURCES.wikipediaDhakaMetro, SOURCES.dmtclAtAGlance],
    updatedAt: "2026-05-07",
  },
  {
    id: "mrt-line-1",
    name: "MRT Line 1",
    nameBn: "এমআরটি লাইন ১",
    status: "Under construction",
    lengthKm: 31.241,
    stationsCount: 21,
    route: "Airport route and Purbachal route (planned/under construction)",
    description:
      "A major planned/under-construction line combining airport and Purbachal corridors. It is designed to include underground and elevated sections and will significantly expand east-west/north-south connectivity.",
    stations: [],
    color: "#c0392b",
    sources: [SOURCES.dmtclAtAGlance, SOURCES.wikipediaDhakaMetro],
    updatedAt: "2026-05-07",
  },
  {
    id: "mrt-line-5-northern",
    name: "MRT Line 5 (Northern Route)",
    nameBn: "এমআরটি লাইন ৫ (উত্তর রুট)",
    status: "Under construction",
    lengthKm: 20,
    stationsCount: 14,
    route: "Hemayetpur to Vatara (Northern Route)",
    description:
      "The northern route of MRT Line 5 is under construction and planned to connect western and northern parts of Dhaka through key hubs including Gabtoli, Mirpur, and Gulshan/Banani-adjacent areas.",
    stations: [],
    color: "#5b4bdb",
    sources: [SOURCES.dmtclAtAGlance, SOURCES.wikipediaDhakaMetro],
    updatedAt: "2026-05-07",
  },
  {
    id: "mrt-line-5-southern",
    name: "MRT Line 5 (Southern Route)",
    nameBn: "এমআরটি লাইন ৫ (দক্ষিণ রুট)",
    status: "Approved",
    lengthKm: 17.2,
    stationsCount: 15,
    route: "Gabtoli to Dasherkandi (Southern Route)",
    description:
      "The southern route of MRT Line 5 is approved/planned and intended to improve east-west movement through central Dhaka corridors.",
    stations: [],
    color: "#7d5bd6",
    sources: [SOURCES.dmtclAtAGlance, SOURCES.wikipediaDhakaMetro],
    updatedAt: "2026-05-07",
  },
  {
    id: "mrt-line-2",
    name: "MRT Line 2",
    nameBn: "এমআরটি লাইন ২",
    status: "Planned",
    route: "Gabtoli to Narayanganj/Chattogram Road corridor (planned alignment)",
    description:
      "A planned MRT corridor intended to connect western Dhaka with older city and eastern/southern corridors. Details remain subject to study and official updates.",
    stations: [],
    color: "#1e6bd6",
    sources: [SOURCES.dmtclAtAGlance, SOURCES.wikipediaDhakaMetro],
    updatedAt: "2026-05-07",
  },
  {
    id: "mrt-line-4",
    name: "MRT Line 4",
    nameBn: "এমআরটি লাইন ৪",
    status: "Planned",
    route: "Kamalapur to Narayanganj (planned)",
    description:
      "A planned line intended to connect Dhaka with Narayanganj. Project status and final implementation details should be treated as pending official confirmation.",
    stations: [],
    color: "#d97706",
    sources: [SOURCES.dmtclAtAGlance, SOURCES.wikipediaDhakaMetro],
    updatedAt: "2026-05-07",
  },
];

export function getLineById(id: string) {
  return MRT_LINES.find((l) => l.id === id);
}
