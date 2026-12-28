import type { Metadata } from "next";
import { PageTitle, RaceTabs } from "@/components/site/Blocks";
import ResultsBrowser, { type ResultGp } from "@/components/site/ResultsBrowser";
import { Keep } from "@/components/site/Text";
import { getRecentResults } from "@/lib/results";
import { getActiveReviews } from "@/lib/reviews";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "F1レース結果",
  description: "F1の決勝・予選・スプリントの結果。全ドライバーの順位とタイムを、レースごとに見られます。",
  alternates: { canonical: "/results" },
};

export default async function ResultsPage() {
  const [results, reviews] = await Promise.all([getRecentResults(), getActiveReviews()]);

  // 1戦ごとにまとめる（display_order の順＝新しい順のまま）
  const gps: ResultGp[] = [];
  for (const r of results) {
    if (r.series !== "F1") continue;
    const year = Number(r.date.slice(0, 4));
    let gp = gps.find((g) => g.year === year && g.round === r.round);
    if (!gp) {
      gp = {
        year,
        round: r.round,
        name: r.gpName,
        reviewSlug: reviews.find((v) => v.category === "F1" && v.round === r.round && v.date.includes(String(year)))?.slug,
        sessions: [],
      };
      gps.push(gp);
    }
    gp.sessions.push({
      type: r.raceType ?? "決勝",
      note: r.note,
      rows: (r.fullResults?.length ? r.fullResults : r.podium).map((p) => ({ pos: p.pos, driver: p.driver, team: p.team, time: p.time })),
    });
  }

  return (
    <>
      <PageTitle title="レース" right={gps[0] && <Keep>{gps[0].year}</Keep>} />
      <RaceTabs />
      <ResultsBrowser gps={gps} />
    </>
  );
}
