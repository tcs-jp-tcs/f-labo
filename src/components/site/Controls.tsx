"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { isStandalone, useLang, useT } from "@/components/LangProvider";
import { useTz } from "@/components/TzProvider";
import { formatAt } from "@/lib/clock";
import { isOwnLang } from "@/lib/i18n";
import { ALL_LANGUAGES, PRIMARY_LANGUAGES, type Language } from "@/lib/languages";
import { TZ_OPTIONS, allTimeZones, tzRegionIn } from "@/lib/timezone";
import { Clock, Cross, Down, Globe } from "./Icons";
import { T, zoneLabel } from "./Text";

const PRIMARY = new Set(PRIMARY_LANGUAGES.map((l) => l.code));
const LANGUAGES: Language[] = [
  ...PRIMARY_LANGUAGES,
  ...ALL_LANGUAGES.filter((l, i, a) => !PRIMARY.has(l.code) && a.findIndex((x) => x.code === l.code) === i),
];

const BTN = "flex h-11 items-center justify-center gap-1.5 whitespace-nowrap text-[15px] font-black text-white";
const on = (active: boolean) => (active ? "bg-flabo-red" : "bg-panel hover:bg-[#3a3a40]");

type Item = { key: string; a: string; b: string; active: boolean; pick: () => void; off?: boolean };

function ItemButton({ item }: { item: Item }) {
  return (
    <button
      type="button"
      aria-pressed={item.active}
      disabled={item.off}
      onClick={item.pick}
      className={`flex min-h-[54px] flex-col justify-center gap-px px-3 py-1.5 text-start text-white disabled:opacity-40 ${on(item.active)}`}
    >
      <span className="text-base leading-tight font-black">{item.a}</span>
      <span className={`text-[13px] ${item.active ? "text-white" : "text-fog"}`}>{item.b}</span>
    </button>
  );
}

