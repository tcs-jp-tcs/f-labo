"use client";

import { useEffect, useState } from "react";
import { useTz } from "@/components/TzProvider";
import { LAUNCHES, PRESEASON_TEST, ROUNDS, SESSION_LABEL, type Round } from "@/lib/season2027";
import { teamById } from "@/lib/teams";
import { TeamMark } from "./Blocks";
import { Arrow } from "./Icons";
import { DaysLeft, Keep, LocalDay, Name, Place, SiteLink, T, When } from "./Text";

/** カレンダーの行。日本GPは赤 */
export function CalendarRows({ rounds }: { rounds: Round[] }) {
  return (
    <ol>
      {rounds.map((r) => {
        const home = r.slug === "suzuka";
        return (
          <li key={r.round} className={`border-b border-line ${home ? "bg-flabo-red text-white" : "bg-white text-ink"}`}>
            <SiteLink href={`/circuits/${r.slug}`} className="grid min-h-14 grid-cols-[24px_minmax(0,1fr)_auto_14px] items-center gap-2 px-4 py-1.5 hover:underline">
              <Keep className="num text-lg font-extrabold">{r.round}</Keep>
              <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[17px] leading-tight font-black">
                <Place ja={r.ja} en={r.en} />
                {r.sprint && (
                  <span className={`px-1.5 py-0.5 text-xs font-bold ${home ? "bg-white text-ink" : "bg-ink text-white"}`}>
                    <Name ja="スプリント" en="Sprint" />
                  </span>
                )}
              </span>
              <span className="num text-end text-lg leading-tight font-extrabold">
                <When ts={r.race} style="md" />
                <span className="ms-1 text-[13px] font-semibold">
                  <When ts={r.race} style="weekday" />
                </span>
                <span className="ms-2.5 inline-block min-w-[46px]">
                  <When ts={r.race} style="time" />
                </span>
              </span>
              <Arrow size={14} />
            </SiteLink>
          </li>
        );
      })}
    </ol>
  );
}

/** 開幕戦など、1戦の日時と残り日数 */
export function RoundBanner({ round, label, size = "text-[62px]" }: { round: Round; label: string; size?: string }) {
  return (
    <section className="flex items-end justify-between gap-2.5 bg-ink p-4 text-white">
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-sm font-bold text-fog">
          <T>{label}</T>
        </span>
        <h2 className="text-[23px] leading-tight font-black">
          <Place ja={round.ja} en={round.en} gp />
        </h2>
        <span className="text-[13px] leading-relaxed font-bold">
          <T>走行1</T> <When ts={round.fp1} />
          <br />
          <T>決勝</T> <When ts={round.race} />
        </span>
      </div>
      <DaysLeft ts={round.fp1} size={size} className="shrink-0 text-[17px] font-black" />
    </section>
  );
}

/** いちばん近い予定（新車発表 → テスト → 開幕） */
export function UpNext({ initialNow }: { initialNow: number }) {
  const { now } = useTz();
  const today = Math.max(now, initialNow);
  const launch = LAUNCHES.find((l) => l.day + 86_400_000 > today);
  const sameDay = launch ? LAUNCHES.filter((l) => l.day === launch.day) : [];
  const testAhead = PRESEASON_TEST.from + 86_400_000 > today;
  const opener = ROUNDS[0];
  return (
    <section className="flex items-end justify-between gap-2.5 bg-ink px-4 pt-[18px] pb-5 text-white">
      <div className="flex min-w-0 flex-col gap-1">
        <span className="text-sm font-bold text-fog">
          <T>次はこれ</T>
          <span className="ms-3">
            {launch ? <LocalDay day={launch.day} /> : testAhead ? <LocalDay day={PRESEASON_TEST.from} /> : <When ts={opener.fp1} />}
          </span>
        </span>
        <h2 className="text-2xl leading-tight font-black">
          {launch ? (
            <>
              {launch.team === null ? (
                <T>全11チーム</T>
              ) : (
                sameDay.map((l, i) => {
                  const t = teamById(l.team ?? "");
                  return (
                    <span key={l.team}>
                      {i > 0 && <Keep>{" / "}</Keep>}
                      <Name ja={t?.ja ?? ""} en={t?.en ?? ""} />
                    </span>
                  );
                })
              )}
              <br />
              <T>{launch.team === null ? "合同発表会（ミラノ）" : "新車発表"}</T>
            </>
          ) : testAhead ? (
            <>
              <Place ja="バーレーン" en="Bahrain" />
              <br />
              <T>開幕前テスト</T>
            </>
          ) : (
            <>
              <Place ja={opener.ja} en={opener.en} gp />
              <br />
              <T>フリー走行1</T>
            </>
          )}
        </h2>
      </div>
      {launch ? (
        <DaysLeft day={launch.day} size="text-[76px]" className="shrink-0 text-[17px] font-black" />
      ) : testAhead ? (
        <DaysLeft day={PRESEASON_TEST.from} size="text-[76px]" className="shrink-0 text-[17px] font-black" />
      ) : (
        <DaysLeft ts={opener.fp1} size="text-[76px]" className="shrink-0 text-[17px] font-black" />
      )}
    </section>
  );
}

