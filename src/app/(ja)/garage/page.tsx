import type { Metadata } from "next";
import { MoreLink, PageTitle } from "@/components/site/Blocks";
import { WRAP } from "@/components/site/layoutClass";
import GarageDoors from "@/components/site/GarageDoors";
import { T } from "@/components/site/Text";
import { GARAGE_NAME, SHOW_MUSEUM } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: `${GARAGE_NAME.ja} F1全11チームとドライバー`,
  description: "2027年F1の全11チーム。ロゴを押すとガレージが開いて、2027年のドライバーと、初参戦の年・通算優勝・タイトルといったチームの歴史が見られます。",
  alternates: { canonical: "/garage" },
};

export default function GaragePage() {
  return (
    <>
      <PageTitle title={GARAGE_NAME.ja} right={<T>11チーム</T>} />
      <div className={`${WRAP} lg:pb-8`}>
        <p className="px-4 py-3.5 text-[15px] leading-normal font-black lg:px-0 lg:py-5 lg:text-[22px]">
          <T>チームとドライバーは、いま覗けます。</T>
          <br />
          <T>2027年のマシンは、発表のあと順番に登場。</T>
        </p>
        <GarageDoors />
        {SHOW_MUSEUM && <MoreLink href="/museum" label="往年の名車はミュージアムへ" />}
      </div>
    </>
  );
}
