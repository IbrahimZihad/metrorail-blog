import type { Station } from "@/lib/types";
import { SOURCES } from "./sources";

const src = [SOURCES.wikipediaLine6, SOURCES.dmtclAtAGlance];

export const STATIONS: Station[] = [
  { id: "uttara-north", name: "Uttara North", nameBn: "উত্তরা উত্তর", lineId: "mrt-line-6", order: 1, status: "Operational", area: "Uttara", sources: src },
  { id: "uttara-center", name: "Uttara Center", nameBn: "উত্তরা সেন্টার", lineId: "mrt-line-6", order: 2, status: "Operational", area: "Uttara", sources: src },
  { id: "uttara-south", name: "Uttara South", nameBn: "উত্তরা দক্ষিণ", lineId: "mrt-line-6", order: 3, status: "Operational", area: "Uttara", sources: src },
  { id: "pallabi", name: "Pallabi", nameBn: "পল্লবী", lineId: "mrt-line-6", order: 4, status: "Operational", area: "Pallabi", sources: src },
  { id: "mirpur-11", name: "Mirpur 11", nameBn: "মিরপুর ১১", lineId: "mrt-line-6", order: 5, status: "Operational", area: "Mirpur", sources: src },
  { id: "mirpur-10", name: "Mirpur 10", nameBn: "মিরপুর ১০", lineId: "mrt-line-6", order: 6, status: "Operational", area: "Mirpur", sources: src },
  { id: "kazipara", name: "Kazipara", nameBn: "কাজীপাড়া", lineId: "mrt-line-6", order: 7, status: "Operational", area: "Mirpur", sources: src },
  { id: "shewrapara", name: "Shewrapara", nameBn: "শেওড়াপাড়া", lineId: "mrt-line-6", order: 8, status: "Operational", area: "Shewrapara", sources: src },
  { id: "agargaon", name: "Agargaon", nameBn: "আগারগাঁও", lineId: "mrt-line-6", order: 9, status: "Operational", area: "Agargaon", notes: "Major interchange area near government offices.", sources: src },
  { id: "bijoy-sarani", name: "Bijoy Sarani", nameBn: "বিজয় সরণি", lineId: "mrt-line-6", order: 10, status: "Operational", area: "Bijoy Sarani", sources: src },
  { id: "farmgate", name: "Farmgate", nameBn: "ফার্মগেট", lineId: "mrt-line-6", order: 11, status: "Operational", area: "Farmgate", sources: src },
  { id: "karwan-bazar", name: "Karwan Bazar", nameBn: "কারওয়ান বাজার", lineId: "mrt-line-6", order: 12, status: "Operational", area: "Karwan Bazar", sources: src },
  { id: "shahbagh", name: "Shahbagh", nameBn: "শাহবাগ", lineId: "mrt-line-6", order: 13, status: "Operational", area: "Shahbagh", sources: src },
  { id: "dhaka-university", name: "Dhaka University", nameBn: "ঢাকা বিশ্ববিদ্যালয়", lineId: "mrt-line-6", order: 14, status: "Operational", area: "Dhaka University area", sources: src },
  { id: "bangladesh-secretariat", name: "Bangladesh Secretariat", nameBn: "বাংলাদেশ সচিবালয়", lineId: "mrt-line-6", order: 15, status: "Operational", area: "Secretariat", sources: src },
  { id: "motijheel", name: "Motijheel", nameBn: "মতিঝিল", lineId: "mrt-line-6", order: 16, status: "Operational", area: "Motijheel", notes: "Current southern operational terminus (per public reporting).", sources: src },
  { id: "kamalapur", name: "Kamalapur", nameBn: "কমলাপুর", lineId: "mrt-line-6", order: 17, status: "Under construction", area: "Kamalapur", notes: "Extension station; opening timeline subject to official update.", sources: [SOURCES.wikipediaLine6, SOURCES.dailyStarTag] },
];

export function getStationById(id: string) {
  return STATIONS.find((s) => s.id === id);
}

export function getStationsByLine(lineId: string) {
  return STATIONS.filter((s) => s.lineId === lineId).sort((a, b) => a.order - b.order);
}