/** テストまでと、開幕（金曜のフリー走行1）までの2つの箱 */
export function SeasonCountdown() {
  const opener = ROUNDS[0];
  return (
    <section>
      <div className="grid grid-cols-2 gap-0.5 bg-ink">
        <div className="flex flex-col justify-between gap-1.5 bg-panel px-4 py-3.5">
          <span className="text-sm leading-snug font-bold">
            <T>バーレーン 開幕前テスト</T>
            <br />
            <span className="text-fog">
              <LocalDay day={PRESEASON_TEST.from} /> <Keep>–</Keep> <LocalDay day={PRESEASON_TEST.to} />
            </span>
          </span>
          <DaysLeft day={PRESEASON_TEST.from} size="text-[44px]" className="text-[15px] font-black" />
        </div>
        <div className="flex flex-col justify-between gap-1.5 bg-panel px-4 py-3.5">
          <span className="text-sm leading-snug font-bold">
            <T>開幕 金曜フリー走行1</T>
            <br />
            <span className="text-fog">
              <When ts={opener.fp1} />
            </span>
          </span>
          <DaysLeft ts={opener.fp1} size="text-[44px]" className="text-[15px] font-black" />
        </div>
      </div>
      <p className="bg-ink px-4 pt-2.5 pb-3 text-sm font-bold text-fog">
        <T>開幕戦の決勝</T>
        <span className="ms-3">
          <When ts={opener.race} />
        </span>
      </p>
    </section>
  );
}

/** 新車発表の予定 */
export function LaunchRows() {
  const { now } = useTz();
  return (
    <ul>
      {LAUNCHES.map((l) => {
        const team = l.team ? teamById(l.team) : undefined;
        const done = now > l.day + 86_400_000;
        return (
          <li key={`${l.day}-${l.team}`} className="grid min-h-[66px] grid-cols-[92px_56px_minmax(0,1fr)_auto] items-center gap-2 border-b border-line bg-white px-4 py-2 text-ink">
            <span className="num text-[22px] leading-none font-extrabold whitespace-nowrap">
              <LocalDay day={l.day} style="md" />
              <span className="ms-1 text-[13px] font-semibold">
                <LocalDay day={l.day} style="weekday" />
              </span>
            </span>
            {team ? <TeamMark id={team.id} className="h-[42px] w-14" /> : <span />}
            <span className="flex min-w-0 flex-col">
              <span className="text-base leading-snug font-black">{team ? <Name ja={team.ja} en={team.en} /> : <T>全11チーム</T>}</span>
              <span className="text-[13px] text-mute">{l.car ? <Keep>{l.car}</Keep> : <T>ミラノで合同</T>}</span>
            </span>
            {done ? (
              <span className="text-[13px] font-bold">
                <T>発表済み</T>
              </span>
            ) : (
              <DaysLeft day={l.day} size="text-[22px]" className="text-[13px] font-bold" />
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** 週末の全セッション */
export function SessionRows({ round }: { round: Round }) {
  const { now } = useTz();
  return (
    <ul>
      {round.sessions.map((s) => {
        const race = s.key === "race";
        return (
          <li
            key={s.key}
            className={`flex min-h-12 items-center justify-between gap-3 border-b border-line px-4 py-1.5 ${race ? "bg-ink text-white" : "bg-white text-ink"} ${now > s.ts + 2 * 3_600_000 ? "opacity-60" : ""}`}
          >
            <span className="text-base font-black">
              <T>{SESSION_LABEL[s.key]}</T>
            </span>
            <span className="num text-end text-lg font-extrabold">
              <When ts={s.ts} />
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** 次のセッションまでの日・時間・分・秒 */
export function SessionClock({ round }: { round: Round }) {
  const { now: minute } = useTz();
  const [now, setNow] = useState(minute);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, []);
  const next = round.sessions.find((s) => s.ts > now);
  if (!next) {
    return (
      <p className="bg-ink px-4 py-5 text-2xl font-black text-white">
        <T>いま走行中</T>
      </p>
    );
  }
  const sec = Math.floor((next.ts - now) / 1000);
  const cells: [number, string][] = [
    [Math.floor(sec / 86_400), "日"],
    [Math.floor(sec / 3600) % 24, "時間"],
    [Math.floor(sec / 60) % 60, "分"],
    [sec % 60, "秒"],
  ];
  return (
    <section className="bg-ink px-4 py-4 text-white">
      <p className="flex flex-wrap items-baseline justify-between gap-2 text-sm font-bold">
        <span className="text-lg font-black">
          <T>{SESSION_LABEL[next.key]}</T>
        </span>
        <When ts={next.ts} />
      </p>
      <div className="mt-2 grid grid-cols-4 gap-0.5" role="timer">
        {cells.map(([n, unit]) => (
          <span key={unit} className="flex flex-col items-center bg-panel py-2">
            <Keep className="num text-[44px] leading-none font-extrabold tabular-nums">{String(n).padStart(2, "0")}</Keep>
            <span className="text-[13px] font-bold text-fog">
              <T>{unit}</T>
            </span>
          </span>
        ))}
      </div>
    </section>
  );
}
