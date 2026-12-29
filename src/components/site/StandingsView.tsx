"use client";

import { useState } from "react";
import type { StandingRow } from "@/lib/data";
import { teamByEn } from "@/lib/teams";
import { WRAP } from "./layoutClass";
import { DriverName, Keep, Name, T, TeamName } from "./Text";

function Table({ rows, kind }: { rows: StandingRow[]; kind: "drivers" | "teams" }) {
  const top = rows[0]?.points || 1;
  return (
    <ol>
      {rows.map((r, i) => {
        const team = teamByEn(kind === "teams" ? r.name : r.team);
        const first = i === 0;
        const name = kind === "teams" ? <TeamName en={r.name} /> : <DriverName raw={r.name} />;
        return (
          <li key={r.name} className={`border-b border-line px-4 ${first ? "bg-weave py-4 text-white" : "bg-white py-2 text-ink"}`}>
            <div className="flex items-end justify-between gap-3">
              <span className="flex min-w-0 items-baseline gap-3">
                <Keep className={`num w-7 shrink-0 font-extrabold ${first ? "text-[44px] leading-none" : "text-[21px]"}`}>{r.pos}</Keep>
                <span className="flex min-w-0 flex-col leading-tight">
                  {r.champion && (
                    <span className="mb-1 self-start bg-flabo-red px-2 py-0.5 text-[13px] font-black">
                      <T>年間王者</T>
                    </span>
                  )}
                  <span className={`font-black ${first ? "text-[26px]" : "text-[17px]"}`}>{name}</span>
                  {kind === "drivers" && r.team && (
                    <span className={`text-[13px] ${first ? "text-fog" : "text-mute"}`}>
                      <TeamName en={r.team} />
                    </span>
                  )}
                </span>
              </span>
              <span className="shrink-0">
                <Keep className={`num font-extrabold ${first ? "text-[44px] leading-none" : "text-[22px]"}`}>{r.points}</Keep>
                <span className="ms-1 text-[13px] font-bold">
                  <Name ja="点" en="pts" />
                </span>
              </span>
            </div>
            <div aria-hidden className={`mt-1.5 h-1.5 ${first ? "bg-panel" : "bg-[#e9e9ec]"}`}>
              <div className="h-full" style={{ width: `${(r.points / top) * 100}%`, background: team?.color ?? "#5c5c62" }} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function StandingsView({ drivers, teams }: { drivers: StandingRow[]; teams: StandingRow[] }) {
  const [tab, setTab] = useState<"drivers" | "teams">("drivers");
  const list = [
    { key: "drivers", label: "ドライバー", rows: drivers },
    { key: "teams", label: "チーム", rows: teams },
  ] as const;
  return (
    <div className={`${WRAP} lg:pt-3 lg:pb-8`}>
      <div className="grid grid-cols-2 gap-0.5 bg-ink pt-0.5 lg:hidden">
        {list.map((l) => (
          <button
            key={l.key}
            type="button"
            aria-pressed={tab === l.key}
            onClick={() => setTab(l.key)}
            className={`min-h-12 text-base font-black ${tab === l.key ? "bg-white text-ink" : "bg-panel"}`}
          >
            <T>{l.label}</T>
          </button>
        ))}
      </div>
      <div className="lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-start lg:gap-3">
        {list.map((l) => (
          <section key={l.key} className={tab === l.key ? "" : "hidden lg:block"}>
            <h2 className="hidden bg-white px-4 pt-4 pb-2 text-xl font-black text-ink lg:block">
              <T>{l.label}</T>
            </h2>
            <Table rows={l.rows} kind={l.key} />
          </section>
        ))}
      </div>
    </div>
  );
}
