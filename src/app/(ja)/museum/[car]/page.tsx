import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MuseumExhibit } from "@/components/site/Museum";
import { EXHIBITS, exhibitById, exhibitThumb } from "@/lib/museum";
import { SHOW_MUSEUM } from "@/lib/siteConfig";

type Props = { params: Promise<{ car: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => EXHIBITS.map((e) => ({ car: e.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = exhibitById((await params).car);
  if (!e) return {};
  const title = `${e.car.name}（${e.year}年・${e.driver.ja}）を3Dで見る`;
  const description = `${e.year}年の${e.team.ja} ${e.car.name}、${e.driver.ja}の${e.number}番。${e.lead}。指で回して好きな角度から見られます。`;
  return {
    title,
    description,
    alternates: { canonical: `/museum/${e.id}` },
    openGraph: { title, description, images: [exhibitThumb(e)] },
  };
}

export default async function ExhibitPage({ params }: Props) {
  const e = exhibitById((await params).car);
  if (!SHOW_MUSEUM || !e) notFound();
  return <MuseumExhibit id={e.id} />;
}
