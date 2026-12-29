import type { Metadata } from "next";
import Section from "@/components/Section";
import ReviewCard from "@/components/ReviewCard";
import { PageTitle, RaceTabs } from "@/components/site/Blocks";
import { getActiveReviews } from "@/lib/reviews";

// レビューはSupabaseの最新状態を常に反映（静的化させない）
export const revalidate = 0;

export const metadata: Metadata = {
  title: "F1レースレビュー",
  description: "F1の全レースを1戦ずつ振り返る、Fラボ独自のレビュー記事。",
  alternates: { canonical: "/review" },
};

export default async function ReviewPage() {
  const items = (await getActiveReviews()).filter((r) => r.category === "F1");

  return (
    <>
      <PageTitle title="レース" />
      <RaceTabs />
      <Section>
        <p className="mb-5 text-sm text-flabo-grey">Fラボ独自の視点でまとめるレース後の振り返り記事。</p>
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <ReviewCard key={r.slug} item={r} />
          ))}
        </div>
      </Section>
    </>
  );
}
