import type { Metadata } from "next";
import { Entry, Heading, MoreLink, Note, ZoneName } from "@/components/site/Blocks";
import { WRAP } from "@/components/site/layoutClass";
import { CalendarRows, LaunchRows, RoundBanner } from "@/components/site/Season";
import { T } from "@/components/site/Text";
import { TrackHero, TrackNote } from "@/components/site/Track";
import { altLinks } from "@/lib/altLinks";
import { getCircuitGuides } from "@/lib/circuitGuide";
import { LAUNCHES, ROUNDS, nextRound } from "@/lib/season2027";

export const revalidate = 0;

export const metadata: Metadata = { alternates: altLinks("/", "/en", "en") };

/** 英語の入口。海外の人が検索から入ってくる最初の画面 */
export default async function EnglishHome() {
  const now = Date.now();
  const next = nextRound(now) ?? ROUNDS[0];
  const guide = (await getCircuitGuides()).find((g) => g.slug === next.slug);
  const showLaunches = now < LAUNCHES[LAUNCHES.length - 1].day + 10 * 86_400_000;
  return (
    <div className={`${WRAP} flex flex-col gap-3 lg:pt-1 lg:pb-8`}>
      <div className="lg:grid lg:grid-cols-[1.4fr_1fr] lg:gap-3">
        <div className="flex flex-col">
          <section className="flex-1 bg-flabo-red">
            <h1 className="px-4 pt-[18px] pb-1.5 text-[26px] leading-tight font-black text-balance lg:text-[40px]">
              <T>2027年のF1を、自分の国の時間で</T>
            </h1>
            {guide && (
              <>
                <TrackHero guide={guide} className="max-h-[230px] lg:max-h-[420px]" />
                <TrackNote guide={guide} />
              </>
            )}
          </section>
          <RoundBanner round={next} label={next.round === 1 ? "開幕戦" : "次のレース"} size="text-[76px]" />
        </div>
        <div>
          <Heading title="2027年カレンダー" right={<ZoneName />} />
          <CalendarRows rounds={ROUNDS.slice(next.round - 1, next.round + 7)} />
          <MoreLink href="/schedule" label="全24戦のカレンダーを見る" />
        </div>
      </div>
      <div className="flex flex-col gap-3 lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-start">
        {showLaunches && (
          <div>
            <Heading title="新車発表の予定" />
            <LaunchRows />
            <Note>ほかの8チームは、単独の発表日がまだ決まっていません。発表の日は、現地の日付です。</Note>
          </div>
        )}
        <div>
          <Entry href="/circuits" title="サーキット図鑑" sub="コース図で、全コースを見る" />
          <Entry href="/news" title="最新ニュース（日本語）" sub="地球のボタンで好きな言語に訳せます" />
        </div>
      </div>
    </div>
  );
}
