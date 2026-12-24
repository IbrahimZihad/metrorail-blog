export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://metrorail-blog.vercel.app";
export const SITE_NAME = "Dhaka Metro Blog";
export const SITE_TAGLINE = "Dhaka Metro Rail fares, timetables, passes, routes, and live news";
export const SITE_DESCRIPTION =
  "Dhaka Metro Blog is an independent Dhaka Metro Rail portal with the MRT Line 6 fare chart, MRT and Rapid Pass instructions, timetables, network map, all MRT line routes, commuter guides, and live news.";
export const SITE_OG_IMAGE = `${SITE_URL}/opengraph-image`;
export const SITE_LOCALE_EN = "en_US";
export const SITE_LOCALE_BN = "bn_BD";
export const PUBLISHER = {
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "Independent commuter information portal for Dhaka Metro Rail (DMTCL/MRT), publishing source-backed fares, passes, timetables, routes, and publisher-linked headlines.",
};
export const CONTACT_EMAIL = "editor@dhakametroblog.example";
