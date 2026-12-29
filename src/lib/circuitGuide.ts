import { cache } from "react";
import base from "@/data/circuits2027.json";
import { animatedMapExists, getCircuitBySlug, getCircuits } from "@/lib/circuits";
import type { Circuit } from "@/lib/data";
import { getActiveReviews } from "@/lib/reviews";
import { ROUNDS } from "@/lib/season2027";

/**
 * サーキット図鑑の一覧と詳細。
 * コースの線・短い名前・2027年の開催順は src/data/circuits2027.json、数字と解説はデータベース。
 * データベースにまだ無いコース（仮の静止図）は、JSON の分だけで表示する。
 */
type Base = {
  slug: string;
  ja: string;
  en: string;
  round: number | null;
  moving: boolean;
  line: number[][];
  countryJa?: string;
  countryEn?: string;
  temp?: boolean;
  lengthKm?: number;
  firstGp?: number;
  recordRaceTime?: string;
  recordRaceDriver?: string;
  recordRaceYear?: number;
};

export type CircuitGuide = {
  slug: string;
  ja: string;
  en: string;
  round?: number;
  country: { ja: string; en: string };
  lengthKm?: number;
  /** 線をなぞって動かせるか */
  moving: boolean;
  /** 仮の静止図（形だけ） */
  temp: boolean;
  line: number[][];
};

const BASE = base as Base[];

function countryOf(b: Base) {
  const r = ROUNDS.find((x) => x.round === b.round);
  return { ja: r?.ja ?? b.countryJa ?? "", en: r?.en ?? b.countryEn ?? "" };
}

function toGuide(b: Base, inDb: boolean, lengthKm?: number): CircuitGuide {
  return {
    slug: b.slug,
    ja: b.ja,
    en: b.en,
    round: b.round ?? undefined,
    country: countryOf(b),
    lengthKm: lengthKm ?? b.lengthKm,
    moving: b.moving,
    temp: Boolean(b.temp) && !inDb,
    line: b.line,
  };
}

/** 2027年の開催順 → 開催の無いコース */
export const getCircuitGuides = cache(async (): Promise<CircuitGuide[]> => {
  const rows = new Map((await getCircuits()).map((c) => [c.slug, c]));
  return BASE.map((b) => toGuide(b, rows.has(b.slug), rows.get(b.slug)?.lengthKm)).sort(
    (a, b) => (a.round ?? 99) - (b.round ?? 99),
  );
});

export type CircuitDetail = {
  guide: CircuitGuide;
  /** 正式名。仮のコースは短い名前と同じ */
  nameJa: string;
  nameEn: string;
  data: Partial<Circuit>;
  /** 区間や高低差まで入った動くコース図（public/circuit-maps）があるとき、そのキー */
  mapKey?: string;
};

export const getCircuitDetail = cache(async (slug: string): Promise<CircuitDetail | null> => {
  const b = BASE.find((x) => x.slug === slug);
  if (!b) return null;
  const row = await getCircuitBySlug(slug);
  return {
    guide: toGuide(b, Boolean(row), row?.lengthKm),
    nameJa: row?.nameJa ?? b.ja,
    nameEn: row?.nameEn ?? b.en,
    data: row ?? {
      lengthKm: b.lengthKm,
      firstGp: b.firstGp,
      recordRaceTime: b.recordRaceTime,
      recordRaceDriver: b.recordRaceDriver,
      recordRaceYear: b.recordRaceYear,
    },
    mapKey: animatedMapExists(row?.mapEmbedKey) ? row?.mapEmbedKey : undefined,
  };
});

/**
 * 2026年にそのコースで行われたレースの番号（2026年の日程。schedules テーブルで 2026-12-29 確認）。
 * バーレーンGPはマレーシアのセパンで行われたので、サヒールとセパンの両方から同じ記事に行ける。
 * 2026年に開催の無かったコース（ジェッダ・ポルティマオ・イスタンブール）は入れない＝ボタンも出ない。
 */
const ROUND_2026: Record<string, number> = {
  "albert-park": 1,
  shanghai: 2,
  suzuka: 3,
  miami: 4,
  montreal: 5,
  monaco: 6,
  "barcelona-catalunya": 7,
  "red-bull-ring": 8,
  silverstone: 9,
  "spa-francorchamps": 10,
  hungaroring: 11,
  zandvoort: 12,
  monza: 13,
  madring: 14,
  baku: 15,
  bahrain: 16,
  sepang: 16,
  singapore: 17,
  cota: 18,
  mexico: 19,
  interlagos: 20,
  "las-vegas": 21,
  lusail: 22,
  "yas-marina": 23,
};

export type CircuitReview = {
  slug: string;
  subtitle: string;
  /** 記事のレースが、このコースではなく別の場所で行われた */
  movedToSepang: boolean;
};

/** そのコースの2026年のレースレビュー。記事がまだ無ければ undefined（載せると自動で出る） */
export async function getCircuitReview(slug: string): Promise<CircuitReview | undefined> {
  const round = ROUND_2026[slug];
  if (!round) return undefined;
  const r = (await getActiveReviews()).find((v) => v.category === "F1" && v.round === round && v.date.includes("2026"));
  return r && { slug: r.slug, subtitle: r.subtitle, movedToSepang: slug === "bahrain" };
}

export const circuitSlugs = () => BASE.map((b) => b.slug);

/** 点の並び → SVG の線 */
export const outlinePath = (line: number[][]) => (line.length ? `M${line.map((p) => p.join(" ")).join("L")}Z` : "");
