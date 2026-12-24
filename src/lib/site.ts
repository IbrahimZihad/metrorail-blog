export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://metrorail-blog.vercel.app";
export const SITE_NAME = "Dhaka Metro Blog";
export const SITE_TAGLINE = "Dhaka Metro Rail fares, timetables, passes, routes, and live news";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`;
export const SITE_LOCALE_EN = "en_US";
export const SITE_LOCALE_BN = "bn_BD";
export const PUBLISHER = {
  name: "Dhaka Metro Blog",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  sameAs: [
    "https://dmtcl.gov.bd/",
    "https://en.wikipedia.org/wiki/Dhaka_Metro_Rail",
  ],
};
export const CONTACT_EMAIL = "editor@dhakametroblog.example";
