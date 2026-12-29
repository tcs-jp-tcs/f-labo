import type { Metadata } from "next";
import { Entry, PageTitle } from "@/components/site/Blocks";
import { WRAP } from "@/components/site/layoutClass";
import { GARAGE_NAME, SHOW_MUSEUM, SHOW_QUIZ } from "@/lib/siteConfig";

export const metadata: Metadata = { title: "メニュー", robots: { index: false, follow: true } };

const ITEMS: [href: string, title: string, sub?: string][] = [
  ["/news", "ニュース"],
  ["/schedule", "2027年カレンダー"],
  ["/circuits", "サーキット図鑑", "コース図で、全コースを見る"],
  ["/results", "結果"],
  ["/standings", "順位"],
  ["/garage", GARAGE_NAME.ja, "チームとドライバーを覗く"],
  ...(SHOW_MUSEUM ? [["/museum", "ミュージアム", "往年の名車を3Dで回して見る"] as [string, string, string]] : []),
  ["/season/2026", "2026年の振り返り", "最終戦、残り2周の逆転劇"],
  ["/review", "レースレビュー", "1戦ずつ振り返る"],
  ...(SHOW_QUIZ ? [["/quiz", "Fラボ検定", "F1クイズ"] as [string, string, string]] : []),
  ["/about", "運営者情報"],
  ["/contact", "お問い合わせ"],
];

export default function MenuPage() {
  return (
    <>
      <PageTitle title="メニュー" />
      <div className={`${WRAP} lg:grid lg:grid-cols-2 lg:gap-x-3 lg:py-3`}>
        {ITEMS.map(([href, title, sub]) => (
          <Entry key={href} href={href} title={title} sub={sub} />
        ))}
      </div>
    </>
  );
}
