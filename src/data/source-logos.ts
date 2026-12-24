export type SourceBrand = {
  name: string;
  logo: string;
  color: string;
  initials: string;
};

/**
 * Local logo assets for reference websites and newspaper publishers.
 * Logos are stored in `public/logos` to avoid runtime hotlinking and to
 * keep the site working when external image hosts are unavailable.
 */
export const SOURCE_BRANDS: SourceBrand[] = [
  { name: "DMTCL", logo: "/logos/dmtcl-logo.png", color: "#006a4e", initials: "DM" },
  { name: "Dhaka Mass Transit Company Limited", logo: "/logos/dmtcl-logo.png", color: "#006a4e", initials: "DM" },
  { name: "DTCA", logo: "/logos/dtca-logo.png", color: "#0b5c3e", initials: "DT" },
  { name: "Dhaka Transport Coordination Authority", logo: "/logos/dtca-logo.png", color: "#0b5c3e", initials: "DT" },
  { name: "Wikipedia", logo: "/logos/wikipedia.png", color: "#334155", initials: "W" },
  { name: "Dhaka Metro Rail Guide", logo: "/logos/dhakametrorail.svg", color: "#006a4e", initials: "DM" },
  { name: "dhakametrorail.org", logo: "/logos/dhakametrorail.svg", color: "#006a4e", initials: "DM" },
  { name: "MetroDhaka", logo: "/logos/metrodhaka-full.png", color: "#0a7a4a", initials: "MD" },
  { name: "metrodhaka.com", logo: "/logos/metrodhaka.png", color: "#0a7a4a", initials: "MD" },
  { name: "The Daily Star", logo: "/logos/thedailystar-logo.svg", color: "#c8102e", initials: "DS" },
  { name: "Dhaka Tribune", logo: "/logos/dhakatribune.png", color: "#b91c1c", initials: "DT" },
  { name: "New Age", logo: "/logos/newagebd.png", color: "#b91c1c", initials: "NA" },
  { name: "Prothom Alo", logo: "/logos/prothomalo.png", color: "#d97706", initials: "PA" },
  { name: "bdnews24.com", logo: "/logos/bdnews24.png", color: "#e11d48", initials: "24" },
  { name: "The Business Standard", logo: "/logos/tbs.png", color: "#1d4ed8", initials: "BS" },
  { name: "The Financial Express", logo: "/logos/financialexpress.png", color: "#1e3a8a", initials: "FE" },
  { name: "Daily Sun", logo: "/logos/dailysun.png", color: "#ea580c", initials: "DS" },
  { name: "Daily Observer", logo: "/logos/dailyobserver.png", color: "#0369a1", initials: "DO" },
  { name: "Bangla Tribune", logo: "/logos/banglatribune.png", color: "#b91c1c", initials: "BT" },
  { name: "Jugantor", logo: "/logos/jugantor.png", color: "#166534", initials: "J" },
  { name: "BSS", logo: "/logos/bss.png", color: "#047857", initials: "BSS" },
  { name: "Bangladesh Sangbad Sangstha", logo: "/logos/bss.png", color: "#047857", initials: "BSS" },
  { name: "Kaler Kantho", logo: "/logos/kaleralo.png", color: "#b45309", initials: "KK" },
  { name: "AmaderShomoy", logo: "/logos/amadershomoy.png", color: "#0f766e", initials: "AS" },
  { name: "Risingbd", logo: "/logos/risingbd.png", color: "#dc2626", initials: "RB" },
  { name: "Ekattor Television", logo: "/logos/ekattor.png", color: "#7c3aed", initials: "ET" },
  { name: "Dhaka Mail", logo: "/logos/dhakamail.png", color: "#1e40af", initials: "DM" },
  { name: "The New Nation", logo: "/logos/newnation.png", color: "#1d4ed8", initials: "NN" },
  { name: "Boishakhi Online", logo: "/logos/boishakhi.png", color: "#be123c", initials: "BO" },
  { name: "Sarabangla", logo: "/logos/sarabangla.png", color: "#0d9488", initials: "SB" },
  { name: "NPB News", logo: "/logos/npb.png", color: "#334155", initials: "NP" },
  { name: "news24bd", logo: "/logos/news24bd.png", color: "#dc2626", initials: "24" },
  { name: "dailysakalbela", logo: "/logos/sakalbela.png", color: "#0f766e", initials: "SB" },
  { name: "dhakapost", logo: "/logos/dhakapost.png", color: "#b91c1c", initials: "DP" },
  { name: "CZN24", logo: "/logos/czn24.png", color: "#0284c7", initials: "CZ" },
  { name: "Shironam", logo: "/logos/shironam.png", color: "#7c3aed", initials: "SH" },
  { name: "Shomoyer Alo", logo: "/logos/shomoyeralo.png", color: "#d97706", initials: "SA" },
  { name: "Daily Sangbad", logo: "/logos/dailysangbad.png", color: "#1e3a8a", initials: "DS" },
  { name: "Alokito Bangladesh", logo: "/logos/alokito.png", color: "#059669", initials: "AB" },
  { name: "Eimattro", logo: "/logos/eimattro.png", color: "#2563eb", initials: "EM" },
  // Common publisher name variants from Google News RSS
  { name: "New Age BD", logo: "/logos/newagebd.png", color: "#b91c1c", initials: "NA" },
  { name: "Prothom Alo English", logo: "/logos/prothomalo.png", color: "#d97706", initials: "PA" },
  { name: "AmaderShomoy.com", logo: "/logos/amadershomoy.png", color: "#0f766e", initials: "AS" },
  { name: "dailysakalbela.com", logo: "/logos/sakalbela.png", color: "#0f766e", initials: "SB" },
  { name: "dhakapost.com", logo: "/logos/dhakapost.png", color: "#b91c1c", initials: "DP" },
  { name: "Risingbd.com", logo: "/logos/risingbd.png", color: "#dc2626", initials: "RB" },
  { name: "www.news24bd.tv", logo: "/logos/news24bd.png", color: "#dc2626", initials: "24" },
];

const FALLBACK_COLORS = [
  "#006a4e", "#0f766e", "#1d4ed8", "#b91c1c", "#7c3aed",
  "#d97706", "#0369a1", "#be123c", "#166534", "#334155",
];

export function sourceInitials(name: string): string {
  const clean = name.replace(/\([^)]*\)/g, "").replace(/[^\p{L}\p{N}\s]/gu, " ").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length === 0) return "N";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

export function sourceColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return FALLBACK_COLORS[hash % FALLBACK_COLORS.length];
}

/** Find a curated local logo by publisher name or source URL. */
export function getSourceBrand(name: string, url?: string): SourceBrand | null {
  const haystack = `${name} ${url ?? ""}`.toLowerCase();
  return (
    SOURCE_BRANDS.find((brand) => {
      const key = brand.name.toLowerCase();
      return haystack.includes(key) || (key.length > 5 && key.includes(name.trim().toLowerCase()) && name.trim().length > 3);
    }) ?? null
  );
}