/** 上に置く「日本語 / English / 地球 / 時計」のボタンと、開いたときの一覧 */
export default function Controls() {
  const { site, lang, setLang } = useLang();
  const { zone, auto, mode, setTz, now } = useTz();
  const t = useT();
  const [open, setOpen] = useState<"lang" | "time" | null>(null);
  const [query, setQuery] = useState("");
  const [standalone, setStandalone] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => setStandalone(isStandalone()), []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggle = (p: "lang" | "time") => {
    setOpen((v) => (v === p ? null : p));
    setQuery("");
  };
  const q = query.trim().toLowerCase();

  const items: Item[] = useMemo(() => {
    if (open === "lang") {
      return LANGUAGES.filter((l) => !q || `${l.native} ${l.en} ${l.code}`.toLowerCase().includes(q)).map((l) => ({
        key: l.code,
        a: l.native,
        b: l.en,
        active: l.code === lang,
        off: standalone && !isOwnLang(l.code),
        pick: () => {
          setOpen(null);
          setLang(l.code);
        },
      }));
    }
    if (open === "time") {
      const main = TZ_OPTIONS.map((o) => o.iana);
      const zones = q
        ? [...main, ...allTimeZones().filter((z) => !main.includes(z))]
            .filter((z) => `${z} ${tzRegionIn(z, "ja")} ${tzRegionIn(z, "en")} ${tzRegionIn(z, lang)}`.toLowerCase().replace(/_/g, " ").includes(q))
            .slice(0, 40)
        : main;
      return zones.map((z) => ({
        key: z,
        a: tzRegionIn(z, lang),
        b: formatAt(now, z, lang, "time"),
        active: mode === "manual" && zone === z,
        pick: () => {
          setTz(z);
          setOpen(null);
        },
      }));
    }
    return [];
  }, [open, q, lang, standalone, setLang, now, mode, zone, setTz]);

  const region = zone === "UTC" ? "UTC" : tzRegionIn(zone, lang);
  const other = lang !== "ja" && lang !== "en" ? LANGUAGES.find((l) => l.code === lang) : undefined;

  return (
    <div ref={box} translate="no" className="notranslate relative lg:static">
      <div className="flex gap-0.5 lg:gap-2.5">
        <div role="group" aria-label="Language" className="flex gap-0.5">
          <button type="button" lang="ja" aria-pressed={lang === "ja"} onClick={() => setLang("ja")} className={`${BTN} px-3.5 ${on(lang === "ja")}`}>
            日本語
          </button>
          <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={`${BTN} px-3.5 ${on(lang === "en")}`}>
            English
          </button>
          <button
            type="button"
            aria-label="ほかの言語 / More languages"
            aria-expanded={open === "lang"}
            onClick={() => toggle("lang")}
            className={`${BTN} min-w-[54px] px-2 ${on(!!other)}`}
          >
            <Globe />
            {other && <span className="text-[13px]">{other.code.split("-")[0].toUpperCase()}</span>}
            <Down />
          </button>
        </div>
        <button
          type="button"
          aria-label={`${t("時間を選ぶ")} / Time zone`}
          aria-expanded={open === "time"}
          onClick={() => toggle("time")}
          className={`${BTN} min-w-0 flex-1 px-2 lg:max-w-[230px] lg:flex-none lg:px-3 ${on(false)}`}
        >
          <Clock />
          <span className="tzv truncate">{zone === "UTC" ? region : zoneLabel(region, lang)}</span>
          <Down />
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-label={t(open === "lang" ? "言語を選ぶ" : "時間を選ぶ")}
          className="absolute inset-x-0 top-[46px] z-[60] h-[calc(100dvh-190px)] max-h-[669px] overflow-y-auto overscroll-contain border-t-4 border-flabo-red bg-ink px-3.5 pt-2 pb-5 text-white shadow-[0_18px_40px_rgba(0,0,0,.6)] lg:inset-x-auto lg:end-6 lg:top-[72px] lg:h-[600px] lg:max-h-[calc(100dvh-90px)] lg:w-[440px]"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black">
              <T>{open === "lang" ? "言語を選ぶ" : "時間を選ぶ"}</T>
            </h2>
            <button type="button" aria-label={t("閉じる")} onClick={() => setOpen(null)} className="flex size-11 items-center justify-center">
              <Cross />
            </button>
          </div>
          {open === "lang" && standalone && (
            <p className="mb-1 text-[13px] leading-normal text-fog">
              <T>ホーム画面から開いたときは、4つの言語だけ選べます。ほかの言語はブラウザで開いてください。</T>
            </p>
          )}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t(open === "lang" ? "109の言語から探す" : "国や都市で探す")}
            placeholder={t(open === "lang" ? "109の言語から探す" : "国や都市で探す")}
            className="mt-1.5 mb-2.5 h-12 w-full bg-white px-3 text-base text-ink placeholder:text-mute"
          />
          {open === "time" && !q && (
            <button
              type="button"
              aria-pressed={mode === "auto"}
              onClick={() => {
                setTz(null);
                setOpen(null);
              }}
              className={`mb-1 flex min-h-[54px] w-full items-center justify-between gap-2 px-3 py-1.5 text-start ${on(mode === "auto")}`}
            >
              <span className="text-base font-black">
                <T>この端末に合わせる</T>
              </span>
              <span className={`text-[13px] ${mode === "auto" ? "text-white" : "text-fog"}`}>{auto ? tzRegionIn(auto, lang) : ""}</span>
            </button>
          )}
          <div className="grid grid-cols-2 gap-1">
            {items.map((i) => (
              <ItemButton key={i.key} item={i} />
            ))}
          </div>
          {items.length === 0 && (
            <p className="py-6 text-center text-[15px] text-fog">
              <T>見つかりません</T>
            </p>
          )}
          {site === "en" && open === "lang" && <p className="pt-3 text-[13px] text-fog">Other languages open on the main site.</p>}
        </div>
      )}
    </div>
  );
}
