import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TeamGarage from "@/components/site/TeamGarage";
import { driverByCode } from "@/lib/drivers";
import { TEAMS, teamById } from "@/lib/teams";

type Props = { params: Promise<{ team: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => TEAMS.map((t) => ({ team: t.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const team = teamById((await params).team);
  if (!team) return {};
  const drivers = team.drivers.map((c) => driverByCode(c)?.jaFull).join("、");
  return {
    title: `${team.ja}のガレージ 2027年のドライバーとチームの歴史`,
    description: `${team.ja}の2027年のドライバーは${drivers}。2026年は${team.result2026.pos}位・${team.result2026.points}点。F1初参戦の年、通算優勝、タイトル獲得の年も紹介。`,
    alternates: { canonical: `/garage/${team.id}` },
  };
}

export default async function TeamPage({ params }: Props) {
  const team = teamById((await params).team);
  if (!team) notFound();
  return <TeamGarage id={team.id} />;
}
