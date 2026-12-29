import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CircuitView from "@/components/site/CircuitView";
import { altLinks } from "@/lib/altLinks";
import { getCircuitDetail, getCircuitReview } from "@/lib/circuitGuide";

// 図鑑はSupabaseの最新状態を常に反映（静的化させない）
export const revalidate = 0;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = await getCircuitDetail(slug);
  if (!d) return { title: "サーキット図鑑" };
  return {
    title: `${d.nameJa}（${d.guide.country.ja}）のコース図と記録`,
    description:
      d.data.characterJa?.slice(0, 110) ??
      `${d.nameJa}のコース図、1周の長さ、最速ラップ記録。${d.guide.round ? `2027年F1 第${d.guide.round}戦 ${d.guide.country.ja}GPの全セッションの時刻も。` : ""}`,
    alternates: altLinks(`/circuits/${slug}`, `/en/circuits/${slug}`, "ja"),
  };
}

export default async function CircuitDetailPage({ params }: Props) {
  const { slug } = await params;
  const [detail, review] = await Promise.all([getCircuitDetail(slug), getCircuitReview(slug)]);
  if (!detail) notFound();
  return <CircuitView detail={detail} review={review} />;
}
