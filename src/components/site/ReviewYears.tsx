"use client";

import { useLang } from "@/components/LangProvider";
import { Arrow } from "./Icons";
import { Keep, SiteLink, T } from "./Text";

/** 年の行。押すと /review?year=年 で、その年のレビューが下に開く（もう一度押すと閉じる） */
export function ReviewYearRow({ year, count, open }: { year: number; count: number; open: boolean }) {
  const ja = useLang().lang === "ja";
  return (
    <SiteLink
      href={open ? "/review" : `/review?year=${year}`}
      scroll={false}
      aria-expanded={open}
      className={`flex min-h-[72px] items-center justify-between gap-3 ps-4 pe-3 ${open ? "bg-flabo-red text-white" : "bg-white text-ink hover:bg-[#ededf0]"}`}
    >
      <Keep className="text-[15px] font-black">
        <span className="num text-[34px] leading-none font-extrabold">{year}</span>
        {ja && " 年"}
      </Keep>
      <span className="flex items-center gap-2 text-sm font-bold">
        {count > 0 ? <Keep>{ja ? `${count}本` : count}</Keep> : <T>開幕戦のあとに載せます</T>}
        <span className={open ? "-rotate-90" : "rotate-90"}>
          <Arrow />
        </span>
      </span>
    </SiteLink>
  );
}
