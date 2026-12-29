"use client";

import { useLang } from "@/components/LangProvider";
import type { CircuitDetail, CircuitReview } from "@/lib/circuitGuide";
import { ROUNDS } from "@/lib/season2027";
import { teamByEn } from "@/lib/teams";
import { Heading, MoreLink, PageTitle, RoundNo, ZoneName } from "./Blocks";
import { Arrow } from "./Icons";
import { WRAP } from "./layoutClass";
import { SessionRows } from "./Season";
import { DaysLeft, DriverName, Keep, Name, Place, SiteLink, T, TeamName, When } from "./Text";
import { DetailedMap, TrackHero, TrackNote } from "./Track";

/** 1コースのページ（/circuits/[slug] と /en/circuits/[slug] で共通） */
export default function CircuitView({ detail, review }: { detail: CircuitDetail; review?: CircuitReview }) {
  const { lang } = useLang();
  const { guide, data: c } = detail;
  const round = ROUNDS.find((r) => r.round === guide.round);
  const ja = lang === "ja";

  const specs: [label: string, value: number | undefined, unit: string][] = [
    ["1周", c.lengthKm, "km"],
    ["コーナー", c.corners, ""],
    ["決勝の周回", c.laps, ja ? "周" : ""],
    ["初めてのF1", c.firstGp, ja ? "年" : ""],
    ["決勝の距離", c.raceDistanceKm, "km"],
    ["最高速度", c.topSpeedKmh, "km/h"],
    ["平均速度", c.avgSpeedKmh, "km/h"],
    ["高低差", c.elevationM, "m"],
  ];
  const shown = specs.filter(([, v]) => v !== undefined);
  const records: [label: string, time?: string, driver?: string, year?: number][] = [
    ["予選の最速記録", c.recordQualiTime, c.recordQualiDriver, c.recordQualiYear],
    ["決勝の最速ラップ記録", c.recordRaceTime, c.recordRaceDriver, c.recordRaceYear],
  ];
  // 英語の解説が無いコースは、日本語の解説を出す（自動翻訳の対象になる）。英語の入口では出さない
  const { site } = useLang();
  const text = ja ? c.characterJa : (c.characterEn ?? (site === "ja" ? c.characterJa : undefined));

  return (
    <>
      <PageTitle
        title={<Name ja={detail.nameJa} en={detail.nameEn} />}
        right={<Place ja={guide.country.ja} en={guide.country.en} />}
        back={{ href: "/circuits", label: "サーキット図鑑" }}
      />
      <div className={`${WRAP} lg:grid lg:grid-cols-[1.4fr_1fr] lg:items-start lg:gap-3 lg:pt-3 lg:pb-8`}>
        <div>
          <div className="bg-flabo-red">
            <TrackHero guide={guide} />
            <TrackNote guide={guide} />
          </div>
          {detail.mapKey && <DetailedMap mapKey={detail.mapKey} title={detail.nameEn} />}
          <div className="grid grid-cols-2 gap-0.5 bg-ink pt-0.5 lg:grid-cols-4">
            {shown.map(([label, value, unit]) => (
              <div key={label} className="bg-panel px-4 py-3.5">
                <span className="text-sm font-bold text-fog">
                  <T>{label}</T>
                </span>
                <br />
                <Keep>
                  <span className="num text-[34px] leading-tight font-extrabold">{value}</span>
                  <span className="text-[15px] font-black"> {unit}</span>
                </Keep>
              </div>
            ))}
            {review && (
              <SiteLink
                href={`/review/${review.slug}`}
                className={`col-span-2 flex min-h-[76px] items-center justify-between gap-3 bg-white py-3 ps-4 pe-3 text-ink hover:bg-[#ededf0] ${shown.length % 4 === 2 ? "" : "lg:col-span-4"}`}
              >
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="text-lg leading-tight font-black">
                    <T>2026年のレースレビュー</T>
                  </span>
                  <span className="line-clamp-2 text-[13px] leading-snug text-mute">
                    {review.movedToSepang ? <T>2026年のバーレーンGPは、マレーシアのセパンで開催</T> : review.subtitle}
                  </span>
                </span>
                <Arrow />
              </SiteLink>
            )}
          </div>
        </div>
        <div>
          {round ? (
            <>
              <section className="flex items-end justify-between gap-3 bg-weave px-4 py-4">
                <h2 className="text-[22px] leading-tight font-black">
                  <span className="text-sm font-bold text-fog">
                    <RoundNo n={round.round} />
                  </span>
                  <br />
                  <Place ja={round.ja} en={round.en} gp />
                  <br />
                  <span className="text-[15px] font-bold">
                    <T>決勝</T> <When ts={round.race} />
                  </span>
                </h2>
                <DaysLeft ts={round.fp1} size="text-[44px]" className="shrink-0 text-[15px] font-black" />
              </section>
              <Heading title="週末の予定" right={<ZoneName />} />
              <SessionRows round={round} />
            </>
          ) : (
            <p className="bg-weave px-4 py-4 text-[17px] font-black">
              <T>2027年のカレンダーにはありません</T>
            </p>
          )}
          {records.map(
            ([label, time, driver, year]) =>
              time && (
                <div key={label} className="flex items-center justify-between gap-2.5 border-b border-line bg-white px-4 py-3.5 text-ink">
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[13px] font-bold text-mute">
                      <T>{label}</T>
                    </span>
                    <span className="text-base font-black">
                      {driver && <DriverName raw={driver} />}
                      {year && <Keep> {ja ? `（${year}年）` : `(${year})`}</Keep>}
                    </span>
                  </span>
                  <Keep className="num text-3xl font-extrabold">{time}</Keep>
                </div>
              ),
          )}
          {text ? (
            <p {...(ja || c.characterEn ? { translate: lang === "ja" || lang === "en" ? ("no" as const) : undefined } : {})} className="bg-white p-4 text-base leading-[1.75] text-ink">
              {text}
            </p>
          ) : (
            guide.temp && (
              <p className="bg-white p-4 text-[15px] leading-relaxed text-ink">
                <T>コーナー数やコースの解説は、これから入れます。</T>
              </p>
            )
          )}
          {c.winners && c.winners.length > 0 && (
            <>
              <Heading title="最近の優勝者" />
              <ul>
                {c.winners.map((w) => (
                  <li key={w.year} className="grid min-h-12 grid-cols-[52px_minmax(0,1fr)_auto] items-center gap-2 border-b border-line bg-white px-4 py-1.5 text-ink">
                    <Keep className="num text-lg font-extrabold">{w.year}</Keep>
                    <span className="text-base font-black">
                      <DriverName raw={w.driver} />
                    </span>
                    <span className="flex items-center gap-2 text-[13px] font-bold">
                      <span aria-hidden className="size-3" style={{ background: teamByEn(w.team)?.color ?? "#5c5c62" }} />
                      <TeamName en={w.team} />
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}
          <MoreLink href="/circuits" label="サーキット図鑑" />
        </div>
      </div>
    </>
  );
}
