"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedCircuitMap from "@/components/AnimatedCircuitMap";
import { useLang } from "@/components/LangProvider";
import type { CircuitGuide } from "@/lib/circuitGuide";
import { Arrow } from "./Icons";
import { Keep, Name, Place, SiteLink, T } from "./Text";

const LAP_MS = 14_000;
const toPath = (line: number[][]) => (line.length ? `M${line.map((p) => p.join(" ")).join("L")}Z` : "");

/** コースの線。moving のときは白い点が1周14秒でなぞる（動きを減らす設定の端末では止める） */
export function TrackHero({ guide, className = "" }: { guide: CircuitGuide; className?: string }) {
  const { lang } = useLang();
  const path = useRef<SVGPathElement>(null);
  const done = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const d = toPath(guide.line);

  useEffect(() => {
    const p = path.current;
    if (!guide.moving || !p || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const total = p.getTotalLength();
    done.current?.setAttribute("stroke-dasharray", `0 ${total}`);
    let raf = 0;
    let start = 0;
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      start ||= t;
      const at = (((t - start) % LAP_MS) / LAP_MS) * total;
      const pt = p.getPointAtLength(at);
      dot.current?.setAttribute("cx", String(pt.x));
      dot.current?.setAttribute("cy", String(pt.y));
      done.current?.setAttribute("stroke-dasharray", `${at} ${total}`);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [guide.moving, d]);

  return (
    <svg viewBox="0 0 1000 640" role="img" aria-label={lang === "ja" ? guide.ja : guide.en} className={`block w-full ${className}`}>
      <path ref={path} d={d} fill="none" stroke="#fff" strokeWidth={20} strokeLinejoin="round" />
      {guide.moving && (
        <>
          <path ref={done} d={d} fill="none" stroke="#0c0c0e" strokeWidth={20} strokeLinejoin="round" strokeDasharray="0 99999" />
          <circle ref={dot} cx={guide.line[0]?.[0]} cy={guide.line[0]?.[1]} r={22} fill="#fff" stroke="#0c0c0e" strokeWidth={11} />
        </>
      )}
    </svg>
  );
}

/** 動かない図のときの説明と、形のデータの著作権表示 */
export function TrackNote({ guide }: { guide: CircuitGuide }) {
  if (guide.moving) return null;
  return (
    <p className="px-4 pb-3.5 text-[15px] leading-normal font-black">
      <T>{guide.temp ? "仮の図（コースの形だけ）。動くコース図は準備中" : "動くコース図は準備中"}</T>
      {guide.temp && (
        <Keep className="block text-xs font-bold">Track shape (c) Tomislav Bacinger, MIT License</Keep>
      )}
    </p>
  );
}

/** 図鑑の一覧の1枚 */
export function TrackTiles({ guides }: { guides: CircuitGuide[] }) {
  const { lang } = useLang();
  return (
    <ul className="grid grid-cols-2 gap-0.5 bg-red-deep sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {guides.map((g) => {
        const sameName = (lang === "ja" ? g.ja : g.en) === (lang === "ja" ? g.country.ja : g.country.en);
        return (
          <li key={g.slug} className="flex">
            <SiteLink href={`/circuits/${g.slug}`} className="flex flex-1 flex-col items-center gap-1 bg-flabo-red px-2 py-3 text-center text-white hover:bg-[#b80500]">
              <svg viewBox="0 0 1000 640" aria-hidden className="block w-full max-w-[170px]">
                <path d={toPath(g.line)} fill="none" stroke="#fff" strokeWidth={18} strokeLinejoin="round" />
              </svg>
              <span className="text-[15px] leading-tight font-black">
                <Name ja={g.ja} en={g.en} />
              </span>
              <span className="text-[13px] leading-tight font-bold">
                {sameName ? <Keep>{g.lengthKm} km</Keep> : <Place ja={g.country.ja} en={g.country.en} />}
                {g.temp && (
                  <>
                    <Keep> (</Keep>
                    <T>仮の図</T>
                    <Keep>)</Keep>
                  </>
                )}
              </span>
            </SiteLink>
          </li>
        );
      })}
    </ul>
  );
}

/** 区間や高低差まで入った動くコース図。重いので、押したときだけ読み込む */
export function DetailedMap({ mapKey, title }: { mapKey: string; title: string }) {
  const [open, setOpen] = useState(false);
  if (open) return <AnimatedCircuitMap embedKey={mapKey} title={title} />;
  return (
    <button type="button" onClick={() => setOpen(true)} className="flex min-h-[54px] w-full items-center justify-between gap-2 bg-white ps-4 pe-3 text-start text-base font-black text-ink hover:bg-[#ededf0]">
      <T>くわしいコース図（区間・高低差）</T>
      <Arrow />
    </button>
  );
}
