/**
 * チームの歴史。2026年最終戦アブダビGP（2026年12月6日）終了時点。
 * 数え方は全チーム共通で「いまのチーム名で走った年だけ」。前身のチームの分は predecessors に分け、合計に入れない。
 *
 * 確かめたもの（2026年12月28日）:
 * - F1公式の各チームのページ formula1.com/en/teams/… （勝利数とコンストラクターズタイトルの回数）
 * - Wikipedia（英語版）の List of Formula One constructors / Grand Prix winners (constructors) /
 *   World Constructors' Champions / World Drivers' Champions （年、前身、ドライバーズタイトル）
 *
 * F1公式と違うところ:
 * - フェラーリの勝利数は F1公式が251、Wikipedia と Tracing Insights が250。F1公式に合わせて 251（2026-12-28 の決定）。
 *   同じ数え方で数字が食い違うときは F1公式を使う。
 * - メルセデスの勝利数は F1公式が135。1954〜1955年の9勝が入っていないので、足した144を使っている。
 * - F1公式の「First Team Entry」と勝利数は、前身を含めるかどうかがチームごとに違うので、そのままは使っていない。
 *   （例: アルピーヌは初参戦1986年・21勝・タイトル2回。ルノーの20勝と2005年・2006年が入っている）
 */
export const HISTORY_AS_OF = "2026年最終戦アブダビGP（12月6日）終了時点。いまのチーム名で走った年だけを数えています。";

type Titles = { constructors: number[]; drivers: number[] };
export type Predecessor = Partial<Titles> & { ja: string; en: string; years: string; wins: number };
export type TeamHistory = Titles & {
  firstYear: number;
  wins: number;
  /** 古い順 */
  predecessors?: Predecessor[];
};

export const TEAM_HISTORY: Record<string, TeamHistory> = {
  mercedes: {
    firstYear: 1954,
    wins: 144,
    constructors: [2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2026],
    // 1954年のファンジオは、開幕の2戦がマセラティ、残りがメルセデス
    drivers: [1954, 1955, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2026],
    predecessors: [
      { ja: "ティレル", en: "Tyrrell", years: "1970–1998", wins: 23, constructors: [1971], drivers: [1971, 1973] },
      { ja: "BAR", en: "BAR", years: "1999–2005", wins: 0 },
      { ja: "ホンダ", en: "Honda", years: "2006–2008", wins: 1 },
      { ja: "ブラウンGP", en: "Brawn GP", years: "2009", wins: 8, constructors: [2009], drivers: [2009] },
    ],
  },
  ferrari: {
    firstYear: 1950,
    wins: 251,
    constructors: [1961, 1964, 1975, 1976, 1977, 1979, 1982, 1983, 1999, 2000, 2001, 2002, 2003, 2004, 2007, 2008],
    drivers: [1952, 1953, 1956, 1958, 1961, 1964, 1975, 1977, 1979, 2000, 2001, 2002, 2003, 2004, 2007],
  },
  redbull: {
    firstYear: 2005,
    wins: 135,
    constructors: [2010, 2011, 2012, 2013, 2022, 2023],
    drivers: [2010, 2011, 2012, 2013, 2021, 2022, 2023, 2024],
    predecessors: [
      { ja: "スチュワート", en: "Stewart", years: "1997–1999", wins: 1 },
      { ja: "ジャガー", en: "Jaguar", years: "2000–2004", wins: 0 },
    ],
  },
  mclaren: {
    firstYear: 1966,
    wins: 206,
    constructors: [1974, 1984, 1985, 1988, 1989, 1990, 1991, 1998, 2024, 2025],
    drivers: [1974, 1976, 1984, 1985, 1986, 1988, 1989, 1990, 1991, 1998, 1999, 2008, 2025],
  },
  racingbulls: {
    firstYear: 2024,
    wins: 0,
    constructors: [],
    drivers: [],
    predecessors: [
      { ja: "ミナルディ", en: "Minardi", years: "1985–2005", wins: 0 },
      { ja: "トロロッソ", en: "Toro Rosso", years: "2006–2019", wins: 1 },
      { ja: "アルファタウリ", en: "AlphaTauri", years: "2020–2023", wins: 1 },
    ],
  },
  alpine: {
    firstYear: 2021,
    wins: 1,
    constructors: [],
    drivers: [],
    predecessors: [
      { ja: "トールマン", en: "Toleman", years: "1981–1985", wins: 0 },
      { ja: "ベネトン", en: "Benetton", years: "1986–2001", wins: 27, constructors: [1995], drivers: [1994, 1995] },
      // ルノーの通算35勝のうち、1979〜1983年の15勝は別のチーム（1977〜1985年のルノー）の分
      { ja: "ルノー", en: "Renault", years: "2002–2011", wins: 20, constructors: [2005, 2006], drivers: [2005, 2006] },
      { ja: "ロータス", en: "Lotus", years: "2012–2015", wins: 2 },
      { ja: "ルノー", en: "Renault", years: "2016–2020", wins: 0 },
    ],
  },
  haas: { firstYear: 2016, wins: 0, constructors: [], drivers: [] },
  audi: {
    firstYear: 2026,
    wins: 0,
    constructors: [],
    drivers: [],
    predecessors: [
      { ja: "ザウバー", en: "Sauber", years: "1993–2005", wins: 0 },
      { ja: "BMWザウバー", en: "BMW Sauber", years: "2006–2010", wins: 1 },
      { ja: "ザウバー", en: "Sauber", years: "2011–2018", wins: 0 },
      { ja: "アルファロメオ", en: "Alfa Romeo", years: "2019–2023", wins: 0 },
      { ja: "キック・ザウバー", en: "Kick Sauber", years: "2024–2025", wins: 0 },
    ],
  },
  williams: {
    firstYear: 1978,
    wins: 114,
    constructors: [1980, 1981, 1986, 1987, 1992, 1993, 1994, 1996, 1997],
    drivers: [1980, 1982, 1987, 1992, 1993, 1996, 1997],
  },
  astonmartin: {
    // 1959〜1960年に参戦し、2021年に戻った
    firstYear: 1959,
    wins: 0,
    constructors: [],
    drivers: [],
    predecessors: [
      { ja: "ジョーダン", en: "Jordan", years: "1991–2005", wins: 4 },
      { ja: "ミッドランド", en: "Midland", years: "2006", wins: 0 },
      { ja: "スパイカー", en: "Spyker", years: "2007", wins: 0 },
      { ja: "フォース・インディア", en: "Force India", years: "2008–2018", wins: 0 },
      { ja: "レーシング・ポイント", en: "Racing Point", years: "2019–2020", wins: 1 },
    ],
  },
  cadillac: { firstYear: 2026, wins: 0, constructors: [], drivers: [] },
};
