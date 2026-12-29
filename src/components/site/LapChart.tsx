"use client";

import { useEffect, useRef, useState } from "react";
import data from "@/data/lapchart-2026-rd23.json";
import { driverByCode } from "@/lib/drivers";
import { DriverName, Keep, T } from "./Text";

const LAPS = 58;
const DRAW_MS = 9000;
const X = (lap: number) => 26 + (lap * 338) / LAPS;
const Y = (pos: number) => 16 + (pos - 1) * 15.6;

/** 選べる6人（決勝の1〜6位） */
const PICKS = ["VER", "PIA", "ANT", "RUS", "NOR", "HAM"];
const ROWS = data as [string, number[]][];

/** 0 はリタイア後。そこで線を止める */
const pathOf = (positions: number[]) => {
  const end = positions.indexOf(0);
  return (end < 0 ? positions : positions.slice(0, end)).map((p, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(p).toFixed(1)}`).join("");
};

/** 最終戦アブダビGPの、全車の順位の動き。選んだ1人を白く太く描く */
export default function LapChart() {
  const [pick, setPick] = useState(PICKS[0]);
  const line = useRef<SVGPathElement>(null);
  const positions = ROWS.find(([code]) => code === pick)?.[1] ?? [];
  const last = positions.length - 1;

  useEffect(() => {
    const el = line.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const total = el.getTotalLength();
    const anim = el.animate([{ strokeDasharray: `0 ${total}` }, { strokeDasharray: `${total} ${total}` }], { duration: DRAW_MS, easing: "linear" });
    return () => anim.cancel();
  }, [pick]);

  return (
    <section className="bg-weave lg:grid lg:grid-cols-[1.6fr_1fr]">
      <div>
        <div className="px-4 pt-4 pb-2">
          <span className="text-sm font-bold text-fog">
            <T>2026年 最終戦アブダビGP</T>
          </span>
          <h2 className="text-[23px] leading-tight font-black lg:text-[32px]">
            <T>4番手スタートから、57周目に逆転優勝</T>
          </h2>
        </div>
        <svg viewBox="0 0 390 366" role="img" aria-label="2026 Abu Dhabi GP lap chart" className="notranslate num block w-full">
          {[1, 5, 10, 15, 20].map((p) => (
            <g key={p}>
              <line x1={X(0)} x2={X(LAPS)} y1={Y(p)} y2={Y(p)} stroke="#2f2f34" />
              <text x={20} y={Y(p) + 4} fill="#c9c9ce" fontSize={12} fontWeight={600} textAnchor="end">
                {p}
              </text>
            </g>
          ))}
          {[0, 10, 20, 30, 40, 50, 58].map((l) => (
            <text key={l} x={X(l)} y={361} fill="#c9c9ce" fontSize={11} fontWeight={600} textAnchor="middle">
              {l}
            </text>
          ))}
          {ROWS.map(([code, p]) => code !== pick && <path key={code} d={pathOf(p)} fill="none" stroke="#55555c" strokeWidth={1.6} />)}
          <path key={pick} ref={line} d={pathOf(positions)} fill="none" stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
          <circle cx={X(last)} cy={Y(positions[last] || 1)} r={7} fill="#d90600" stroke="#fff" strokeWidth={2.5} />
        </svg>
      </div>
      <div className="grid grid-cols-3 content-start gap-0.5 p-4 lg:grid-cols-2 lg:pt-10">
        {PICKS.map((code, i) => {
          const start = ROWS.find(([c]) => c === code)?.[1][0];
          return (
            <button
              key={code}
              type="button"
              aria-pressed={pick === code}
              onClick={() => setPick(code)}
              className={`flex min-h-[72px] flex-col items-start justify-center gap-0.5 px-2.5 text-start ${pick === code ? "bg-flabo-red" : "bg-panel hover:bg-[#3a3a40]"}`}
            >
              <span className="text-[15px] leading-tight font-black">
                <DriverName raw={driverByCode(code)?.ja ?? code} />
              </span>
              <span className="text-[13px] font-bold">
                <T>スタート</T> <Keep className="num text-base font-extrabold">{start}</Keep>
                <Keep>{" → "}</Keep>
                <Keep className="num text-base font-extrabold">{i + 1}</Keep>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
