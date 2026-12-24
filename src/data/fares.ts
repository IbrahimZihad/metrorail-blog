import { SOURCES } from "./sources";
import type { SourceRef } from "@/lib/types";

export const FARE_STATIONS = [
  { id: "uttara-north", name: "Uttara North" },
  { id: "uttara-center", name: "Uttara Center" },
  { id: "uttara-south", name: "Uttara South" },
  { id: "pallabi", name: "Pallabi" },
  { id: "mirpur-11", name: "Mirpur 11" },
  { id: "mirpur-10", name: "Mirpur 10" },
  { id: "kazipara", name: "Kazipara" },
  { id: "shewrapara", name: "Shewrapara" },
  { id: "agargaon", name: "Agargaon" },
  { id: "bijoy-sarani", name: "Bijoy Sarani" },
  { id: "farmgate", name: "Farmgate" },
  { id: "karwan-bazar", name: "Karwan Bazar" },
  { id: "shahbagh", name: "Shahbagh" },
  { id: "dhaka-university", name: "Dhaka University" },
  { id: "bangladesh-secretariat", name: "Bangladesh Secretariat" },
  { id: "motijheel", name: "Motijheel" },
] as const;

export const KAMALAPUR = { id: "kamalapur", name: "Kamalapur", status: "Not open yet" } as const;

