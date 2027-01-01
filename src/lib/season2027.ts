import calendar from "@/data/calendar2027.json";

/**
 * 2027年の全24戦。出典: F1公式 formula1.com/en/racing/2027/{開催地}（2026-12-28 確認）。
 * 時刻はすべて UTC。変更が出たら src/data/calendar2027.json を直す。
 */
export type SessionKey = "fp1" | "fp2" | "fp3" | "sq" | "sprint" | "quali" | "race";

export const SESSION_LABEL: Record<SessionKey, string> = {
  fp1: "フリー走行1",
  fp2: "フリー走行2",
  fp3: "フリー走行3",
  sq: "スプリント予選",
  sprint: "スプリント",
  quali: "予選",
  race: "決勝",
};

export type Round = {
  round: number;
  /** サーキット図鑑のページ（/circuits/{slug}） */
  slug: string;
  ja: string;
  en: string;
  sprint: boolean;
  sessions: { key: SessionKey; ts: number }[];
  fp1: number;
  race: number;
};

export const ROUNDS: Round[] = calendar.map((r) => {
  const sessions = Object.entries(r.sessions).map(([key, iso]) => ({
    key: key as SessionKey,
    ts: Date.parse(iso),
  }));
  return {
    round: r.round,
    slug: r.slug,
    ja: r.ja,
    en: r.en,
    sprint: r.sprint,
    sessions,
    fp1: sessions[0].ts,
    race: sessions[sessions.length - 1].ts,
  };
});

const HOUR = 3_600_000;
/** 決勝の開始からこの時間までは「まだ終わっていない」とみなす */
const RACE_LENGTH = 3 * HOUR;

export const nextRound = (now: number): Round | undefined =>
  ROUNDS.find((r) => r.race + RACE_LENGTH > now);

/** レースの週（走り出しの4日前から決勝の終わりまで）なら、その1戦 */
export function raceWeekRound(now: number): Round | undefined {
  const r = nextRound(now);
  return r && now > r.fp1 - 96 * HOUR ? r : undefined;
}

export const roundBySlug = (slug: string) => ROUNDS.find((r) => r.slug === slug);

/** 国や開催地の名前。JA/EN 以外の2言語 */
export const PLACE_PT_ES: Record<string, readonly [string, string]> = {
  Bahrain: ["Bahrein", "Baréin"],
  "Saudi Arabia": ["Arábia Saudita", "Arabia Saudí"],
  Australia: ["Austrália", "Australia"],
  Japan: ["Japão", "Japón"],
  China: ["China", "China"],
  Miami: ["Miami", "Miami"],
  Canada: ["Canadá", "Canadá"],
  Monaco: ["Mônaco", "Mónaco"],
  Portugal: ["Portugal", "Portugal"],
  "Great Britain": ["Grã-Bretanha", "Gran Bretaña"],
  Austria: ["Áustria", "Austria"],
  Belgium: ["Bélgica", "Bélgica"],
  Hungary: ["Hungria", "Hungría"],
  Italy: ["Itália", "Italia"],
  Spain: ["Espanha", "España"],
  Azerbaijan: ["Azerbaijão", "Azerbaiyán"],
  Türkiye: ["Turquia", "Turquía"],
  Singapore: ["Singapura", "Singapur"],
  "United States": ["Estados Unidos", "Estados Unidos"],
  Mexico: ["México", "México"],
  Brazil: ["Brasil", "Brasil"],
  "Las Vegas": ["Las Vegas", "Las Vegas"],
  Qatar: ["Catar", "Catar"],
  "Abu Dhabi": ["Abu Dhabi", "Abu Dabi"],
  Netherlands: ["Países Baixos", "Países Bajos"],
  "São Paulo": ["São Paulo", "São Paulo"],
  "Mexico City": ["Cidade do México", "Ciudad de México"],
  "Barcelona-Catalunya": ["Barcelona-Catalunha", "Barcelona-Cataluña"],
  Malaysia: ["Malásia", "Malasia"],
  // ミュージアムの昔のレース
  Argentina: ["Argentina", "Argentina"],
  Europe: ["Europa", "Europa"],
  France: ["França", "Francia"],
  Germany: ["Alemanha", "Alemania"],
  Pacific: ["Pacífico", "Pacífico"],
  "San Marino": ["San Marino", "San Marino"],
  "South Africa": ["África do Sul", "Sudáfrica"],
};

/** データの中の「〇〇GP」→ 開催地の名前（2027年に無いものだけ足す） */
const OTHER_PLACES: Record<string, string> = {
  オランダ: "Netherlands",
  サンパウロ: "São Paulo",
  メキシコシティ: "Mexico City",
  "バルセロナ・カタルーニャ": "Barcelona-Catalunya",
};
export function placeOfGp(gpName: string): { ja: string; en: string } | undefined {
  const m = gpName.match(/^(.+)GP$/);
  if (!m) return undefined;
  const en = ROUNDS.find((r) => r.ja === m[1])?.en ?? OTHER_PLACES[m[1]];
  return en ? { ja: m[1], en } : undefined;
}

/* ---- 開幕までの予定（日付は現地。出典: PlanetF1 2026-12-17、F1公式） ---- */
export type LaunchEvent = {
  /** 現地の日付（UTC 0時で表した日） */
  day: number;
  /** ロゴを出すチーム（全チーム合同は null） */
  team: string | null;
  car?: string;
};
export const LAUNCHES: LaunchEvent[] = [
  { day: Date.UTC(2027, 1, 8), team: "williams", car: "FW50" },
  { day: Date.UTC(2027, 1, 17), team: "ferrari", car: "SF-27" },
  { day: Date.UTC(2027, 1, 17), team: "alpine", car: "A527" },
  { day: Date.UTC(2027, 1, 18), team: null },
];
export const PRESEASON_TEST = { from: Date.UTC(2027, 1, 24), to: Date.UTC(2027, 1, 27) };
