/**
 * ミュージアムの車の、その年の全レース結果。車ごとに、乗ったドライバー2人ぶん。
 * results は第1戦から順に「順位」。R＝リタイア、D＝失格。後ろの p はポールポジション（予選1位）。
 *
 * 出どころ（2027-01-01 に確認）: 各レースの順位とポールは Wikipedia の車のページの成績表と、
 * 過去の全結果のデータ api.jolpi.ca の2つで一致を確認。ポイントと年間順位は formula1.com の年間順位表。
 * 2023年のポイントは、スプリント（土曜の短いレース）のぶんも入った数字。スプリントの順位は results に入れない。
 * 2023年ベルギーは、予選最速のフェルスタッペンが5グリッド降格で6番手から。ポールはルクレール（formula1.com のスターティンググリッド）。
 * 1989年と1990年は良い成績の11戦ぶんだけを数えるきまりで、ポイントは数えたあとの数字。
 */
export type SeasonDriver = {
  ja: string;
  en: string;
  number: number;
  /** その年のドライバーの年間順位 */
  rank: number;
  points: number;
  results: string;
};

export type Season = {
  /** 第1戦から順に、GP の名前（PLACES のキー） */
  rounds: string;
  /** チーム（コンストラクターズ）の年間順位 */
  teamRank: number;
  drivers: [SeasonDriver, SeasonDriver];
  best11?: true;
};

/** GP の略号 → 名前 */
export const PLACES: Record<string, { ja: string; en: string }> = {
  ABU: { ja: "アブダビ", en: "Abu Dhabi" },
  ARG: { ja: "アルゼンチン", en: "Argentina" },
  AUS: { ja: "オーストラリア", en: "Australia" },
  AUT: { ja: "オーストリア", en: "Austria" },
  AZE: { ja: "アゼルバイジャン", en: "Azerbaijan" },
  BEL: { ja: "ベルギー", en: "Belgium" },
  BHR: { ja: "バーレーン", en: "Bahrain" },
  BRA: { ja: "ブラジル", en: "Brazil" },
  CAN: { ja: "カナダ", en: "Canada" },
  ESP: { ja: "スペイン", en: "Spain" },
  EUR: { ja: "ヨーロッパ", en: "Europe" },
  FRA: { ja: "フランス", en: "France" },
  GBR: { ja: "イギリス", en: "Great Britain" },
  GER: { ja: "ドイツ", en: "Germany" },
  HUN: { ja: "ハンガリー", en: "Hungary" },
  ITA: { ja: "イタリア", en: "Italy" },
  JPN: { ja: "日本", en: "Japan" },
  LVG: { ja: "ラスベガス", en: "Las Vegas" },
  MEX: { ja: "メキシコ", en: "Mexico" },
  MIA: { ja: "マイアミ", en: "Miami" },
  MON: { ja: "モナコ", en: "Monaco" },
  MXC: { ja: "メキシコシティ", en: "Mexico City" },
  NED: { ja: "オランダ", en: "Netherlands" },
  PAC: { ja: "パシフィック", en: "Pacific" },
  POR: { ja: "ポルトガル", en: "Portugal" },
  QAT: { ja: "カタール", en: "Qatar" },
  RSA: { ja: "南アフリカ", en: "South Africa" },
  SAP: { ja: "サンパウロ", en: "São Paulo" },
  SAU: { ja: "サウジアラビア", en: "Saudi Arabia" },
  SIN: { ja: "シンガポール", en: "Singapore" },
  SMR: { ja: "サンマリノ", en: "San Marino" },
  USA: { ja: "アメリカ", en: "United States" },
};

const Y1990 = "USA BRA SMR MON CAN MEX FRA GBR GER HUN BEL ITA POR ESP JPN AUS";

