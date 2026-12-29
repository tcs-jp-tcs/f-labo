import type { Metadata } from "next";
import Section from "@/components/Section";
import ReviewCard from "@/components/ReviewCard";
import { PageTitle, RaceTabs } from "@/components/site/Blocks";
import { ReviewYearRow } from "@/components/site/ReviewYears";
import { T } from "@/components/site/Text";
import { getActiveReviews } from "@/lib/reviews";

// レビューはSupabaseの最新状態を常に反映（静的化させない）
export const revalidate = 0;

export const metadata: Metadata = {
  title: "F1レースレビュー",
  description: "F1の全レースを1戦ずつ振り返る、Fラボ独自のレビュー記事。",
  alternates: { canonical: "/review" },
};

type Props = { searchParams: Promise<{ year?: string }> };

/** レビューのシーズン（日付は「2026年11月30日」の形） */
const yearOf = (date: string) => Number(date.slice(0, 4));

export default async function ReviewPage({ searchParams }: Props) {
  const [{ year }, all] = await Promise.all([searchParams, getActiveReviews()]);
  const items = all.filter((r) => r.category === "F1");
  // 2027年は記事がまだ無くても並べる
  const years = [...new Set([2027, ...items.map((r) => yearOf(r.date))])].sort((a, b) => b - a);

  return (
    <>
      <PageTitle title="レース" />
      <RaceTabs />
      <Section>
        <p className="mb-4 text-[15px] font-bold">
          <T>年を押すと、その年のレースレビューが開きます。</T>
        </p>
        <div className="flex flex-col gap-1">
          {years.map((y) => {
            const list = items.filter((r) => yearOf(r.date) === y);
            const open = year === String(y);
            return (
              <div key={y}>
                <ReviewYearRow year={y} count={list.length} open={open} />
                {open && list.length > 0 && (
                  <div className="grid grid-cols-1 gap-3.5 py-3.5 md:grid-cols-2 lg:grid-cols-3">
                    {list.map((r) => (
                      <ReviewCard key={r.slug} item={r} />
                    ))}
                  </div>
                )}
                {open && list.length === 0 && (
                  <p className="bg-panel p-4 text-[15px]">
                    <T>まだレビューはありません。開幕戦のあとに載せます。</T>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Section>
    </>
  );
}
