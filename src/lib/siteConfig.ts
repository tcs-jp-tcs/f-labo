/**
 * サイトの見せ方をまとめて切り替える設定。
 * 名前・下の5つのボタン・ロゴ・顔写真は「仮」なので、変えるときはこのファイルだけを直す。
 */

/** 英語の名前（ロゴ横・英語の入口の <title> に使う） */
export const SITE_NAME_JA = "フォーミュラ研究所";
export const SITE_NAME_EN = "F-LABO";
/** サイトの正式な住所。canonical・hreflang・OG・sitemap・3Dの背景の文字はすべてここから取る */
export const SITE_URL = "https://formula-labo.com";

/**
 * 前の住所。ここに来た人を SITE_URL の同じページへ移す。formula-labo.com で表示を確かめてからオンにする。
 * "off" = 移さない / "temporary" = 移す（307。すぐ戻せる）/ "permanent" = ずっと移す（308。ブラウザが覚えるので戻しにくい）
 */
export const OLD_HOST = "f-labo.vercel.app";
export const REDIRECT_OLD_HOST: "off" | "temporary" | "permanent" = "temporary";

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

/**
 * Fラボ検定（/quiz）を出すか。2026-12-28 に外した。ページと問題のデータは残してある。
 * false の間は入口（メニュー・下の帯・サイトマップ）を出さず、/quiz を直接開いた人はホームへ移す（next.config.ts）。
 */
export const SHOW_QUIZ: boolean = false;

/**
 * シャッターを開けて手作り3Dを置くガレージ（チームID → マシン）。2026-12-28 にフェラーリだけ「仮に」開けた。
 * 本番に出すかは未定。行を消す（または先頭に // を付ける）と、そのチームはシャッターに戻る。
 */
export type GarageCarInfo = {
  name: string;
  dir: string;
  /** 「運転席」ボタンで見る所（x=前, y=上, z=右）。書かなければ SF-26 の位置 */
  cockpit?: [number, number, number];
};
export const GARAGE_CARS: Record<string, GarageCarInfo | undefined> = {
  ferrari: { name: "SF-26", dir: "/cars/sf-26/" },
};

/** 往年の名車を3Dで見る「ミュージアム」（/museum）。false にすると入口もページも出ない。車は lib/museum.ts */
export const SHOW_MUSEUM: boolean = true;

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
  { href: "/schedule", label: "レース", icon: "race", match: ["/results", "/review", "/circuits"] },
  { href: "/standings", label: "順位", icon: "rank" },
  { href: "/garage", label: GARAGE_NAME.ja, icon: "garage" },
];

/** 英語の入口（/en）のボタン */
export const NAV_EN: NavItem[] = [
  { href: "/en", label: "ホーム", icon: "home" },
  { href: "/en/calendar", label: "カレンダー", icon: "race" },
  { href: "/en/circuits", label: "コース", icon: "circuit" },
];

/** 3Dマシンの後ろに敷く「F-LABO」の文字の濃さ（0〜1）。0 で消える */
export const CAR_BACKDROP_OPACITY = 0.1;

/**
 * ガレージの「チームスタッフ」（代表・技術責任者・レースエンジニア）を出すかどうか。2026-12-28 に外した。
 * データは lib/teams.ts の staff と lib/raceEngineers.ts に残してあり、true にすると「チームの歴史」の下に戻る。
 */
export const SHOW_TEAM_STAFF: boolean = false;
