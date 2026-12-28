/**
 * 2027年の11チーム。ドライバーは2027年の顔ぶれ、担当者は2026年12月時点。
 * 色は文字との見やすさを確かめた値なので、変えるときは ink（文字色）も一緒に見直す。
 */
export type Staff = { role: string; roleEn: string; name: string; nameEn: string };
export type Team = {
  id: string;
  ja: string;
  /** 結果・順位表のデータと同じ綴り */
  en: string;
  color: string;
  ink: string;
  /** 2026年の最終順位と得点 */
  result2026: { pos: number; points: number };
  /** 2027年のマシン名（未発表なら無し） */
  car?: string;
  drivers: [string, string];
  staff: Staff[];
};

export const TEAMS: Team[] = [
  {
    id: "mercedes",
    ja: "メルセデス",
    en: "Mercedes",
    color: "#00a19c",
    ink: "#0c0c0e",
    result2026: { pos: 1, points: 736 },
    drivers: ["ANT", "RUS"],
    staff: [
      { role: "チーム代表・CEO", roleEn: "Team Principal & CEO", name: "トト・ウォルフ", nameEn: "Toto Wolff" },
      { role: "副代表", roleEn: "Deputy Team Principal", name: "ブラッドリー・ロード", nameEn: "Bradley Lord" },
      { role: "技術責任者", roleEn: "Technical Director", name: "ジェームス・アリソン", nameEn: "James Allison" },
    ],
  },
  {
    id: "ferrari",
    ja: "フェラーリ",
    en: "Ferrari",
    color: "#dc0000",
    ink: "#ffffff",
    result2026: { pos: 2, points: 545 },
    car: "SF-27",
    drivers: ["HAM", "LEC"],
    staff: [
      { role: "チーム代表（暫定）", roleEn: "Team Principal (interim)", name: "ベネデット・ヴィーニャ", nameEn: "Benedetto Vigna" },
      { role: "副代表", roleEn: "Deputy Team Principal", name: "ジェローム・ダンブロジオ", nameEn: "Jérôme d'Ambrosio" },
      { role: "車体の技術責任者", roleEn: "Technical Director, Chassis", name: "ロイック・セラ", nameEn: "Loïc Serra" },
      { role: "エンジン（動力部分）の責任者", roleEn: "Technical Director, Power Unit", name: "エンリコ・グアルティエリ", nameEn: "Enrico Gualtieri" },
      { role: "スポーティングディレクター", roleEn: "Sporting Director", name: "ディエゴ・イオベルノ", nameEn: "Diego Ioverno" },
    ],
  },
  {
    id: "redbull",
    ja: "レッドブル",
    en: "Red Bull",
    color: "#14284b",
    ink: "#ffffff",
    result2026: { pos: 3, points: 485 },
    drivers: ["VER", "HAD"],
    staff: [
      { role: "チーム代表・CEO", roleEn: "Team Principal & CEO", name: "ローラン・メキース", nameEn: "Laurent Mekies" },
      { role: "技術責任者", roleEn: "Technical Director", name: "ピエール・ワシェ", nameEn: "Pierre Waché" },
    ],
  },
  {
    id: "mclaren",
    ja: "マクラーレン",
    en: "McLaren",
    color: "#ff8000",
    ink: "#0c0c0e",
    result2026: { pos: 4, points: 484 },
    car: "MCL41",
    drivers: ["NOR", "PIA"],
    staff: [
      { role: "チーム代表", roleEn: "Team Principal", name: "アンドレア・ステラ", nameEn: "Andrea Stella" },
      { role: "CEO", roleEn: "CEO", name: "ザク・ブラウン", nameEn: "Zak Brown" },
      { role: "技術責任者", roleEn: "Technical Director", name: "ロブ・マーシャル", nameEn: "Rob Marshall" },
    ],
  },
  {
    id: "racingbulls",
    ja: "レーシングブルズ",
    en: "Racing Bulls",
    color: "#6692ff",
    ink: "#0c0c0e",
    result2026: { pos: 5, points: 116 },
    drivers: ["LAW", "LIN"],
    staff: [
      { role: "チーム代表", roleEn: "Team Principal", name: "アラン・パーメイン", nameEn: "Alan Permane" },
      { role: "CEO", roleEn: "CEO", name: "ピーター・バイエル", nameEn: "Peter Bayer" },
    ],
  },
  {
    id: "alpine",
    ja: "アルピーヌ",
    en: "Alpine",
    color: "#1f6fb5",
    ink: "#ffffff",
    result2026: { pos: 6, points: 89 },
    car: "A527",
    drivers: ["GAS", "COL"],
    staff: [
      { role: "エグゼクティブアドバイザー", roleEn: "Executive Adviser", name: "フラビオ・ブリアトーレ", nameEn: "Flavio Briatore" },
      { role: "マネージングディレクター", roleEn: "Managing Director", name: "スティーブ・ニールセン", nameEn: "Steve Nielsen" },
    ],
  },
  {
    id: "haas",
    ja: "ハース",
    en: "Haas",
    color: "#b6babd",
    ink: "#0c0c0e",
    result2026: { pos: 7, points: 32 },
    drivers: ["BEA", "CAM"],
    staff: [
      { role: "チーム代表", roleEn: "Team Principal", name: "小松礼雄", nameEn: "Ayao Komatsu" },
    ],
  },
  {
    id: "audi",
    ja: "アウディ",
    en: "Audi",
    color: "#4a4a50",
    ink: "#ffffff",
    result2026: { pos: 8, points: 29 },
    drivers: ["HUL", "BOR"],
    staff: [
      { role: "チーム代表・CEO", roleEn: "Team Principal & CEO", name: "マッティア・ビノット", nameEn: "Mattia Binotto" },
      { role: "レーシングディレクター", roleEn: "Racing Director", name: "アラン・マクニッシュ", nameEn: "Allan McNish" },
      { role: "技術責任者", roleEn: "Technical Director", name: "ジェームス・キー", nameEn: "James Key" },
    ],
  },
  {
    id: "williams",
    ja: "ウィリアムズ",
    en: "Williams",
    color: "#1868db",
    ink: "#ffffff",
    result2026: { pos: 9, points: 16 },
    car: "FW50",
    drivers: ["SAI", "ALB"],
    staff: [
      { role: "チーム代表", roleEn: "Team Principal", name: "ジェームス・ボウルズ", nameEn: "James Vowles" },
      { role: "技術責任者", roleEn: "Technical Director", name: "パット・フライ", nameEn: "Pat Fry" },
    ],
  },
  {
    id: "astonmartin",
    ja: "アストンマーティン",
    en: "Aston Martin",
    color: "#1b7a5e",
    ink: "#ffffff",
    result2026: { pos: 10, points: 7 },
    car: "AMR27",
    drivers: ["ALO", "STR"],
    staff: [
      { role: "チーム代表（2027年1月1日から）", roleEn: "Team Principal (from 1 January 2027)", name: "ジョナサン・ウィートリー", nameEn: "Jonathan Wheatley" },
      { role: "マネージング・テクニカル・パートナー", roleEn: "Managing Technical Partner", name: "エイドリアン・ニューウェイ", nameEn: "Adrian Newey" },
      { role: "会長", roleEn: "Executive Chairman", name: "ローレンス・ストロール", nameEn: "Lawrence Stroll" },
    ],
  },
  {
    id: "cadillac",
    ja: "キャデラック",
    en: "Cadillac",
    color: "#26262a",
    ink: "#ffffff",
    result2026: { pos: 11, points: 0 },
    drivers: ["PER", "BOT"],
    staff: [
      { role: "チーム代表", roleEn: "Team Principal", name: "マルチン・ブコウスキー", nameEn: "Marcin Budkowski" },
      { role: "CEO", roleEn: "CEO", name: "ダン・トゥーリス", nameEn: "Dan Towriss" },
      { role: "技術責任者", roleEn: "Technical Director", name: "ニック・チェスター", nameEn: "Nick Chester" },
    ],
  },
];

export const teamById = (id: string) => TEAMS.find((t) => t.id === id);
/** データベースのチーム名（英語）から引く */
export function teamByEn(en?: string): Team | undefined {
  const s = en?.trim().toLowerCase();
  // 「Red Bull Racing」「Haas F1 Team」「Mercedes AMG」も同じチーム
  return s ? TEAMS.find((t) => s === t.en.toLowerCase() || s.startsWith(`${t.en.toLowerCase()} `)) : undefined;
}
export const teamLogo = (id: string) => `/images/teams/${id}.webp`;
