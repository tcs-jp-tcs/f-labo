"use client";

import { useLang } from "@/components/LangProvider";
import { driverByCode } from "@/lib/drivers";
import { LAUNCHES } from "@/lib/season2027";
import { RACE_ENGINEERS } from "@/lib/raceEngineers";
import { GARAGE_CARS, GARAGE_NAME } from "@/lib/siteConfig";
import { teamById } from "@/lib/teams";
import { DriverImage, Heading, Note, PageTitle, PhotoCredit, TeamMark } from "./Blocks";
import GarageCar from "./GarageCar";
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

function StaffRow({ role, note, children }: { role: React.ReactNode; note?: string; children: React.ReactNode }) {
  return (
    <li className="flex flex-col gap-0.5 border-b border-line bg-white px-4 py-3 text-ink">
      <span className="text-[13px] font-bold text-mute">{role}</span>
      <span className="text-lg font-black">{children}</span>
      {note && (
        <span className="text-[13px] text-mute">
          <T>{note}</T>
        </span>
      )}
    </li>
  );
}

/** 1チームのガレージ。2027年のマシンはシャッターの向こう。GARAGE_CARS にあるチームは開いていて、3Dを回せる */
export default function TeamGarage({ id }: { id: string }) {
  const team = teamById(id);
  if (!team) return null;
  const launch = LAUNCHES.find((l) => l.team === id);
  const colors = { background: team.color, color: team.ink };
  const car = GARAGE_CARS[id];
  const launchText = launch ? (
    <>
      <T>新車発表</T> <LocalDay day={launch.day} /> <DaysLeft day={launch.day} size="text-lg" className="ms-2" />
    </>
  ) : (
    <T>発表日はまだ決まっていません</T>
  );
  return (
    <>
      <PageTitle
        title={
          <>
            <Name ja={team.ja} en={team.en} />
            <Keep className="mt-1 block text-[15px] leading-snug font-bold lg:text-lg">{team.fullName}</Keep>
          </>
        }
        right={<Season2026 {...team.result2026} />}
        back={{ href: "/garage", label: GARAGE_NAME.ja }}
        className=""
        style={colors}
      />
      <div className={`${WRAP} lg:grid lg:grid-cols-[1.5fr_1fr] lg:items-start lg:gap-3 lg:pt-3 lg:pb-8`}>
        <section className="has-[[data-full]]:z-[100] lg:sticky lg:top-[84px]">
          <div className="flex h-[88px] items-center justify-center bg-white text-ink lg:h-[134px]">
            <TeamMark id={id} className="h-16 w-[166px] lg:h-[110px] lg:w-[286px]" />
          </div>
          <p className="flex items-baseline justify-between gap-3 border-t border-line bg-white px-4 py-3 text-ink">
            <Keep className="text-[13px] font-bold text-mute">Power Unit</Keep>
            <Keep className="text-lg font-black">{team.powerUnit}</Keep>
          </p>
          {car ? (
            <>
              <GarageCar car={car} color={team.color} />
              <p className="flex flex-wrap items-baseline gap-x-2 bg-ink px-4 py-3 text-[15px] font-black text-white">
                <span>
                  <T>2027年のマシン</T>
                </span>
                {team.car && <Keep className="num text-xl font-extrabold">{team.car}</Keep>}
                <span className="text-sm font-bold text-fog">{launchText}</span>
              </p>
            </>
          ) : (
            <>
              <div className="shutter flex h-[190px] items-center justify-center border-b-[9px] border-ink px-4 lg:h-[430px]" style={{ backgroundColor: team.color }}>
                <div className="flex flex-col gap-1.5 bg-ink px-5 py-3.5 text-center text-white">
                  <span className="num text-[30px] leading-tight font-extrabold">{team.car ? <Keep>{team.car}</Keep> : <T>2027年のマシン</T>}</span>
                  <span className="text-[15px] font-black">
                    <T>発表のあと順番に登場</T>
                  </span>
                  <span className="text-sm font-bold text-fog">
                    {launchText}
                  </span>
                </div>
              </div>
              <svg viewBox="0 0 390 32" preserveAspectRatio="xMidYMin slice" aria-hidden className="block h-8 w-full bg-[#d9d9de]">
                <Tyre x={90} />
                <Tyre x={300} />
              </svg>
            </>
          )}
        </section>
        <div>
          <Heading title="ドライバー" />
          <div className="grid grid-cols-2 gap-0.5 bg-ink">
            {team.drivers.map((code) => {
              const d = driverByCode(code);
              if (!d) return null;
              return (
                <div key={code} className="flex flex-col items-center gap-1.5 pb-4 text-center" style={colors}>
                  <DriverImage code={code} className="aspect-[4/5] w-full" />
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
          <Heading title="チームスタッフ" />
          <ul>
            {team.staff.map((s) => (
              <StaffRow key={s.role} role={<Keep>{s.role}</Keep>}>
                <Name ja={s.name} en={s.nameEn} />
              </StaffRow>
            ))}
            {team.drivers.map((code) => {
              const d = driverByCode(code);
              const engineer = RACE_ENGINEERS[code];
              if (!d || !engineer) return null;
              return (
                <StaffRow
                  key={code}
                  role={
                    <>
                      <Keep className="mr-2">Race Engineer</Keep>
                      <Name ja={d.jaFull} en={d.en} />
                    </>
                  }
                  note={engineer.season === 2026 ? "2026年の担当。2027年は未発表" : undefined}
                >
                  {engineer.name ? <Keep>{engineer.name}</Keep> : <T>未定</T>}
                </StaffRow>
              );
            })}
          </ul>
          <Note>ドライバーは2027年の顔ぶれ、担当者は2026年12月時点。写真は切り抜いて使っています。</Note>
        </div>
      </div>
    </>
  );
}
