import Link from "next/link";
import HeroFeature from "@/components/HeroFeature";
import PodiumCard from "@/components/PodiumCard";
import SnsCard from "@/components/SnsCard";
import VideoCard from "@/components/VideoCard";
import EmbedList from "@/components/EmbedList";
import AffiliateBannerList from "@/components/AffiliateBannerList";
import ScheduleList from "@/components/ScheduleList";
import NewsCard from "@/components/NewsCard";
import StandingsCard from "@/components/StandingsCard";
import SectionHeader from "@/components/SectionHeader";
import Section from "@/components/Section";
import MainLogo from "@/components/MainLogo";
import NewSiteNotice from "@/components/NewSiteNotice";
import type { ScheduleItem } from "@/lib/data";
import { getActiveNews } from "@/lib/news";
import { getActiveEmbeds } from "@/lib/embeds";
import { getRecentResults } from "@/lib/results";
import { getSchedules, selectNextRace } from "@/lib/schedules";
import { getStandings } from "@/lib/standings";
import { getAffiliateBanners } from "@/lib/affiliateBanners";
import { isSeriesVisible } from "@/lib/displayConfig";

// 【応急処置】YouTubeチャンネル削除（ポリシー誤検知・再審査請求中）に伴い、
// ホームの「人気動画」セクション（YouTube Short埋め込み）を一旦非表示にする。
// チャンネル復活時は true に戻すだけで元通り表示される。
const SHOW_YOUTUBE_SECTION = false;

// ホームのニュース（ヒーロー＋最新3件）をSupabaseの最新状態で反映（静的化させない）
export const revalidate = 0;

