import type { Metadata } from "next";
import { MoreLink, PageTitle } from "@/components/site/Blocks";
import { WRAP } from "@/components/site/layoutClass";
import LapChart from "@/components/site/LapChart";

export const metadata: Metadata = {
  title: "2026年F1の振り返り 最終戦、残り2周の逆転劇",
  description: "2026年の最終戦アブダビGP。4番手スタートのフェルスタッペンが57周目に先頭へ。上位6人の順位の動きを1周ずつグラフで。",
  alternates: { canonical: "/season/2026" },
};

export default function Season2026Page() {
  return (
    <>
      <PageTitle title="2026年の振り返り" />
      <div className={`${WRAP} lg:pt-3 lg:pb-8`}>
        <LapChart />
        <div className="lg:grid lg:grid-cols-3 lg:gap-3 lg:pt-3">
          <MoreLink href="/standings" label="2026年の順位を見る" />
          <MoreLink href="/results" label="2026年の全レース結果を見る" />
          <MoreLink href="/review?year=2026" label="レースレビュー" />
        </div>
      </div>
    </>
  );
}
