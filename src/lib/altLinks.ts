import type { Metadata } from "next";

/** 同じ中身の日本語ページと英語ページを、検索エンジンに結びつける */
export function altLinks(ja: string, en: string, here: "ja" | "en"): Metadata["alternates"] {
  return { canonical: here === "ja" ? ja : en, languages: { ja, en, "x-default": en } };
}
