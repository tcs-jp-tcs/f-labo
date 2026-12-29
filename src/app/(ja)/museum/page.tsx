import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageTitle } from "@/components/site/Blocks";
import { WRAP } from "@/components/site/layoutClass";
import { MuseumHall } from "@/components/site/Museum";
import { T } from "@/components/site/Text";
import { SHOW_MUSEUM } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "ミュージアム F1の名車を3Dで見る",
  description: "往年のF1マシンを、指で回して好きな角度から見られる3Dの展示室。セナとプロストが戦ったマクラーレン・ホンダ MP4/5、MP4/5B、フェラーリ641を展示中。",
  alternates: { canonical: "/museum" },
};

export default function MuseumPage() {
  if (!SHOW_MUSEUM) notFound();
  return (
    <>
      <PageTitle title="ミュージアム" right={<T>往年の名車を3Dで</T>} />
      <div className={`${WRAP} lg:pb-8`}>
        <p className="px-4 py-3.5 text-[15px] leading-normal font-black lg:px-0 lg:py-5 lg:text-[22px]">
          <T>最初の展示は、セナ対プロスト。</T>
          <br />
          <T>車を押すと、好きな角度から見られます。</T>
        </p>
        <MuseumHall />
      </div>
    </>
  );
}
