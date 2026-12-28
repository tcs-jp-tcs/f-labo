"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { TZ_KEY as STORAGE_KEY } from "@/lib/tzBoot";

/**
 * 訪問者の表示タイムゾーンと「いま」の単一ソース。
 * 既定は端末の自動判定（Intl）。上のボタンで手動上書きでき、localStorage に永続化する。
 * 最初の描画では端末の地域が分からないので、日本語サイトは日本時間、英語の入口は UTC で出し、
 * 読み込みが終わりしだい見る人の時間へ変わる。それまで時刻は隠しておく（lib/tzBoot.ts）。
 */

type TzMode = "auto" | "manual";

type TzContextValue = {
  /** 解決済みTZ（手動 > 自動）。SSR/mount前は null。 */
  tz: string | null;
  /** 画面の時刻に使うTZ。解決前は既定値が入る。 */
  zone: string;
  /** 端末のTZ。SSR/mount前は null。 */
  auto: string | null;
  mode: TzMode;
  /** iana を渡すと手動設定、null で自動（端末）に戻す。 */
  setTz: (iana: string | null) => void;
  /** いまの時刻（ミリ秒）。1分ごとに進む。 */
  now: number;
};

const TzContext = createContext<TzContextValue>({
  tz: null,
  zone: "Asia/Tokyo",
  auto: null,
  mode: "auto",
  setTz: () => {},
  now: 0,
});

export function useTz() {
  return useContext(TzContext);
}

function detectAutoTz(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Tokyo";
  } catch {
    return "Asia/Tokyo";
  }
}

/** 保存されていた地域がこの端末で使えるかを確かめる */
function isValidTz(tz: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

export default function TzProvider({
  defaultTz,
  initialNow,
  children,
}: {
  defaultTz: string;
  /** サーバーで画面を作った時刻（最初の描画をサーバーとそろえるため） */
  initialNow: number;
  children: React.ReactNode;
}) {
  const [auto, setAuto] = useState<string | null>(null);
  const [manual, setManual] = useState<string | null>(null);
  const [now, setNow] = useState(initialNow);

  // mount後に localStorage の手動設定を復元。無ければ端末の自動判定。
  useEffect(() => {
    setAuto(detectAutoTz());
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && isValidTz(saved)) setManual(saved);
    } catch {
      /* localStorage 不可環境は無視 */
    }
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  // 見る人の時間に直った画面ができたので、隠していた時刻を見せる
  useEffect(() => {
    if (auto) delete document.documentElement.dataset.tzwait;
  }, [auto]);

  const setTz = useCallback((iana: string | null) => {
    try {
      if (iana) localStorage.setItem(STORAGE_KEY, iana);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* localStorage 不可環境は無視 */
    }
    setManual(iana);
  }, []);

  const tz = manual ?? auto;
  const value = useMemo(
    () => ({
      tz,
      zone: tz ?? defaultTz,
      auto,
      mode: (manual ? "manual" : "auto") as TzMode,
      setTz,
      now,
    }),
    [tz, defaultTz, auto, manual, setTz, now],
  );

  return <TzContext.Provider value={value}>{children}</TzContext.Provider>;
}
