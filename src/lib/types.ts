export type SourceRef = {
  sourceName: string;
  sourceUrl: string;
  publishedAt?: string;
  fetchedAt: string;
  note?: string;
  logo?: string;
  domain?: string;
};

export type LineStatus = "Operational" | "Under construction" | "Planned" | "Approved";

export type Station = {
  id: string;
  name: string;
  nameBn?: string;
  lineId: string;
  order: number;
  status: "Operational" | "Under construction" | "Planned";
  area?: string;
  notes?: string;
  sources: SourceRef[];
};

export type MrtLine = {
  id: string;
  name: string;
  nameBn?: string;
  status: LineStatus;
  lengthKm?: number;
  stationsCount?: number;
  route?: string;
  routeStations?: string[];
  interchanges?: string[];
  description: string;
  descriptionBn?: string;
  stations: string[]; // station ids
  color: string;
  sources: SourceRef[];
  updatedAt: string;
};

export type Guide = {
  slug: string;
  title: string;
  titleBn?: string;
  excerpt: string;
  excerptBn?: string;
  category: "Operations" | "Expansion" | "Fares & Passes" | "Safety & Policy" | "Guide";
  tags: string[];
  language: "en" | "bn";
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  sources: SourceRef[];
  body: string;
};

export type NewsItem = {
  id: string;
  title: string;
  url: string;
  canonicalUrl: string;
  source: string;
  publishedAt: string;
  fetchedAt: string;
  snippet: string;
  language: "en" | "bn";
  image?: string;
  query: string;
};
