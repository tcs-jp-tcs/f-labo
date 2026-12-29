"use client";

import { useState } from "react";
import { placeOfGp } from "@/lib/season2027";
import { teamByEn } from "@/lib/teams";
import { Heading, MoreLink, RoundNo } from "./Blocks";
import { WRAP } from "./layoutClass";
import { DriverName, Keep, Place, T, TeamName } from "./Text";

export type ResultGp = {
  year: number;
  round: number;
  name: string;
  reviewSlug?: string;
  sessions: { type: string; note?: string; rows: { pos: number | string; driver: string; team?: string; time?: string }[] }[];
};

function GpName({ name }: { name: string }) {
  const place = placeOfGp(name);
  return place ? <Place ja={place.ja} en={place.en} gp /> : <span>{name}</span>;
}

export default function ResultsBrowser({ gps }: { gps: ResultGp[] }) {
  const [gpIndex, setGpIndex] = useState(0);
  const [type, setType] = useState("決勝");
  const gp = gps[gpIndex];
  if (!gp) {
    return (
      <p className={`${WRAP} px-4 py-10 text-lg font-black`}>
        <T>まだ結果がありません</T>
      </p>
    );
  }
  const session = gp.sessions.find((s) => s.type === type) ?? gp.sessions[0];

  return (
    <div className={`${WRAP} lg:grid lg:grid-cols-[1.6fr_1fr] lg:items-start lg:gap-3 lg:pt-3 lg:pb-8`}>
      <div>
        <div className="bg-weave p-4" id="result">
          <span className="text-sm font-bold text-fog">
            <Keep>{gp.year}</Keep> <RoundNo n={gp.round} />
          </span>
          <h2 className="text-[23px] leading-tight font-black">
            <GpName name={gp.name} />
          </h2>
        </div>
        <div className="flex flex-wrap gap-0.5 bg-weave pb-0.5">
          {gp.sessions.map((s) => (
            <button
              key={s.type}
              type="button"
              aria-pressed={s === session}
              onClick={() => setType(s.type)}
              className={`min-h-11 px-3.5 text-[15px] font-black ${s === session ? "bg-flabo-red" : "bg-panel hover:bg-[#3a3a40]"}`}
            >
              <T>{s.type}</T>
            </button>
          ))}
        </div>
        <ol>
          {session.rows.map((r) => (
            <li key={`${r.pos}-${r.driver}`} className="grid min-h-[50px] grid-cols-[32px_6px_minmax(0,1fr)_auto] items-center gap-2 border-b border-line bg-white px-4 py-1 text-ink">
              <Keep className="num text-[21px] font-extrabold">{r.pos}</Keep>
              <span aria-hidden className="h-7" style={{ background: teamByEn(r.team)?.color ?? "#d5d5d9" }} />
              <span className="flex min-w-0 flex-col leading-tight">
                <span className="text-[17px] font-black">
                  <DriverName raw={r.driver} />
                </span>
                {r.team && (
                  <span className="text-[13px] text-mute">
                    <TeamName en={r.team} />
                  </span>
                )}
              </span>
              <Keep className="num text-end text-[17px] font-semibold">{r.time}</Keep>
            </li>
          ))}
        </ol>
        {session.note && <p className="bg-white p-4 text-sm leading-relaxed text-ink">{session.note}</p>}
        {gp.reviewSlug && <MoreLink href={`/review/${gp.reviewSlug}`} label="レビューを読む" />}
      </div>
      <div>
        <Heading title="ほかのレースの結果" />
        <ul>
          {gps.map((g, i) => (
            <li key={`${g.year}-${g.round}`}>
              <button
                type="button"
                aria-pressed={i === gpIndex}
                onClick={() => {
                  setGpIndex(i);
                  setType("決勝");
                  document.getElementById("result")?.scrollIntoView({ block: "center" });
                }}
                className={`grid min-h-12 w-full grid-cols-[32px_minmax(0,1fr)] items-center gap-2 border-b border-line px-4 py-1.5 text-start ${i === gpIndex ? "bg-flabo-red text-white" : "bg-white text-ink hover:bg-[#f4f4f6]"}`}
              >
                <Keep className="num text-lg font-extrabold">{g.round}</Keep>
                <span className="text-base font-black">
                  <GpName name={g.name} />
                </span>
              </button>
            </li>
          ))}
        </ul>
        <MoreLink href="/season/2026" label="2026年の振り返り" />
      </div>
    </div>
  );
}
