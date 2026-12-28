"use client";

import Link from "next/link";
import { TEAMS } from "@/lib/teams";
import { TeamMark } from "./Blocks";
import { Name } from "./Text";

/** 11チームのガレージの扉。2026年の順位の順に並ぶ */
export default function GarageDoors() {
  return (
    <ul className="grid grid-cols-2 gap-2.5 pb-2.5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {TEAMS.map((t) => (
        <li key={t.id}>
          <Link href={`/garage/${t.id}`} className="group flex flex-col bg-white">
            <span className="flex h-[74px] items-center justify-center text-ink">
              <TeamMark id={t.id} className="h-[54px] w-[122px]" />
            </span>
            <span className="shutter flex h-[84px] items-end px-2.5 pb-2.5 transition-[height] lg:h-[110px]" style={{ backgroundColor: t.color }}>
              <span className="px-2 py-1 text-[15px] leading-tight font-black group-hover:underline" style={{ backgroundColor: t.color, color: t.ink }}>
                <Name ja={t.ja} en={t.en} />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
