import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CircuitView from "@/components/site/CircuitView";
import { altLinks } from "@/lib/altLinks";
import { getCircuitDetail } from "@/lib/circuitGuide";

export const revalidate = 0;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = await getCircuitDetail(slug);
  if (!d) return { title: "F1 circuit guide" };
  return {
    title: `${d.nameEn} track map, lap record and 2027 schedule`,
    description:
      d.data.characterEn?.slice(0, 155) ??
      `Track map, lap length and lap record for ${d.nameEn}${d.guide.round ? `, round ${d.guide.round} of the 2027 F1 season, with session times in your time zone` : ""}.`,
    alternates: altLinks(`/circuits/${slug}`, `/en/circuits/${slug}`, "en"),
  };
}

export default async function EnglishCircuitPage({ params }: Props) {
  const { slug } = await params;
  const detail = await getCircuitDetail(slug);
  if (!detail) notFound();
  return <CircuitView detail={detail} />;
}