export default async function HomePage() {
  const homeNews = await getActiveNews();
  const [recentResults, schedules, standings, embeds, topBanners, midBanners] =
    await Promise.all([
      getRecentResults(),
      getSchedules(),
      getStandings(),
      getActiveEmbeds(),
      getAffiliateBanners("top"),
      getAffiliateBanners("mid"),
    ]);
  const featuredNews = homeNews[0];
  const restHomeNews = homeNews.slice(1, 4);
  // 結果ページと同じ基準：display_order 昇順の先頭を表示する（FP/予選/スプリント/決勝いずれも対象）。
  // カテゴリ表示制御（displayConfig）に従い、表示対象シリーズ（現状F1のみ）の最新結果に固定する。
  const sidebarResult =
    recentResults.find((r) => isSeriesVisible(r.series)) ?? recentResults[0];

  // NEXT RACE：現在日時を基準に「次に開催される（まだ終わっていない）F1レース」を
  // schedules から自動取得する（決勝の startUtc で終了判定。is_weekend/status の手動
  // フラグには依存しない）。終了したレースは掴まない。
  const nextRace = selectNextRace(schedules);
  const nextRaceItems: ScheduleItem[] = nextRace
    ? [{ ...nextRace, status: "next" as const }]
    : [];
  const f1Standings = standings.F1;

  return (
    <>
      {/* Amazonアフィリエイトバナー（最上部・ヘッダー直下）。DB: affiliate_banners placement='top'。
          表示対象0件ならセクションごと非表示（空白を残さない）。 */}
      {topBanners.length > 0 && (
        <div className="max-w-[1280px] mx-auto px-6 pt-6 relative z-[1]">
          <AffiliateBannerList banners={topBanners} />
        </div>
      )}

      {/* Hero */}
      <section className="max-w-[1280px] mx-auto px-6 pt-8 pb-4 relative z-[1]">
        <div className="text-center mb-8 flex flex-col items-center">
          <MainLogo width={325} />
          <h2
            className="mt-4 text-xl md:text-2xl"
            style={{
              fontFamily: "var(--font-mplus-1p), sans-serif",
              fontWeight: 400,
              letterSpacing: "0.2em",
              backgroundImage:
                "linear-gradient(180deg, #e8e8e8 0%, #c5cad6 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
              textShadow: "0 1px 2px rgba(0,0,0,0.5)",
            }}
          >
            フォーミュラ研究所
          </h2>
          <p className="text-xs md:text-sm text-flabo-grey mt-2.5">
            F1・F2・F3・スーパーフォーミュラ
          </p>
          <NewSiteNotice />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-5">
          {featuredNews && <HeroFeature item={featuredNews} />}
          <div className="flex flex-col gap-3.5">
            <PodiumCard
              title={`🏆 ${sidebarResult.gpName}${
                sidebarResult.raceType ? ` ${sidebarResult.raceType}` : ""
              } 結果`}
              podium={sidebarResult.podium}
              note={sidebarResult.note}
              category={sidebarResult.series}
            />
            <SnsCard />
          </div>
        </div>
      </section>

      {/* Latest video (YouTube Short) — FOLLOW US の直下・最新ニュースの上 */}
      {/* 【応急処置】YouTubeチャンネル復活までセクションごと非表示（SHOW_YOUTUBE_SECTION） */}
      {SHOW_YOUTUBE_SECTION && (
        <Section className="py-6">
          <VideoCard />
        </Section>
      )}

      {/* 動画埋め込み（DB: embeds テーブル駆動）— 動画 と 最新ニュース の間（Amazonバナーの上）。
          active=true の行を display_order 順に TikTok/Instagram 出し分けで表示。差し替えはDBのみ。 */}
      {embeds.length > 0 && (
        <Section className="py-6">
          <EmbedList embeds={embeds} />
        </Section>
      )}

      {/* Amazonアフィリエイトバナー（動画 と 最新ニュース の間）。DB: affiliate_banners placement='mid'。
          表示対象0件ならセクションごと非表示（空白を残さない）。 */}
      {midBanners.length > 0 && (
        <Section className="py-6">
          <AffiliateBannerList banners={midBanners} />
        </Section>
      )}

      {/* News */}
      <Section>
        <SectionHeader title="最新ニュース" seeAllHref="/news" seeAllLabel="すべてのニュース →" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {restHomeNews.map((n, i) => (
            <NewsCard key={`${n.category}-${i}`} item={n} />
          ))}
        </div>
      </Section>

      {/* NEXT RACE — 次に開催されるF1レース（日時から自動判定・展開カード） */}
      <Section>
        <SectionHeader
          title="🏁 NEXT RACE"
          seeAllHref="/schedule"
          seeAllLabel="全スケジュールを見る →"
        />
        {nextRaceItems.length > 0 ? (
          <ScheduleList items={nextRaceItems} variant="weekend" />
        ) : (
          <div className="rounded-xl border border-white/5 bg-flabo-carbon p-5 space-y-2">
            <p className="font-display tracking-[0.18em] text-xs text-flabo-grey uppercase">
              📅 次のレースは未定
            </p>
            <p className="text-xs text-flabo-grey leading-relaxed">
              次戦が決まり次第こちらに表示されます。
            </p>
          </div>
        )}
      </Section>

      {/* Standings */}
      <Section>
        <SectionHeader title="F1 チャンピオンシップ" seeAllHref="/standings" seeAllLabel="全順位を見る →" />
        {f1Standings.note && (
          <p className="text-[0.7rem] text-flabo-grey mb-4">{f1Standings.note}</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <StandingsCard title="🏎️ ドライバーズ" rows={f1Standings.drivers.slice(0, 7)} />
          <StandingsCard
            title="コンストラクターズ"
            rows={f1Standings.teams.slice(0, 7)}
            showTeamBar
          />
        </div>
        <div className="mt-6 text-center">
          <Link
            href="/standings"
            className="inline-block font-display tracking-[0.18em] text-xs text-flabo-red hover:text-white transition-colors"
          >
            順位表を詳しく見る →
          </Link>
        </div>
      </Section>
    </>
  );
}
