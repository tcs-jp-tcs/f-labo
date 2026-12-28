import type { Metadata, Viewport } from "next";
import RootFrame from "@/components/site/RootFrame";
import { SITE_URL } from "@/lib/siteConfig";
import "../globals.css";

const DESCRIPTION =
  "F1の最新ニュース、2027年カレンダーと決勝の時刻、サーキット図鑑、レース結果、順位、全11チームのピットガレージ。時刻は見る人の国の時間に、言語は109の言語に切り替えられます。";

export const metadata: Metadata = {
  title: {
    default: "フォーミュラ研究所（Fラボ）| F1のニュース・カレンダー・サーキット図鑑",
    template: "%s | フォーミュラ研究所（Fラボ）",
  },
  description: DESCRIPTION,
  keywords: ["F1", "F1 2027", "F1 カレンダー", "サーキット図鑑", "Fラボ", "フォーミュラ研究所"],
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "UACu_BUaPmtQN8EftcJ6LvwCDa0RBS_NFD2mphZ6shM",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Fラボ",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    siteName: "フォーミュラ研究所",
    locale: "ja_JP",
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
  return <RootFrame site="ja">{children}</RootFrame>;
}
