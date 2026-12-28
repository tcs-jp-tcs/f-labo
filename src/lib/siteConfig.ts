/**
 * サイトの見せ方をまとめて切り替える設定。
 * 名前・下の5つのボタン・ロゴ・顔写真は「仮」なので、変えるときはこのファイルだけを直す。
 */

/** 英語の名前（ロゴ横・英語の入口の <title> に使う） */
export const SITE_NAME_JA = "フォーミュラ研究所";
export const SITE_NAME_EN = "F-LABO";
export const SITE_URL = "https://f-labo.vercel.app";

/** 「ピットガレージ」の呼び名。表示する言葉はすべてここから取る */
export const GARAGE_NAME = {
  ja: "ピットガレージ",
  en: "Pit Garage",
  pt: "Garagem",
  es: "Garaje",
} as const;

/** false にするとチームロゴの代わりにチーム名の文字を出す */
export const SHOW_TEAM_LOGOS = true;
/** false にするとドライバーの顔写真の代わりに車番を出す（ニュースの写真も消える） */
export const SHOW_DRIVER_PHOTOS = true;

/** 初めて来た人の画面を、その人の端末の言語で開く（false で必ず日本語から始まる） */
export const AUTO_LANGUAGE = true;

/**
 * Amazon のバナー（DB: affiliate_banners）を出すか。
 * true に戻すときは、プライバシーポリシーに Amazonアソシエイトの参加者であることの一文も戻す（規約で必要）。
 */
export const SHOW_AFFILIATE_BANNERS: boolean = false;

export type NavIcon = "home" | "news" | "race" | "rank" | "garage" | "circuit";
export type NavItem = {
  href: string;
  label: string;
  icon: NavIcon;
  /** この前方一致のページでもボタンを点灯させる */
  match?: string[];
};

/** 日本語サイトの5つのボタン（スマホは下、パソコンは上） */
export const NAV_MAIN: NavItem[] = [
  { href: "/", label: "ホーム", icon: "home" },
  { href: "/news", label: "ニュース", icon: "news" },
  { href: "/schedule", label: "レース", icon: "race", match: ["/results", "/circuits"] },
  { href: "/standings", label: "順位", icon: "rank" },
  { href: "/garage", label: GARAGE_NAME.ja, icon: "garage" },
];

/** 英語の入口（/en）のボタン */
export const NAV_EN: NavItem[] = [
  { href: "/en", label: "ホーム", icon: "home" },
  { href: "/en/calendar", label: "カレンダー", icon: "race" },
  { href: "/en/circuits", label: "コース", icon: "circuit" },
];
