import type { Metadata, Viewport } from "next";
import { Anton, Caveat, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import JsonLd from "@/components/JsonLd";
import { BIO, PHOTO, PROFILE, SITE_URL } from "@/lib/content";

const display = Anton({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

/* The signature wordmark — latin-ext carries the ř and á. */
const signature = Caveat({
  subsets: ["latin", "latin-ext"],
  weight: ["700"],
  variable: "--font-signature",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — ${PROFILE.role}`,
    template: `%s | ${PROFILE.name}`,
  },
  description: BIO.short,
  applicationName: PROFILE.name,
  keywords: [
    "Matyáš Mlnařík",
    "Matyas Mlnarik",
    "kdo je Matyáš Mlnařík",
    "Mlnařík vývojář",
    "Hope To See",
    "embedded C",
    "firmware",
    "Next.js",
    "Supabase",
    "CNC",
    "hardware engineering",
    "Techta",
    "Česká hlavička",
  ],
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  alternates: { canonical: "/" },
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: BIO.short,
    type: "profile",
    firstName: "Matyáš",
    lastName: "Mlnařík",
    url: SITE_URL,
    siteName: PROFILE.name,
    locale: "cs_CZ",
    images: [
      {
        url: PHOTO.src,
        width: PHOTO.width,
        height: PHOTO.height,
        alt: PHOTO.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: BIO.short,
    images: [PHOTO.src],
  },
};

export const viewport: Viewport = {
  themeColor: "#08090C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="cs"
      className={`${display.variable} ${sans.variable} ${signature.variable}`}
    >
      <body className="bg-night text-chalk">
        <JsonLd />
        <SmoothScroll />
        <a
          href="#uvod"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[100] focus:rounded-full focus:bg-neon focus:px-5 focus:py-2 focus:text-sm focus:font-bold focus:uppercase focus:text-night"
        >
          Přeskočit na obsah
        </a>
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
