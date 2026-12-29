"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useT } from "@/components/LangProvider";
import type { CarViewer } from "@/lib/carViewer";
import type { GarageCarInfo } from "@/lib/siteConfig";
import { Keep, T } from "./Text";

const VIEWS = ["ななめ前", "横", "後ろ", "真上", "運転席"];

export type Poster = {
  src: string;
  /** 飛んでくる前にあった場所（画面上の位置）。ないときは、その場で小さい所から大きくなる */
  from: () => DOMRect | null;
};

/** 3Dを読み込む間、同じ向きの写真を大きく出しておく。3Dの用意ができたら入れ替わる */
function PosterCar({ poster, gone }: { poster: Poster; gone: boolean }) {
  const img = useRef<HTMLImageElement>(null);
  const { src, from } = poster;
  useLayoutEffect(() => {
    const el = img.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.opacity = "0";
    // ページの先頭へ戻る動きが済んでから、位置を測って飛ばす
    const raf = requestAnimationFrame(() => {
      el.style.opacity = "";
      const to = el.getBoundingClientRect();
      const at = from();
      const start = at
        ? `translate(${at.left + at.width / 2 - to.left - to.width / 2}px, ${at.top + at.height / 2 - to.top - to.height / 2}px) scale(${at.width / to.width})`
        : "scale(.5)";
      el.animate([{ transform: start, opacity: at ? 1 : 0 }, { transform: "scale(1.06)", opacity: 1, offset: 0.75 }, { transform: "none" }], {
        duration: at ? 750 : 500,
        easing: "cubic-bezier(.2,.75,.25,1)",
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      el.style.opacity = "";
    };
  }, [src, from]);
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-500 ${gone ? "opacity-0" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- 大きさを合わせて書き出してある画像 */}
      <img ref={img} src={src} alt="" className="h-[80%] w-[94%] object-contain" />
    </div>
  );
}

/**
 * シャッターの開いたガレージ。中の3Dマシンを指で回せる。
 * 3Dの仕組みとデータ（約5MB）は、このページを開いたときだけ読み込む。読み込みが終わるまでシャッターは閉まっている。
 */
export default function GarageCar({
  car,
  color,
  caption = "2026年のマシン",
  loadingText = "ガレージを開けています",
  note = "なぞると回ります。Fラボの手作り3Dで、フェラーリやF1の公式のものではありません。",
  height = "h-[300px] lg:h-[430px]",
  poster,
}: {
  car: GarageCarInfo;
  color: string;
  /** 車の名前の上に出す1行 */
  caption?: string;
  loadingText?: string;
  note?: string;
  /** 3Dを出す場所の高さ */
  height?: string;
  /** 渡すと、シャッターの代わりにこの写真が大きく出てくる */
  poster?: Poster;
}) {
  const t = useT();
  const label = `${car.name} 3D`;
  const { dir, cockpit } = car;
  const close = !!poster;
  const stage = useRef<HTMLDivElement>(null);
  const viewer = useRef<CarViewer | null>(null);
  const [status, setStatus] = useState<"loading" | "open" | "failed">("loading");
  const [progress, setProgress] = useState(0);
  const [view, setView] = useState(-1);
  const [spinning, setSpinning] = useState(false);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const stop = new AbortController();
    const el = stage.current;
    if (!el) return;
    import("@/lib/carViewer")
      .then(({ createCarViewer }) =>
        createCarViewer(
          {
            stage: el,
            dir,
            label,
            cockpit,
            close,
            onProgress: setProgress,
            onState: (v, spin) => {
              setView(v);
              setSpinning(spin);
            },
          },
          stop.signal,
        ),
      )
      .then((v) => {
        if (!v) return;
        if (stop.signal.aborted) return v.dispose();
        viewer.current = v;
        setStatus("open");
      })
      .catch((e) => {
        if (stop.signal.aborted) return;
        console.error("[garage] 3D failed:", e);
        setStatus("failed");
      });
    return () => {
      stop.abort();
      viewer.current?.dispose();
      viewer.current = null;
    };
  }, [dir, label, cockpit, close]);

  // 画面いっぱいの間は、後ろのページを動かさない。Esc でも閉じる
  useEffect(() => {
    viewer.current?.setFull(full);
    if (!full) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFull(false);
    document.documentElement.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [full]);

  const button = "min-h-11 rounded-md text-[13px] font-black whitespace-nowrap";
  const open = status === "open";
  return (
    <div data-full={full || undefined} className={`flex flex-col bg-white text-ink ${full ? "fixed inset-0 z-[100] pb-[env(safe-area-inset-bottom)]" : ""}`}>
      <div className={`relative ${poster ? "" : "overflow-hidden"} bg-[radial-gradient(120%_85%_at_50%_52%,#fbfaf9_0%,#e9e7e4_48%,#c4c1bd_100%)] ${full ? "min-h-0 flex-1" : height}`}>
        <div ref={stage} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
        <p className="pointer-events-none absolute start-3 top-2.5 leading-tight font-black">
          <span className="block text-[13px]">
            <T>{caption}</T>
          </span>
          <Keep className="num text-[30px] leading-none font-extrabold">{car.name}</Keep>
        </p>
        {open && (
          <div className="absolute end-2 top-2 flex gap-1">
            <button type="button" aria-label={t("近づける")} onClick={() => viewer.current?.zoom(0.75)} className={`${button} w-11 bg-white text-xl shadow`}>
              <Keep>＋</Keep>
            </button>
            <button type="button" aria-label={t("離す")} onClick={() => viewer.current?.zoom(1 / 0.75)} className={`${button} w-11 bg-white text-xl shadow`}>
              <Keep>－</Keep>
            </button>
            <button type="button" onClick={() => setFull(!full)} className={`${button} bg-ink px-3 text-white shadow`}>
              <T>{full ? "閉じる" : "大きく見る"}</T>
            </button>
          </div>
        )}
        {poster && <PosterCar poster={poster} gone={open} />}
        {poster ? (
          !open && (
            <div className="absolute inset-x-0 bottom-3 z-20 flex justify-center">
              <div role="status" className="flex flex-col gap-1.5 bg-ink px-4 py-2.5 text-center text-[13px] font-black text-white">
                <T>{status === "failed" ? "この端末では3Dを表示できませんでした" : loadingText}</T>
                {status === "loading" && (
                  <span className="block h-1.5 w-full bg-[#3a3a3f]">
                    <span className="block h-full bg-white transition-[width]" style={{ width: `${Math.round(progress * 100)}%` }} />
                  </span>
                )}
              </div>
            </div>
          )
        ) : (
          <div
            aria-hidden={open}
            className={`shutter absolute inset-0 flex items-center justify-center border-b-[9px] border-ink transition-transform duration-[1400ms] ease-in-out motion-reduce:duration-0 ${open ? "pointer-events-none -translate-y-full" : ""}`}
            style={{ backgroundColor: color }}
          >
            <div role="status" className="flex flex-col gap-2 bg-ink px-5 py-3.5 text-center text-[15px] font-black text-white">
              <T>{status === "failed" ? "この端末では3Dを表示できませんでした" : loadingText}</T>
              {status === "loading" && (
                <span className="block h-1.5 w-full bg-[#3a3a3f]">
                  <span className="block h-full bg-white transition-[width]" style={{ width: `${Math.round(progress * 100)}%` }} />
                </span>
              )}
            </div>
          </div>
        )}
      </div>
      <div className="grid grid-cols-3 gap-1 border-b border-line p-1.5 sm:grid-cols-6">
        {VIEWS.map((name, i) => (
          <button key={name} type="button" disabled={!open} aria-pressed={view === i} onClick={() => viewer.current?.go(i)} className={`${button} ${view === i ? "bg-ink text-white" : "bg-[#ececef]"}`}>
            <T>{name}</T>
          </button>
        ))}
        <button type="button" disabled={!open} aria-pressed={spinning} onClick={() => viewer.current?.setSpin(!spinning)} className={`${button} ${spinning ? "bg-ink text-white" : "bg-[#ececef]"}`}>
          <T>自動で回す</T>
        </button>
      </div>
      {!full && (
        <p className="px-4 py-2.5 text-[13px] leading-relaxed text-mute">
          <T>{note}</T>
        </p>
      )}
    </div>
  );
}
