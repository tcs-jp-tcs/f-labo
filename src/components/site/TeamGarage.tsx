"use client";

import { useLang } from "@/components/LangProvider";
import { driverByCode } from "@/lib/drivers";
import { LAUNCHES } from "@/lib/season2027";
import { GARAGE_NAME } from "@/lib/siteConfig";
import { teamById } from "@/lib/teams";
import { DriverImage, Heading, Note, PageTitle, PhotoCredit, TeamMark } from "./Blocks";
import { WRAP } from "./layoutClass";
import { DaysLeft, Keep, LocalDay, Name, T } from "./Text";

const Tyre = ({ x }: { x: number }) => (
  <>
    <circle cx={x} cy={-34} r={62} fill="#1d1d21" />
    <circle cx={x} cy={-34} r={50} fill="none" stroke="#3a3a40" strokeWidth={3} />
  </>
);

/** 「2026年 1位・736点」 */
function Season2026({ pos, points }: { pos: number; points: number }) {
  const { lang } = useLang();
  return <Keep>{lang === "ja" ? `2026年 ${pos}位・${points}点` : `2026: P${pos}, ${points} pts`}</Keep>;
}

/** 1チームのガレージ。2027年のマシンだけ、シャッターの向こう */
export default function TeamGarage({ id }: { id: string }) {
  const team = teamById(id);
  if (!team) return null;
  const launch = LAUNCHES.find((l) => l.team === id);
  const colors = { background: team.color, color: team.ink };
  return (
    <>
      <PageTitle
        title={<Name ja={team.ja} en={team.en} />}
        right={<Season2026 {...team.result2026} />}
        back={{ href: "/garage", label: GARAGE_NAME.ja }}
        className=""
        style={colors}
      />
      <div className={`${WRAP} lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-3 lg:pt-3 lg:pb-8`}>
        <section className="lg:sticky lg:top-[84px]">
          <div className="flex h-[88px] items-center justify-center bg-white text-ink lg:h-[134px]">
            <TeamMark id={id} className="h-16 w-[166px] lg:h-[110px] lg:w-[286px]" />
          </div>
          <div className="shutter flex h-[190px] items-center justify-center border-b-[9px] border-ink px-4 lg:h-[430px]" style={{ backgroundColor: team.color }}>
            <div className="flex flex-col gap-1.5 bg-ink px-5 py-3.5 text-center text-white">
              <span className="num text-[30px] leading-tight font-extrabold">{team.car ? <Keep>{team.car}</Keep> : <T>2027年のマシン</T>}</span>
              <span className="text-[15px] font-black">
                <T>発表のあと順番に登場</T>
              </span>
              <span className="text-sm font-bold text-fog">
                {launch ? (
                  <>
                    <T>新車発表</T> <LocalDay day={launch.day} /> <DaysLeft day={launch.day} size="text-lg" className="ms-2" />
                  </>
                ) : (
                  <T>発表日はまだ決まっていません</T>
                )}
              </span>
            </div>
          </div>
          <svg viewBox="0 0 390 32" preserveAspectRatio="xMidYMin slice" aria-hidden className="block h-8 w-full bg-[#d9d9de]">
            <Tyre x={90} />
            <Tyre x={300} />
          </svg>
        </section>
        <div>
          <Heading title="ドライバー" />
          <div className="grid grid-cols-2 gap-0.5 bg-ink">
            {team.drivers.map((code) => {
              const d = driverByCode(code);
              if (!d) return null;
              return (
                <div key={code} className="flex flex-col items-center gap-1.5 pb-4 text-center" style={colors}>
                  <DriverImage code={code} className="aspect-square w-full" />
                  <PhotoCredit codes={[code]} className="px-1.5" />
                  <Keep className="num text-[40px] leading-[.95] font-extrabold">{d.number}</Keep>
                  <span className="px-1 text-[15px] leading-tight font-black">
                    <Name ja={d.jaFull} en={d.en} />
                  </span>
                  <span className="text-sm font-bold">
                    <Season2026 {...d.result2026} />
                  </span>
                </div>
              );
            })}
          </div>
          <Heading title="チームを動かす人" />
          <ul>
            {team.staff.map((s) => (
              <li key={s.role} className="flex flex-col gap-0.5 border-b border-line bg-white px-4 py-3 text-ink">
                <span className="text-[13px] font-bold text-mute">
                  <Name ja={s.role} en={s.roleEn} />
                </span>
                <span className="text-lg font-black">
                  <Name ja={s.name} en={s.nameEn} />
                </span>
              </li>
            ))}
          </ul>
          <Note>ドライバーは2027年の顔ぶれ、担当者は2026年12月時点。写真は切り抜いて使っています。</Note>
        </div>
      </div>
    </>
  );
}