export const SEASONS = {
  "mp4-5-senna": {
    rounds: "BRA SMR MON MEX USA CAN FRA GBR GER HUN BEL ITA POR ESP JPN AUS",
    teamRank: 1,
    best11: true,
    drivers: [
      { ja: "アイルトン・セナ", en: "Ayrton Senna", number: 1, rank: 2, points: 60, results: "11p 1p 1p 1p Rp 7 R Rp 1p 2 1p Rp Rp 1p Dp Rp" },
      { ja: "アラン・プロスト", en: "Alain Prost", number: 2, rank: 1, points: 76, results: "2 2 2 5 1 Rp 1p 1 2 4 2 1 2 3 R R" },
    ],
  },
  "mp4-5b-senna": {
    rounds: Y1990,
    teamRank: 1,
    best11: true,
    drivers: [
      { ja: "アイルトン・セナ", en: "Ayrton Senna", number: 27, rank: 1, points: 78, results: "1 3p Rp 1p 1p 20 3 3 1p 2 1p 1p 2 Rp Rp Rp" },
      { ja: "ゲルハルト・ベルガー", en: "Gerhard Berger", number: 28, rank: 3, points: 43, results: "Rp 2 2 3 4 3p 5 14 3 16 3 3 4 R R 4" },
    ],
  },
  "641-prost": {
    rounds: Y1990,
    teamRank: 2,
    best11: true,
    drivers: [
      { ja: "アラン・プロスト", en: "Alain Prost", number: 1, rank: 2, points: 71, results: "R 1 4 R 5 1 1 1 4 R 2 2 3 1 R 3" },
      { ja: "ナイジェル・マンセル", en: "Nigel Mansell", number: 2, rank: 5, points: 37, results: "R 4 R R 3 2 18p Rp R 17 R 4 1p 2 R 2" },
    ],
  },
  "fw14b-mansell": {
    rounds: "RSA MEX BRA ESP SMR MON CAN FRA GBR GER HUN BEL ITA POR JPN AUS",
    teamRank: 1,
    drivers: [
      { ja: "ナイジェル・マンセル", en: "Nigel Mansell", number: 5, rank: 1, points: 108, results: "1p 1p 1p 1p 1p 2p R 1p 1p 1p 2 2p Rp 1p Rp Rp" },
      { ja: "リカルド・パトレーゼ", en: "Riccardo Patrese", number: 6, rank: 2, points: 56, results: "2 2 2 R 2 3 R 2 2 8 Rp 3 5 R 1 R" },
    ],
  },
  "b195-schumacher": {
    rounds: "BRA ARG SMR ESP MON CAN FRA GBR GER HUN BEL ITA POR EUR PAC JPN AUS",
    teamRank: 1,
    drivers: [
      { ja: "ミハエル・シューマッハ", en: "Michael Schumacher", number: 1, rank: 1, points: 102, results: "1 3 Rp 1p 1 5p 1 R 1 11 1 R 2 1 1 1p R" },
      { ja: "ジョニー・ハーバート", en: "Johnny Herbert", number: 2, rank: 4, points: 45, results: "R 4 7 2 4 R R 1 4 4 7 1 7 5 6 3 R" },
    ],
  },
  "rb19-verstappen": {
    rounds: "BHR SAU AUS AZE MIA MON ESP CAN AUT GBR HUN BEL NED ITA SIN JPN QAT USA MXC SAP LVG ABU",
    teamRank: 1,
    drivers: [
      { ja: "マックス・フェルスタッペン", en: "Max Verstappen", number: 1, rank: 1, points: 575, results: "1p 2 1p 2 1 1p 1p 1p 1p 1p 1 1 1p 1 5 1p 1p 1 1 1p 1 1p" },
      { ja: "セルジオ・ペレス", en: "Sergio Pérez", number: 11, rank: 2, points: 285, results: "2 1p 5 1 2p 16 4 6 3 6 3 2 4 2 8 R 10 4 R 4 3 4" },
    ],
  },
} as const satisfies Record<string, Season>;

/** 「1p」→ 順位とポールの有無 */
export const parseResult = (r: string) => ({ pos: r.replace("p", ""), pole: r.endsWith("p") });

/** 優勝・表彰台（3位まで）・ポールの回数は、上の結果から数える */
export function tally(results: string) {
  const all = results.split(" ").map(parseResult);
  return {
    wins: all.filter((r) => r.pos === "1").length,
    podiums: all.filter((r) => ["1", "2", "3"].includes(r.pos)).length,
    poles: all.filter((r) => r.pole).length,
  };
}
