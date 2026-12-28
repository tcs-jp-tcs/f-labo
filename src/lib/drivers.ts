/**
 * ドライバーの名前と写真。写真はウィキメディア・コモンズから。撮影者名とライセンスは必ず一緒に出す。
 */
export type DriverPhoto = {
  by: string;
  year: number;
  licence: string;
  /** コモンズの出典ページ */
  page: string;
};
export type Driver = {
  code: string;
  ja: string;
  jaFull: string;
  en: string;
  number: number;
  result2026: { pos: number; points: number };
  photo: DriverPhoto;
};

export const DRIVERS: Driver[] = [
  {
    code: "ANT",
    ja: "アントネッリ",
    jaFull: "キミ・アントネッリ",
    en: "Kimi Antonelli",
    number: 12,
    result2026: { pos: 1, points: 442 },
    photo: {
      by: "Steffen Prößdorf",
      year: 2026,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:2026-08-23_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2026_STP_3010_%28cropped2%29.jpg",
    },
  },
  {
    code: "RUS",
    ja: "ラッセル",
    jaFull: "ジョージ・ラッセル",
    en: "George Russell",
    number: 63,
    result2026: { pos: 3, points: 294 },
    photo: {
      by: "Raph_PH",
      year: 2024,
      licence: "CC BY 2.0",
      page: "https://commons.wikimedia.org/wiki/File:KingsLeonSilverstne040724_%2828_of_112%29_%2853838006028%29_%28cropped%29.jpg",
    },
  },
  {
    code: "HAM",
    ja: "ハミルトン",
    jaFull: "ルイス・ハミルトン",
    en: "Lewis Hamilton",
    number: 44,
    result2026: { pos: 5, points: 283 },
    photo: {
      by: "Lauren Hurley / No 10 Downing Street",
      year: 2025,
      licence: "OGL 3",
      page: "https://commons.wikimedia.org/wiki/File:Prime_Minister_Keir_Starmer_meets_Sir_Lewis_Hamilton_%2854566928382%29_%28cropped%29.jpg",
    },
  },
  {
    code: "LEC",
    ja: "ルクレール",
    jaFull: "シャルル・ルクレール",
    en: "Charles Leclerc",
    number: 16,
    result2026: { pos: 6, points: 262 },
    photo: {
      by: "Gabriel Hutchinson / WikiPortraits",
      year: 2026,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Charles_Leclerc_at_the_2026_Cannes_Film_Festival_%28cropped%29.jpg",
    },
  },
  {
    code: "VER",
    ja: "フェルスタッペン",
    jaFull: "マックス・フェルスタッペン",
    en: "Max Verstappen",
    number: 3,
    result2026: { pos: 2, points: 341 },
    photo: {
      by: "Steffen Prößdorf",
      year: 2024,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3973_by_Stepro_%28medium_crop%29.jpg",
    },
  },
  {
    code: "HAD",
    ja: "ハジャー",
    jaFull: "アイザック・ハジャー",
    en: "Isack Hadjar",
    number: 6,
    result2026: { pos: 8, points: 130 },
    photo: {
      by: "Yu Chu Chin",
      year: 2026,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Isack_Hadjar_at_the_Melbourne_Walk_during_the_2026_Australian_Grand_Prix_%28028A8753%29_%28cropped%29.jpg",
    },
  },
  {
    code: "NOR",
    ja: "ノリス",
    jaFull: "ランド・ノリス",
    en: "Lando Norris",
    number: 4,
    result2026: { pos: 4, points: 284 },
    photo: {
      by: "Steffen Prößdorf",
      year: 2024,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3968_by_Stepro_%28cropped2%29.jpg",
    },
  },
  {
    code: "PIA",
    ja: "ピアストリ",
    jaFull: "オスカー・ピアストリ",
    en: "Oscar Piastri",
    number: 81,
    result2026: { pos: 7, points: 200 },
    photo: {
      by: "Liauzh",
      year: 2026,
      licence: "CC BY 4.0",
      page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Oscar_Piastri_%28cropped%29_%28cropped%29.jpg",
    },
  },
  {
    code: "LAW",
    ja: "ローソン",
    jaFull: "リアム・ローソン",
    en: "Liam Lawson",
    number: 30,
    result2026: { pos: 9, points: 91 },
    photo: {
      by: "Yu Chu Chin",
      year: 2026,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Liam_Lawson_at_the_Red_Bull_Fan_Zone_%E2%80%93_Crown_Riverwalk%2C_Melbourne_%28028A7795%29.jpg",
    },
  },
  {
    code: "LIN",
    ja: "リンドブラッド",
    jaFull: "アービッド・リンドブラッド",
    en: "Arvid Lindblad",
    number: 41,
    result2026: { pos: 11, points: 38 },
    photo: {
      by: "Yu Chu Chin",
      year: 2026,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Arvid_Lindblad_at_the_Red_Bull_Fan_Zone_%E2%80%93_Crown_Riverwalk%2C_Melbourne_%28028A7869%29_%28cropped%29.jpg",
    },
  },
  {
    code: "GAS",
    ja: "ガスリー",
    jaFull: "ピエール・ガスリー",
    en: "Pierre Gasly",
    number: 10,
    result2026: { pos: 10, points: 54 },
    photo: {
      by: "Morio",
      year: 2017,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Pierre_Gasly_2017_Malaysia.jpg",
    },
  },
  {
    code: "COL",
    ja: "コラピント",
    jaFull: "フランコ・コラピント",
    en: "Franco Colapinto",
    number: 43,
    result2026: { pos: 12, points: 35 },
    photo: {
      by: "Yu Chu Chin",
      year: 2026,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Franco_Colapinto_at_the_Melbourne_Walk_during_the_2026_Australian_Grand_Prix_%28028A8698%29_cropped.jpg",
    },
  },
  {
    code: "BEA",
    ja: "ベアマン",
    jaFull: "オリバー・ベアマン",
    en: "Oliver Bearman",
    number: 87,
    result2026: { pos: 13, points: 24 },
    photo: {
      by: "Liauzh",
      year: 2025,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:2025_Japan_GP_-_Haas_-_Oliver_Bearman_-_Thursday_%28cropped%29.jpg",
    },
  },
  {
    code: "CAM",
    ja: "カマラ",
    jaFull: "ラファエル・カマラ",
    en: "Rafael Câmara",
    number: 50,
    result2026: { pos: 25, points: 0 },
    photo: {
      by: "KVYTICAL",
      year: 2022,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Rafael_C%C3%A2mara_in_2022.jpg",
    },
  },
  {
    code: "HUL",
    ja: "ヒュルケンベルグ",
    jaFull: "ニコ・ヒュルケンベルグ",
    en: "Nico Hülkenberg",
    number: 27,
    result2026: { pos: 15, points: 14 },
    photo: {
      by: "Liauzh",
      year: 2026,
      licence: "CC BY 4.0",
      page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Nico_Hulkenberg.jpg",
    },
  },
  {
    code: "BOR",
    ja: "ボルトレート",
    jaFull: "ガブリエル・ボルトレート",
    en: "Gabriel Bortoleto",
    number: 5,
    result2026: { pos: 14, points: 15 },
    photo: {
      by: "Yu Chu Chin",
      year: 2026,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Gabriel_Bortoleto_at_the_Melbourne_Walk_during_the_2026_Australian_Grand_Prix_%28028A8581%29_cropped.jpg",
    },
  },
  {
    code: "SAI",
    ja: "サインツ",
    jaFull: "カルロス・サインツ",
    en: "Carlos Sainz",
    number: 55,
    result2026: { pos: 16, points: 11 },
    photo: {
      by: "LucaFazPhoto",
      year: 2026,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Carlos_Sainz_at_the_83rd_Venice_FILM_festival-9_%28cropped%29.jpg",
    },
  },
  {
    code: "ALB",
    ja: "アルボン",
    jaFull: "アレクサンダー・アルボン",
    en: "Alexander Albon",
    number: 23,
    result2026: { pos: 19, points: 5 },
    photo: {
      by: "Yu Chu Chin",
      year: 2026,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Alex_Albon_at_the_Melbourne_Walk_during_the_2026_Australian_Grand_Prix_%28028A8626%29_%28cropped%29.jpg",
    },
  },
  {
    code: "ALO",
    ja: "アロンソ",
    jaFull: "フェルナンド・アロンソ",
    en: "Fernando Alonso",
    number: 14,
    result2026: { pos: 18, points: 7 },
    photo: {
      by: "Liauzh",
      year: 2026,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Fernando_Alonso.jpg",
    },
  },
  {
    code: "STR",
    ja: "ストロール",
    jaFull: "ランス・ストロール",
    en: "Lance Stroll",
    number: 18,
    result2026: { pos: 22, points: 0 },
    photo: {
      by: "Liauzh",
      year: 2025,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:2025_Japan_GP_-_Aston_Martin_-_Lance_Stroll_-_Fanzone_Stage_%28cropped%29.jpg",
    },
  },
  {
    code: "PER",
    ja: "ペレス",
    jaFull: "セルジオ・ペレス",
    en: "Sergio Pérez",
    number: 11,
    result2026: { pos: 24, points: 0 },
    photo: {
      by: "Steffen Prößdorf",
      year: 2024,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:2024-08-25_Motorsport%2C_Formel_1%2C_Gro%C3%9Fer_Preis_der_Niederlande_2024_STP_3758_by_Stepro_%28cropped%29.jpg",
    },
  },
  {
    code: "BOT",
    ja: "ボッタス",
    jaFull: "バルテリ・ボッタス",
    en: "Valtteri Bottas",
    number: 77,
    result2026: { pos: 23, points: 0 },
    photo: {
      by: "Yu Chu Chin",
      year: 2026,
      licence: "CC BY-SA 4.0",
      page: "https://commons.wikimedia.org/wiki/File:Valtteri_Bottas_at_the_2026_Adelaide_Motorsport_Festival_%28028A7556%29.jpg",
    },
  },
];

