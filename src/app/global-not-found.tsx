import type { Metadata } from "next";
import { siteFontClass } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "ページが見つかりません | フォーミュラ研究所（Fラボ）",
  robots: { index: false },
};

/** どのページにも当てはまらない URL の画面（ルートの layout が3つあるため、<html> ごと書く） */
export default function GlobalNotFound() {
  return (
    <html lang="ja" className={`${siteFontClass} h-full antialiased`}>
      <body className="flex min-h-full flex-col justify-center gap-4 bg-flabo-red p-6 text-white">
        <h1 className="text-3xl leading-tight font-black">
          ページが見つかりません
          <br />
          <span lang="en">Page not found</span>
        </h1>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className="flex min-h-14 max-w-sm items-center bg-ink px-4 text-lg font-black">
          ホームへ / Home
        </a>
      </body>
    </html>
  );
}
