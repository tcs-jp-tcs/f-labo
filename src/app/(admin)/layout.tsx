import { Noto_Sans_JP } from "next/font/google";
import { SITE_URL } from "@/lib/siteConfig";
import type { Metadata } from "next";
import "../globals.css";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };

/** 管理画面の <html>。サイトのヘッダーや言語の切り替えは入れない */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${notoSansJp.variable} h-full antialiased`}>
      <body className="min-h-full">
        <main className="relative z-[1]">{children}</main>
      </body>
    </html>
  );
}
