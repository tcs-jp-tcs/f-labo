import type { Metadata } from "next";
import AffiliateBannerList from "@/components/AffiliateBannerList";
import EmbedList from "@/components/EmbedList";
import { Entry, Heading, MoreLink, Note, PageTitle, ZoneName } from "@/components/site/Blocks";
import { WRAP } from "@/components/site/layoutClass";
import { LeadNews, NewsRow } from "@/components/site/News";
import { CalendarRows, LaunchRows, SeasonCountdown, SessionClock, SessionRows, UpNext } from "@/components/site/Season";
import { Keep, Name, Place, T } from "@/components/site/Text";
import { TrackHero, TrackNote } from "@/components/site/Track";
import { getAffiliateBanners } from "@/lib/affiliateBanners";
import { altLinks } from "@/lib/altLinks";
import SnsLinks from "@/components/site/SnsLinks";
import { getCircuitGuides } from "@/lib/circuitGuide";
import { getActiveEmbeds } from "@/lib/embeds";
import { getActiveNews } from "@/lib/news";
import { LAUNCHES, ROUNDS, nextRound, raceWeekRound } from "@/lib/season2027";
import { GARAGE_NAME, SHOW_AFFILIATE_BANNERS, SHOW_MUSEUM } from "@/lib/siteConfig";

// ニュースと日数を、いつも最新の状態で出す（静的化させない）
export const revalidate = 0;

export const metadata: Metadata = { alternates: altLinks("/", "/en", "ja") };

const DAY = 86_400_000;

export default async function HomePage() {
  const now = Date.now();
  const [news, embeds, topBanners, midBanners] = await Promise.all([
    getActiveNews("F1"),
    getActiveEmbeds(),
    SHOW_AFFILIATE_BANNERS ? getAffiliateBanners("top") : [],
    SHOW_AFFILIATE_BANNERS ? getAffiliateBanners("mid") : [],
  ]);
  const [lead, ...rest] = news;
  const week = raceWeekRound(now);
  const guide = week && (await getCircuitGuides()).find((g) => g.slug === week.slug);
  const next = nextRound(now);
  const upcoming = next ? ROUNDS.slice(next.round - 1) : [];
  // 新車発表の予定は、最後の発表が終わって10日たつまで出す
  const showLaunches = now < LAUNCHES[LAUNCHES.length - 1].day + 10 * DAY;
  const beforeOpener = now < ROUNDS[0].fp1;

  return (
    <div className="flex flex-col gap-3 lg:pt-1 lg:pb-8">
      {topBanners.length > 0 && (
        <div className={`${WRAP} px-4 pt-3`}>
          <AffiliateBannerList banners={topBanners} />
        </div>
      )}

      {/* レースの週だけ、そのコースとカウントダウンがいちばん上に来る */}
      {week && guide && (
        <div>
          <PageTitle
            title={<Place ja={week.ja} en={week.en} gp />}
            right={
              <>
                <T>今週末</T> <Name ja={guide.ja} en={guide.en} />
              </>
            }
          />
          <div className={`${WRAP} lg:grid lg:grid-cols-[1.4fr_1fr] lg:gap-3`}>
            <div className="bg-flabo-red">
              <TrackHero guide={guide} />
              <TrackNote guide={guide} />
            </div>
            <div>
              <SessionClock round={week} />
              <Heading title="週末の予定" right={<ZoneName />} />
              <SessionRows round={week} />
              <MoreLink href={`/circuits/${week.slug}`} label="サーキット図鑑" />
            </div>
          </div>
        </div>
      )}

      {lead && (
        <div className={`${WRAP} lg:grid lg:grid-cols-[1.7fr_1fr] lg:gap-3`}>
          <LeadNews item={lead} />
          <div className="flex flex-col">
            {rest.slice(0, 4).map((n, i) => (
              <div key={n.id} className={`flex-1 ${i === 3 ? "hidden lg:flex" : "flex"}`}>
                <NewsRow item={n} />
              </div>
            ))}
            <MoreLink href="/news" label="ニュースをもっと見る" />
          </div>
        </div>
      )}

      {beforeOpener && (
        <div className={`${WRAP} lg:grid lg:grid-cols-2 lg:items-stretch lg:gap-3`}>
          <UpNext initialNow={now} />
          <SeasonCountdown />
        </div>
      )}

      {upcoming.length > 0 && (
        <div className={`${WRAP} flex flex-col gap-3 lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-start`}>
          <div>
            <Heading title="2027年カレンダー" right={<ZoneName />} />
            <CalendarRows rounds={upcoming.slice(0, showLaunches ? 5 : 4)} />
            <MoreLink href="/schedule" label="全24戦のカレンダーを見る" />
          </div>
          {showLaunches && (
            <div>
              <Heading title="新車発表の予定" />
              <LaunchRows />
              <Note>ほかの8チームは、単独の発表日がまだ決まっていません。発表の日は、現地の日付です。</Note>
            </div>
          )}
        </div>
      )}

      <div className={`${WRAP} lg:grid ${SHOW_MUSEUM ? "lg:grid-cols-4" : "lg:grid-cols-3"} lg:gap-3`}>
        <Entry href="/garage" title={GARAGE_NAME.ja} sub="チームとドライバーを覗く" />
        {SHOW_MUSEUM && <Entry href="/museum" title="ミュージアム" sub="往年の名車を3Dで回して見る" />}
        <Entry href="/circuits" title="サーキット図鑑" sub="コース図で、全コースを見る" />
        <Entry href="/season/2026" title="2026年の振り返り" sub="最終戦、残り2周の逆転劇" />
      </div>

      {/* 動画（DB: embeds）と広告（DB: affiliate_banners）。差し替えは DB だけでできる。広告を出すかは siteConfig */}
      {embeds.length > 0 && (
        <div className={WRAP}>
          <h2 className="px-4 pt-3 pb-2 text-2xl font-extrabold">
            <Keep className="num">FOLLOW F-LABO</Keep>
          </h2>
          <div className="flex flex-col gap-5 px-4 pb-5">
            <SnsLinks />
            <EmbedList embeds={embeds} />
          </div>
        </div>
      )}
      {midBanners.length > 0 && (
        <div className={`${WRAP} px-4`}>
          <AffiliateBannerList banners={midBanners} />
        </div>
      )}
    </div>
  );
}
