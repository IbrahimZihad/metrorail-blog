import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ALL_BASE_KEYWORDS, metaDescription } from "@/lib/seo";
import { SITE_DESCRIPTION, SITE_LOCALE_EN, SITE_LOCALE_BN, SITE_NAME, SITE_OG_IMAGE, SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const rootDescription = metaDescription(SITE_DESCRIPTION);
const rootTitle = `${SITE_NAME} | Dhaka Metro Rail Fares, Timetables & News`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: rootTitle,
    template: `%s | ${SITE_NAME}`,
  },
  description: rootDescription,
  applicationName: SITE_NAME,
  keywords: ALL_BASE_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Public transit and commuter information",
  alternates: {
    canonical: "/",
    languages: { en: "/", bn: "/", "x-default": "/" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: rootTitle,
    description: rootDescription,
    locale: SITE_LOCALE_EN,
    alternateLocale: [SITE_LOCALE_BN],
    images: [
      {
        url: SITE_OG_IMAGE,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${SITE_NAME} — Dhaka Metro Rail fares, timetables, passes and live news`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: rootTitle,
    description: rootDescription,
    images: [{ url: SITE_OG_IMAGE, alt: `${SITE_NAME} — Dhaka Metro Rail portal` }],
  },
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.YANDEX_SITE_VERIFICATION ? { yandex: process.env.YANDEX_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
  formatDetection: { telephone: false },
};

const themeInit = `(function(){try{var t=localStorage.getItem('dmb-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main-content" className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
