import type { Metadata, Viewport } from "next";
import RootFrame from "@/components/site/RootFrame";
import { SITE_NAME_EN, SITE_URL } from "@/lib/siteConfig";
import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: `F1 2027 calendar in your time zone and circuit guide | ${SITE_NAME_EN}`,
    template: `%s | ${SITE_NAME_EN}`,
  },
  description:
    "All 24 races of the 2027 F1 season with every session in your own time zone, plus track maps, lap records and notes for each circuit.",
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    siteName: SITE_NAME_EN,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0e",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootFrame site="en">{children}</RootFrame>;
}
