import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/site/Blocks";
import { MuseumHall } from "@/components/site/Museum";
import { T } from "@/components/site/Text";
import { SHOW_MUSEUM } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "ミュージアム F1の名車を3Dで見る",
  description: "歴代のF1マシンを、指で回して好きな角度から見られる3Dの展示室。セナとプロストが戦ったマクラーレン・ホンダ MP4/5、MP4/5B、フェラーリ641、マンセルのウィリアムズFW14B、シューマッハのベネトンB195、フェルスタッペンのレッドブルRB19を展示中。",
  alternates: { canonical: "/museum" },
};

export default function MuseumPage() {
  if (!SHOW_MUSEUM) notFound();
  return (
    <>
      <PageTitle title="ミュージアム" right={<T>往年の名車を3Dで</T>} />
      <MuseumHall />
      <p className="bg-[#0b0b0d] px-4 pt-3 pb-7 text-center text-[15px] font-black lg:text-lg">
        <T>車を押すと、大きく出てきます。</T>
      </p>
    </>
  );
}