/** Single Journey Ticket fare in BDT for every station pair, from dhakametrorail.org/fares/ and the DTCA fare notification. */
export const FARE_MATRIX: Record<string, Record<string, number>> = {
  "uttara-north": { "uttara-north": 0, "uttara-center": 20, "uttara-south": 20, pallabi: 30, "mirpur-11": 30, "mirpur-10": 40, kazipara: 40, shewrapara: 50, agargaon: 60, "bijoy-sarani": 60, farmgate: 70, "karwan-bazar": 80, shahbagh: 80, "dhaka-university": 90, "bangladesh-secretariat": 90, motijheel: 100, kamalapur: 100 },
  "uttara-center": { "uttara-north": 20, "uttara-center": 0, "uttara-south": 20, pallabi: 20, "mirpur-11": 30, "mirpur-10": 30, kazipara: 40, shewrapara: 40, agargaon: 50, "bijoy-sarani": 60, farmgate: 60, "karwan-bazar": 70, shahbagh: 80, "dhaka-university": 80, "bangladesh-secretariat": 90, motijheel: 90, kamalapur: 100 },
  "uttara-south": { "uttara-north": 20, "uttara-center": 20, "uttara-south": 0, pallabi: 20, "mirpur-11": 20, "mirpur-10": 30, kazipara: 30, shewrapara: 40, agargaon: 40, "bijoy-sarani": 50, farmgate: 60, "karwan-bazar": 60, shahbagh: 70, "dhaka-university": 70, "bangladesh-secretariat": 80, motijheel: 90, kamalapur: 90 },
  pallabi: { "uttara-north": 30, "uttara-center": 20, "uttara-south": 20, pallabi: 0, "mirpur-11": 20, "mirpur-10": 20, kazipara: 20, shewrapara: 30, agargaon: 30, "bijoy-sarani": 40, farmgate: 40, "karwan-bazar": 50, shahbagh: 60, "dhaka-university": 60, "bangladesh-secretariat": 70, motijheel: 80, kamalapur: 90 },
  "mirpur-11": { "uttara-north": 30, "uttara-center": 30, "uttara-south": 20, pallabi: 20, "mirpur-11": 0, "mirpur-10": 20, kazipara: 20, shewrapara: 20, agargaon: 30, "bijoy-sarani": 40, farmgate: 40, "karwan-bazar": 50, shahbagh: 60, "dhaka-university": 60, "bangladesh-secretariat": 70, motijheel: 70, kamalapur: 80 },
  "mirpur-10": { "uttara-north": 40, "uttara-center": 30, "uttara-south": 30, pallabi: 20, "mirpur-11": 20, "mirpur-10": 0, kazipara: 20, shewrapara: 20, agargaon: 20, "bijoy-sarani": 30, farmgate: 30, "karwan-bazar": 40, shahbagh: 50, "dhaka-university": 50, "bangladesh-secretariat": 60, motijheel: 60, kamalapur: 70 },
  kazipara: { "uttara-north": 40, "uttara-center": 40, "uttara-south": 30, pallabi: 20, "mirpur-11": 20, "mirpur-10": 20, kazipara: 0, shewrapara: 20, agargaon: 20, "bijoy-sarani": 20, farmgate: 30, "karwan-bazar": 30, shahbagh: 40, "dhaka-university": 40, "bangladesh-secretariat": 50, motijheel: 60, kamalapur: 60 },
  shewrapara: { "uttara-north": 50, "uttara-center": 40, "uttara-south": 40, pallabi: 30, "mirpur-11": 20, "mirpur-10": 20, kazipara: 20, shewrapara: 0, agargaon: 20, "bijoy-sarani": 20, farmgate: 20, "karwan-bazar": 30, shahbagh: 30, "dhaka-university": 40, "bangladesh-secretariat": 40, motijheel: 50, kamalapur: 50 },
  agargaon: { "uttara-north": 60, "uttara-center": 50, "uttara-south": 40, pallabi: 30, "mirpur-11": 30, "mirpur-10": 20, kazipara: 20, shewrapara: 20, agargaon: 0, "bijoy-sarani": 20, farmgate: 20, "karwan-bazar": 20, shahbagh: 30, "dhaka-university": 30, "bangladesh-secretariat": 40, motijheel: 50, kamalapur: 50 },
  "bijoy-sarani": { "uttara-north": 60, "uttara-center": 60, "uttara-south": 50, pallabi: 40, "mirpur-11": 40, "mirpur-10": 30, kazipara: 20, shewrapara: 20, agargaon: 20, "bijoy-sarani": 0, farmgate: 20, "karwan-bazar": 20, shahbagh: 20, "dhaka-university": 30, "bangladesh-secretariat": 30, motijheel: 40, kamalapur: 40 },
  farmgate: { "uttara-north": 70, "uttara-center": 60, "uttara-south": 60, pallabi: 40, "mirpur-11": 40, "mirpur-10": 30, kazipara: 30, shewrapara: 20, agargaon: 20, "bijoy-sarani": 20, farmgate: 0, "karwan-bazar": 20, shahbagh: 20, "dhaka-university": 20, "bangladesh-secretariat": 20, motijheel: 30, kamalapur: 40 },
  "karwan-bazar": { "uttara-north": 80, "uttara-center": 70, "uttara-south": 60, pallabi: 50, "mirpur-11": 50, "mirpur-10": 40, kazipara: 40, shewrapara: 30, agargaon: 30, "bijoy-sarani": 20, farmgate: 20, "karwan-bazar": 0, shahbagh: 20, "dhaka-university": 20, "bangladesh-secretariat": 20, motijheel: 30, kamalapur: 30 },
  shahbagh: { "uttara-north": 80, "uttara-center": 80, "uttara-south": 70, pallabi: 60, "mirpur-11": 60, "mirpur-10": 50, kazipara: 40, shewrapara: 30, agargaon: 30, "bijoy-sarani": 20, farmgate: 20, "karwan-bazar": 20, shahbagh: 0, "dhaka-university": 20, "bangladesh-secretariat": 20, motijheel: 20, kamalapur: 30 },
  "dhaka-university": { "uttara-north": 90, "uttara-center": 80, "uttara-south": 70, pallabi: 60, "mirpur-11": 60, "mirpur-10": 50, kazipara: 40, shewrapara: 40, agargaon: 30, "bijoy-sarani": 30, farmgate: 20, "karwan-bazar": 20, shahbagh: 20, "dhaka-university": 0, "bangladesh-secretariat": 20, motijheel: 20, kamalapur: 20 },
  "bangladesh-secretariat": { "uttara-north": 90, "uttara-center": 90, "uttara-south": 80, pallabi: 70, "mirpur-11": 70, "mirpur-10": 60, kazipara: 50, shewrapara: 40, agargaon: 40, "bijoy-sarani": 30, farmgate: 20, "karwan-bazar": 20, shahbagh: 20, "dhaka-university": 20, "bangladesh-secretariat": 0, motijheel: 20, kamalapur: 20 },
  motijheel: { "uttara-north": 100, "uttara-center": 90, "uttara-south": 90, pallabi: 80, "mirpur-11": 70, "mirpur-10": 60, kazipara: 60, shewrapara: 50, agargaon: 50, "bijoy-sarani": 40, farmgate: 30, "karwan-bazar": 30, shahbagh: 20, "dhaka-university": 20, "bangladesh-secretariat": 20, motijheel: 0, kamalapur: 20 },
  kamalapur: { "uttara-north": 100, "uttara-center": 100, "uttara-south": 90, pallabi: 90, "mirpur-11": 80, "mirpur-10": 70, kazipara: 60, shewrapara: 50, agargaon: 50, "bijoy-sarani": 40, farmgate: 40, "karwan-bazar": 30, shahbagh: 30, "dhaka-university": 20, "bangladesh-secretariat": 20, motijheel: 20, kamalapur: 0 },
};

