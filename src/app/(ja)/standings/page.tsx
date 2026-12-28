import type { Metadata } from "next";
import { PageTitle } from "@/components/site/Blocks";
import StandingsView from "@/components/site/StandingsView";
import { getStandings } from "@/lib/standings";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "F1順位表 ドライバーとチーム",
  description: "F1の年間順位。ドライバーとチームの得点を、いちばん上との差がひと目でわかる形で。",
  alternates: { canonical: "/standings" },
};

export default async function StandingsPage() {
  const { F1 } = await getStandings();
  return (
    <>
      <PageTitle title="順位" right={F1.note} />
      <StandingsView drivers={F1.drivers} teams={F1.teams} />
    </>
  );
}
