/**
 * 2027年の11チーム。ドライバーは2027年の顔ぶれ、担当者は2026年12月時点。
 * 色は文字との見やすさを確かめた値なので、変えるときは ink（文字色）も一緒に見直す。
 */
/** role は日本語のページでも英語のまま出す（2026-12-28 の決定） */
export type Staff = { role: string; name: string; nameEn: string };
export type Team = {
  id: string;
  ja: string;
  /** 結果・順位表のデータと同じ綴り */
  en: string;
  /** 2027年の正式名とパワーユニット。FIA「2027 F1 Entry List」（2026年12月18日）の表記 */
  fullName: string;
  powerUnit: string;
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
    fullName: "Mercedes-AMG PETRONAS Formula One Team",
    powerUnit: "Mercedes",
    color: "#00a19c",
    ink: "#0c0c0e",
    result2026: { pos: 1, points: 736 },
    drivers: ["ANT", "RUS"],
    staff: [
      { role: "Team Principal & CEO", name: "トト・ウォルフ", nameEn: "Toto Wolff" },
      { role: "Deputy Team Principal", name: "ブラッドリー・ロード", nameEn: "Bradley Lord" },
      { role: "Technical Director", name: "ジェームス・アリソン", nameEn: "James Allison" },
    ],
  },
  {
    id: "ferrari",
    ja: "フェラーリ",
    en: "Ferrari",
    fullName: "Scuderia Ferrari HP",
    powerUnit: "Ferrari",
    color: "#dc0000",
    ink: "#ffffff",
    result2026: { pos: 2, points: 545 },
    car: "SF-27",
    drivers: ["HAM", "LEC"],
    staff: [
      { role: "Team Principal (interim)", name: "ベネデット・ヴィーニャ", nameEn: "Benedetto Vigna" },
      { role: "Deputy Team Principal", name: "ジェローム・ダンブロジオ", nameEn: "Jérôme d'Ambrosio" },
      { role: "Technical Director, Chassis", name: "ロイック・セラ", nameEn: "Loïc Serra" },
      { role: "Technical Director, Power Unit", name: "エンリコ・グアルティエリ", nameEn: "Enrico Gualtieri" },
      { role: "Sporting Director", name: "ディエゴ・イオベルノ", nameEn: "Diego Ioverno" },
    ],
  },
  {
    id: "redbull",
    ja: "レッドブル",
    en: "Red Bull",
    fullName: "Oracle Red Bull Racing",
    powerUnit: "Red Bull Ford",
    color: "#14284b",
    ink: "#ffffff",
    result2026: { pos: 3, points: 485 },
    drivers: ["VER", "HAD"],
    staff: [
      { role: "Team Principal & CEO", name: "ローラン・メキース", nameEn: "Laurent Mekies" },
      { role: "Technical Director", name: "ピエール・ワシェ", nameEn: "Pierre Waché" },
    ],
  },
  {
    id: "mclaren",
    ja: "マクラーレン",
    en: "McLaren",
    fullName: "McLaren Mastercard F1 Team",
    powerUnit: "Mercedes",
    color: "#ff8000",
    ink: "#0c0c0e",
    result2026: { pos: 4, points: 484 },
    car: "MCL41",
    drivers: ["NOR", "PIA"],
    staff: [
      { role: "Team Principal", name: "アンドレア・ステラ", nameEn: "Andrea Stella" },
      { role: "CEO", name: "ザク・ブラウン", nameEn: "Zak Brown" },
      { role: "Technical Director", name: "ロブ・マーシャル", nameEn: "Rob Marshall" },
    ],
  },
  {
    id: "racingbulls",
    ja: "レーシングブルズ",
    en: "Racing Bulls",
    fullName: "Visa Cash App Racing Bulls Formula One Team",
    powerUnit: "Red Bull Ford",
    color: "#6692ff",
    ink: "#0c0c0e",
    result2026: { pos: 5, points: 116 },
    drivers: ["LAW", "LIN"],
    staff: [
      { role: "Team Principal", name: "アラン・パーメイン", nameEn: "Alan Permane" },
      { role: "CEO", name: "ピーター・バイエル", nameEn: "Peter Bayer" },
    ],
  },
  {
    id: "alpine",
    ja: "アルピーヌ",
    en: "Alpine",
    fullName: "Gucci Racing Alpine Formula One Team",
    powerUnit: "Mercedes",
    color: "#1f6fb5",
    ink: "#ffffff",
    result2026: { pos: 6, points: 89 },
    car: "A527",
    drivers: ["GAS", "COL"],
    staff: [
      { role: "Executive Adviser", name: "フラビオ・ブリアトーレ", nameEn: "Flavio Briatore" },
      { role: "Managing Director", name: "スティーブ・ニールセン", nameEn: "Steve Nielsen" },
    ],
  },
  {
    id: "haas",
    ja: "ハース",
    en: "Haas",
    fullName: "TGR Haas F1 Team",
    powerUnit: "Ferrari",
    color: "#b6babd",
    ink: "#0c0c0e",
    result2026: { pos: 7, points: 32 },
    drivers: ["BEA", "CAM"],
    staff: [
      { role: "Team Principal", name: "小松礼雄", nameEn: "Ayao Komatsu" },
    ],
  },
  {
    id: "audi",
    ja: "アウディ",
    en: "Audi",
    fullName: "Audi Revolut F1 Team",
    powerUnit: "Audi",
    color: "#4a4a50",
    ink: "#ffffff",
    result2026: { pos: 8, points: 29 },
    drivers: ["HUL", "BOR"],
    staff: [
      { role: "Team Principal & CEO", name: "マッティア・ビノット", nameEn: "Mattia Binotto" },
      { role: "Racing Director", name: "アラン・マクニッシュ", nameEn: "Allan McNish" },
      { role: "Technical Director", name: "ジェームス・キー", nameEn: "James Key" },
    ],
  },
  {
    id: "williams",
    ja: "ウィリアムズ",
    en: "Williams",
    fullName: "Atlassian Williams F1 Team",
    powerUnit: "Mercedes",
    color: "#1868db",
    ink: "#ffffff",
    result2026: { pos: 9, points: 16 },
    car: "FW50",
    drivers: ["SAI", "ALB"],
    staff: [
      { role: "Team Principal", name: "ジェームス・ボウルズ", nameEn: "James Vowles" },
      { role: "Technical Director", name: "パット・フライ", nameEn: "Pat Fry" },
    ],
  },
  {
    id: "astonmartin",
    ja: "アストンマーティン",
    en: "Aston Martin",
    fullName: "Aston Martin Aramco Formula One Team",
    powerUnit: "Honda",
    color: "#1b7a5e",
    ink: "#ffffff",
    result2026: { pos: 10, points: 7 },
    car: "AMR27",
    drivers: ["ALO", "STR"],
    staff: [
      { role: "Team Principal (from 1 January 2027)", name: "ジョナサン・ウィートリー", nameEn: "Jonathan Wheatley" },
      { role: "Managing Technical Partner", name: "エイドリアン・ニューウェイ", nameEn: "Adrian Newey" },
      { role: "Executive Chairman", name: "ローレンス・ストロール", nameEn: "Lawrence Stroll" },
    ],
  },
  {
    id: "cadillac",
    ja: "キャデラック",
    en: "Cadillac",
    fullName: "Cadillac Formula 1 Team",
    powerUnit: "Ferrari",
    color: "#26262a",
    ink: "#ffffff",
    result2026: { pos: 11, points: 0 },
    drivers: ["PER", "BOT"],
    staff: [
      { role: "Team Principal", name: "マルチン・ブコウスキー", nameEn: "Marcin Budkowski" },
      { role: "CEO", name: "ダン・トゥーリス", nameEn: "Dan Towriss" },
      { role: "Technical Director", name: "ニック・チェスター", nameEn: "Nick Chester" },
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

/**
 * チーム代表の1行。暫定（interim）の人は名前を出さず TBA にする（2026-12-28 の決定）。
 * アルピーヌには Team Principal の役職がなく、Managing Director をその役職名のまま出す（F1公式のチーム紹介では Briatore と並んで Team Chief の欄にいる）。
 */
export function principalOf(team: Team): { role: string; person: Staff | null } {
  const find = (role: string) => team.staff.find((s) => s.role.startsWith(role));
  const head = find("Team Principal") ?? find("Managing Director") ?? team.staff[0];
  const role = head.role.startsWith("Team Principal") ? "Team Principal" : head.role;
  return { role, person: head.role.includes("interim") ? null : head };
}
