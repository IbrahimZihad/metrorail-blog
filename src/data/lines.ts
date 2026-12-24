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
    route: "Uttara North → Motijheel (operational); Kamalapur extension under construction",
    routeStations: [
      "Uttara North", "Uttara Center", "Uttara South", "Pallabi", "Mirpur 11",
      "Mirpur 10", "Kazipara", "Shewrapara", "Agargaon", "Bijoy Sarani",
      "Farmgate", "Karwan Bazar", "Shahbagh", "Dhaka University",
      "Bangladesh Secretariat", "Motijheel", "Kamalapur (under construction)",
    ],
    interchanges: ["Mirpur 10 (Line 5N)", "Karwan Bazar (Line 5S)", "Motijheel (Line 2)", "Kamalapur (Lines 1, 2, 4)"],
    description:
      "Bangladesh's first metro rail line. The operational section runs from Uttara North to Motijheel, with the Kamalapur extension under construction.",
    descriptionBn:
      "বাংলাদেশের প্রথম মেট্রোরেল লাইন। বর্তমানে উত্তরা উত্তর থেকে মতিঝিল অংশ পরিচালিত হচ্ছে এবং কমলাপুর সম্প্রসারণের কাজ চলমান।",
    stations: [
      "uttara-north", "uttara-center", "uttara-south", "pallabi", "mirpur-11",
      "mirpur-10", "kazipara", "shewrapara", "agargaon", "bijoy-sarani",
      "farmgate", "karwan-bazar", "shahbagh", "dhaka-university",
      "bangladesh-secretariat", "motijheel", "kamalapur",
    ],
    color: "#0a7a4a",
    sources: [SOURCES.wikipediaLine6, SOURCES.wikipediaDhakaMetro, SOURCES.dmtclAtAGlance],
    updatedAt: "2026-12-24",
  },
  {
    id: "mrt-line-1",
    name: "MRT Line 1",
    nameBn: "এমআরটি লাইন ১",
    status: "Under construction",
    lengthKm: 31.233,
    stationsCount: 21,
    route: "Hazrat Shahjalal International Airport → Kamalapur (Airport Route); Notun Bazar → Purbachal Terminal (Purbachal Route)",
    routeStations: [
      "Hazrat Shahjalal International Airport", "Airport Terminal 3", "Khilkhet", "Nadda",
      "Notun Bazar", "North Badda", "Badda", "Aftabnagar", "Rampura", "Malibagh",
      "Rajarbagh", "Kamalapur",
      "Purbachal Route: Notun Bazar → Nadda → Joar Sahara → Boalia → Mastul → PCS → Purbachal Centre → Purbachal East → Purbachal Terminal",
    ],
    interchanges: ["Notun Bazar (Line 5N & Purbachal Route)", "Aftabnagar (Line 5S)", "Kamalapur (Lines 2, 4, 6)"],
    description:
      "A major underground line under construction, linking Hazrat Shahjalal International Airport and Kamalapur, with a branch to Purbachal from Notun Bazar.",
    stations: [],
    color: "#c0392b",
    sources: [SOURCES.dmtclAtAGlance, SOURCES.wikipediaDhakaMetro, SOURCES.wikipediaNetworkMap],
    updatedAt: "2026-12-24",
  },
  {
    id: "mrt-line-5-northern",
    name: "MRT Line 5 (Northern Route)",
    nameBn: "এমআরটি লাইন ৫ (উত্তর রুট)",
    status: "Under construction",
    lengthKm: 20,
    stationsCount: 14,
    route: "Hemayetpur → Vatara",
    routeStations: [
      "Hemayetpur", "Baliarpur", "Bilamalia", "Amin Bazar", "Gabtoli",
      "Darus-Salam", "Mirpur 1", "Mirpur 10", "Mirpur 14", "Kachukhet",
      "Banani", "Gulshan 2", "Notun Bazar", "Vatara",
    ],
    interchanges: ["Gabtoli (Lines 2 & 5S)", "Mirpur 10 (Line 6)", "Notun Bazar (Line 1)"],
    description:
      "The northern route of MRT Line 5 is under construction, linking western Dhaka with Mirpur, Banani, Gulshan, and Vatara.",
    stations: [],
    color: "#5b4bdb",
    sources: [SOURCES.dmtclAtAGlance, SOURCES.wikipediaDhakaMetro, SOURCES.wikipediaNetworkMap],
    updatedAt: "2026-12-24",
  },
  {
    id: "mrt-line-5-southern",
    name: "MRT Line 5 (Southern Route)",
    nameBn: "এমআরটি লাইন ৫ (দক্ষিণ রুট)",
    status: "Approved",
    lengthKm: 17.3,
    stationsCount: 15,
    route: "Gabtoli → Dasherkandi",
    routeStations: [
      "Gabtoli", "Technical Circle", "Kallyanpur", "Shyamoli", "College Gate",
      "Asad Gate", "Russel Square", "Karwan Bazar", "Hatirjheel", "Tejgaon",
      "Aftabnagar", "Aftabnagar Centre", "Aftabnagar East", "Nasirabad", "Dasherkandi",
    ],
    interchanges: ["Gabtoli (Lines 2 & 5N)", "Karwan Bazar (Line 6)", "Aftabnagar (Line 1)"],
    description:
      "The approved southern route of MRT Line 5 is planned to improve east–west movement through central Dhaka from Gabtoli to Dasherkandi.",
    stations: [],
    color: "#7d5bd6",
    sources: [SOURCES.dmtclAtAGlance, SOURCES.wikipediaDhakaMetro, SOURCES.wikipediaNetworkMap],
    updatedAt: "2026-12-24",
  },
  {
    id: "mrt-line-2",
    name: "MRT Line 2",
    nameBn: "এমআরটি লাইন ২",
    status: "Planned",
    lengthKm: 35,
    stationsCount: 22,
    route: "Gabtoli → Narayanganj (Main Line); Gulistan → Sadarghat (Branch Line)",
    routeStations: [
      "Main Line: Gabtoli, Dhaka Uddan, Mohammadpur, Zigatola, Science Laboratory, New Market, Azimpur, Palashi, Dhaka Medical College, Gulistan, Motijheel, Kamalapur, Manda, Dakshingaon, Dhamripara, Signboard, Bhuigor, Jalkury, Downtown Narayanganj",
      "Branch Line: Gulistan, Golap Shah Mazar, Nayabazar, Sadarghat",
    ],
    interchanges: ["Gabtoli (Lines 5N & 5S)", "Motijheel (Line 6)", "Kamalapur (Lines 1, 4, 6)", "Signboard (Line 4)"],
    description:
      "A planned corridor connecting western Dhaka with the old city, Motijheel, Kamalapur, and Narayanganj, including a branch to Sadarghat.",
    stations: [],
    color: "#1e6bd6",
    sources: [SOURCES.dmtclAtAGlance, SOURCES.wikipediaDhakaMetro, SOURCES.wikipediaNetworkMap],
    updatedAt: "2026-12-24",
  },
  {
    id: "mrt-line-4",
    name: "MRT Line 4",
    nameBn: "এমআরটি লাইন ৪",
    status: "Planned",
    lengthKm: 16,
    stationsCount: 8,
    route: "Kamalapur → Madanpur (Narayanganj corridor)",
    routeStations: [
      "Kamalapur", "Sayedabad", "Jatrabari", "Shonir Akhra",
      "Signboard", "Chittagong Road", "Kanchpur", "Madanpur",
    ],
    interchanges: ["Kamalapur (Lines 1, 2, 6)", "Signboard (Line 2)"],
    description:
      "A planned line from Kamalapur toward Narayanganj. Final alignment and implementation details remain subject to official confirmation.",
    stations: [],
    color: "#d97706",
    sources: [SOURCES.dmtclAtAGlance, SOURCES.wikipediaDhakaMetro, SOURCES.wikipediaNetworkMap],
    updatedAt: "2026-12-24",
  },
];

export function getLineById(id: string) {
  return MRT_LINES.find((l) => l.id === id);
}
