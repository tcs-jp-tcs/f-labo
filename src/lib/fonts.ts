import {
  Noto_Sans_Arabic,
  Noto_Sans_Bengali,
  Noto_Sans_Devanagari,
  Noto_Sans_Thai,
  Saira_Semi_Condensed,
  Zen_Kaku_Gothic_New,
} from "next/font/google";

const zen = Zen_Kaku_Gothic_New({
  variable: "--font-zen",
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  display: "swap",
});

/** 数字用 */
const saira = Saira_Semi_Condensed({
  variable: "--font-saira",
  subsets: ["latin"],
  weight: ["600", "800"],
  display: "swap",
});

// Google翻訳で非ラテン文字へ切替えた際の豆腐（□）対策。
// 各スクリプト専用 Noto Sans を body の font-family フォールバックに足す。
// preload:false=日本語ユーザーには不要なので初期ロードしない（必要な文字が出た時のみ取得）。
const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  display: "swap",
  preload: false,
});
const notoArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
  display: "swap",
  preload: false,
});
const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  display: "swap",
  preload: false,
});
const notoThai = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai"],
  display: "swap",
  preload: false,
});

export const siteFontClass = [zen, saira, notoDevanagari, notoArabic, notoBengali, notoThai]
  .map((f) => f.variable)
  .join(" ");