export const FARE_SOURCES: SourceRef[] = [SOURCES.dhakaMetroRailFares, SOURCES.metroDhakaFares];

export const PASS_SOURCES: SourceRef[] = [SOURCES.metroDhakaPass, SOURCES.metroDhakaFares, SOURCES.dhakaMetroRailFares];

export const SCHEDULE_SOURCES: SourceRef[] = [SOURCES.metroDhakaSchedule, SOURCES.dmtclServiceHours];

export const SCHEDULE_BY_DAY = [
  { day: "Sunday – Thursday", first: "06:30 / 07:15", last: "21:50 / 22:30", note: "Intervals of 5–20 minutes." },
  { day: "Friday", first: "15:00 / 15:20", last: "21:50 / 22:30", note: "No morning service." },
  { day: "Saturday", first: "06:30 / 07:15", last: "21:50 / 22:30", note: "Intervals of 8–20 minutes." },
] as const;

export const INTERVAL_BANDS: Record<"sundayToThursday" | "friday" | "saturday", Record<string, [string, string][]>> = {
  sundayToThursday: {
    "Uttara North → Motijheel": [
      ["06:30 – 07:10", "20 min"], ["07:11 – 07:30", "10 min"], ["07:31 – 08:10", "8 min"],
      ["08:11 – 10:00", "5 min"], ["10:01 – 11:06", "6 min"], ["11:07 – 15:54", "8 min"],
      ["15:55 – 16:30", "6 min"], ["16:31 – 19:05", "5 min"], ["19:06 – 20:11", "6 min"],
      ["20:12 – 21:06", "8 min"], ["21:07 – 21:33", "15 min"], ["21:34 – 21:50", "20 min"],
    ],
    "Motijheel → Uttara North": [
      ["07:15 – 08:04", "10 min"], ["08:05 – 08:45", "8 min"], ["08:46 – 10:35", "5 min"],
      ["10:36 – 11:41", "6 min"], ["11:42 – 16:29", "8 min"], ["16:30 – 17:05", "6 min"],
      ["17:06 – 19:40", "5 min"], ["19:41 – 20:46", "6 min"], ["20:47 – 21:26", "8 min"],
      ["21:27 – 21:45", "10 min"], ["21:46 – 22:30", "15 min"],
    ],
  },
  friday: {
    "Uttara North → Motijheel": [
      ["15:00 – 16:36", "8 min"], ["16:37 – 18:42", "6 min"], ["18:43 – 20:18", "8 min"],
      ["20:19 – 21:00", "10 min"], ["21:01 – 21:30", "15 min"], ["21:31 – 21:50", "20 min"],
    ],
    "Motijheel → Uttara North": [
      ["15:20 – 17:11", "8 min"], ["17:12 – 19:17", "6 min"], ["19:18 – 20:53", "8 min"],
      ["20:54 – 21:40", "10 min"], ["21:41 – 22:10", "15 min"], ["22:11 – 22:30", "20 min"],
    ],
  },
  saturday: {
    "Uttara North → Motijheel": [
      ["06:30 – 07:25", "20 min"], ["07:26 – 07:49", "12 min"], ["07:50 – 08:39", "10 min"],
      ["08:40 – 10:39", "8 min"], ["10:40 – 15:29", "10 min"], ["15:30 – 16:25", "8 min"],
      ["16:26 – 18:55", "6 min"], ["18:56 – 19:51", "8 min"], ["19:52 – 21:30", "15 min"],
      ["21:31 – 21:50", "20 min"],
    ],
    "Motijheel → Uttara North": [
      ["07:15 – 08:24", "12 min"], ["08:25 – 09:14", "10 min"], ["09:15 – 11:14", "8 min"],
      ["11:15 – 16:04", "10 min"], ["16:05 – 17:00", "8 min"], ["17:01 – 19:30", "6 min"],
      ["19:31 – 20:26", "8 min"], ["20:27 – 21:40", "10 min"], ["21:41 – 22:10", "15 min"],
      ["22:11 – 22:30", "20 min"],
    ],
  },
};