const BY_CODE = new Map(DRIVERS.map((d) => [d.code, d]));
export const driverByCode = (code: string) => BY_CODE.get(code);
export const driverPhoto = (code: string) => `/images/drivers/${code.toLowerCase()}.webp`;

/** 写真は無いが、結果や順位表に出てくる名前（日本語 ⇔ 英語） */
const OTHER_NAMES: [ja: string, en: string][] = [
  ["角田裕毅", "Tsunoda"],
  ["平川亮", "Hirakawa"],
  ["オコン", "Ocon"],
  ["ベッテル", "Vettel"],
  ["リカルド", "Ricciardo"],
  ["ライコネン", "Räikkönen"],
  ["ロズベルグ", "Rosberg"],
  ["マグヌッセン", "Magnussen"],
  ["シューマッハー", "Schumacher"],
  ["岩佐歩夢", "Iwasa"],
  ["ベスティ", "Vesti"],
  ["クロフォード", "Crawford"],
  ["バンドーン", "Vandoorne"],
  ["スレーター", "Slater"],
  ["デ・ラ・ロサ", "de la Rosa"],
];
/** データの中の表記ゆれ */
const ALIAS: Record<string, string> = { ハジャール: "ハジャー", ボルトレト: "ボルトレート", ROSA: "デ・ラ・ロサ" };

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

const NAMES = [...DRIVERS.map((d) => [d.ja, d.en.split(" ").pop() as string] as const), ...OTHER_NAMES];
const LOOKUP = new Map<string, readonly [string, string]>();
for (const n of NAMES) {
  LOOKUP.set(n[0], n);
  LOOKUP.set(plain(n[1]), n);
}

/** 「M.VERSTAPPEN」「K.アントネッリ」などの表記を、見せる言語の名前にそろえる。知らない名前はそのまま */
export function driverName(raw: string, lang: string): string {
  const s = raw.trim();
  const last = s.replace(/^[^\s.]{1,3}\.\s*/, "").split(/[\s・]/).pop() ?? s;
  const hit = LOOKUP.get(ALIAS[last] ?? last) ?? LOOKUP.get(ALIAS[plain(last)] ?? plain(last)) ?? LOOKUP.get(s);
  return hit ? hit[lang === "ja" ? 0 : 1] : s;
}
