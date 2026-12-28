"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { LANG_KEY } from "@/lib/langBoot";
import { isOwnLang, translate } from "@/lib/i18n";

// RTL言語集合
const RTL_LANGS = new Set(["ar", "he", "fa", "ur", "ps", "sd", "ug", "yi", "dv"]);

const DEFAULT_LANG = "ja";
const NOTE_KEY = "flabo_lang_note";

/** ja = 日本語サイト（言語を切り替えられる） / en = 英語の入口（/en、いつも英語） */
export type Site = "ja" | "en";

type LangContextValue = {
  site: Site;
  /** いま表示している言語 */
  lang: string;
  /** サイト自身の言葉（辞書）に使う言語。Google 翻訳に任せる言語では ja（部品が動かなければ en） */
  textLang: string;
  setLang: (code: string) => void;
  /** 端末の言語に合わせて自動で開いたことを知らせる帯を出すか */
  autoNote: boolean;
  closeNote: () => void;
};

const LangContext = createContext<LangContextValue>({
  site: "ja",
  lang: DEFAULT_LANG,
  textLang: DEFAULT_LANG,
  setLang: () => {},
  autoNote: false,
  closeNote: () => {},
});

export function useLang() {
  return useContext(LangContext);
}

/** 辞書で訳した文字列が要るとき（aria-label など）に使う。画面の文字は <T> を使う */
export function useT() {
  const { textLang } = useLang();
  return useCallback((ja: string) => translate(textLang, ja), [textLang]);
}

/**
 * googtrans cookie を /ja/<code> 形式で書き込む（無印ホスト + ホスト + .ホスト の
 * 3 バリアントに書く＝どの形でセットされていても確実に上書き／削除できるように）。
 * Google翻訳の部品はロード時にこの cookie を読んで翻訳先を決める。
 * ja のときは全バリアントを失効させて翻訳をオフ（原文）に戻す。
 */
function writeGoogTransCookie(code: string) {
  const host = window.location.hostname;
  const domains = ["", `domain=${host};`, `domain=.${host};`];
  for (const d of domains) {
    document.cookie =
      code === DEFAULT_LANG
        ? `googtrans=;path=/;${d}expires=Thu, 01 Jan 1970 00:00:00 GMT`
        : `googtrans=/ja/${code};path=/;${d}`;
  }
}

function applyDirAndLang(code: string) {
  document.documentElement.dir = RTL_LANGS.has(code) ? "rtl" : "ltr";
  document.documentElement.lang = code;
}

const save = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* localStorage 不可環境は無視 */
  }
};
const load = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const isTranslated = () => /\btranslated-(ltr|rtl)\b/.test(document.documentElement.className);

type GoogleWindow = Window & {
  googleTranslateElementInit?: () => void;
  google?: { translate?: { TranslateElement?: new (o: object, id: string) => unknown } };
};

let widgetRequested = false;

/** Google翻訳の部品は、日本語以外で見ている人にだけ読み込む */
function loadWidget() {
  if (widgetRequested) return;
  widgetRequested = true;
  const w = window as GoogleWindow;
  w.googleTranslateElementInit = () => {
    const TE = w.google?.translate?.TranslateElement;
    if (TE) new TE({ pageLanguage: DEFAULT_LANG, autoDisplay: false }, "google_translate_element");
  };
  const s = document.createElement("script");
  s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  s.async = true;
  document.body.appendChild(s);
}

/**
 * スタンドアロン（ホーム画面に追加した PWA）起動かどうか。
 * この環境では webview が Google翻訳の element.js 実行をブロックするため翻訳が
 * 一切機能しない（読込方式 after/before どちらでも不可）。よって言語切替は行わず、
 * LangSwitcher で「ブラウザで開くと使える」案内を出す。
 *
 * 判定方針:
 * - iOS Safari のホーム画面PWA だけが navigator.standalone===true を返す（確実な true）。
 * - iOS の Chrome/Firefox/Edge・一部 in-app ブラウザは、通常タブでも
 *   matchMedia("(display-mode: standalone)") を **true と誤報告** することがある。
 *   これに引っかかると通常タブの iOS Chrome で言語切替が no-op になる（実際の不具合）。
 *   よって iOS では display-mode を一切信用せず、navigator.standalone===true 以外は
 *   standalone ではないと判定する。iOS の UA は WebKit 必須ゆえ必ず iPhone/iPad/iPod を
 *   含むため、navigator.standalone プロパティの有無に依存しない確実な iOS 判定になる。
 * - 非iOS（Android/desktop）では display-mode: standalone が信頼できる。
 */
export function isStandalone(): boolean {
  if (typeof window === "undefined") return false;
  const nav = window.navigator as Navigator & {
    standalone?: boolean;
    maxTouchPoints?: number;
  };
  // iOS Safari のホーム画面PWA（唯一の確実な true positive）
  if (nav.standalone === true) return true;
  // iOS(WebKit) 判定。iOS では display-mode を信用しないため、ここで true なら
  // 上の navigator.standalone===true 以外は standalone ではない（＝false）とする。
  const ua = nav.userAgent || "";
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (nav.platform === "MacIntel" && (nav.maxTouchPoints ?? 0) > 1); // iPadOS 13+
  if (isIOS) return false;
  // 非iOS（Android/desktop）: display-mode: standalone が信頼できる
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(display-mode: standalone)").matches
  );
}

/** /en のページに対応する日本語サイトのページ */
function jaPathOf(pathname: string): string {
  if (pathname === "/en/calendar") return "/schedule";
  return pathname.replace(/^\/en/, "") || "/";
}

export default function LangProvider({
  site,
  children,
}: {
  site: Site;
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<string>(site === "en" ? "en" : DEFAULT_LANG);
  const [widgetFailed, setWidgetFailed] = useState(false);
  const [autoNote, setAutoNote] = useState(false);
  const pathname = usePathname();
  const ready = useRef(false);

  // <head> の小さなスクリプト（langBoot）が決めた言語を、最初の表示の前に反映する。
  useLayoutEffect(() => {
    if (site === "en" || ready.current) return;
    ready.current = true;
    const root = document.documentElement;
    const decided = root.dataset.flang ?? DEFAULT_LANG;
    if (decided !== DEFAULT_LANG && !(isStandalone() && !isOwnLang(decided))) {
      setLangState(decided);
      applyDirAndLang(decided);
      if (root.dataset.fauto && !load(NOTE_KEY)) setAutoNote(true);
    }
  }, [site]);

  // 切り替えた画面ができたら、隠していた画面を見せる
  useEffect(() => {
    delete document.documentElement.dataset.fwait;
  }, [lang]);

  // 日本語以外: データベースの日本語（記事など）を訳すため Google 翻訳の部品を動かす。
  // モバイルでは cookie による自動適用が走らないことがあるので、隠しセレクトも動かして確実に当てる。
  useEffect(() => {
    if (site === "en" || lang === DEFAULT_LANG) return;
    if (isStandalone()) return; // ホーム画面のアプリでは部品が動かない
    writeGoogTransCookie(lang);
    loadWidget();
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (isTranslated()) {
        window.clearInterval(timer);
        return;
      }
      const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
      if (combo && combo.options.length > 0) {
        combo.value = lang;
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      }
      if (tries > 16) {
        window.clearInterval(timer); // 約8秒。部品が止まっているとみなす
        setWidgetFailed(true);
      }
    }, 500);
    return () => window.clearInterval(timer);
  }, [lang, site]);

  const closeNote = useCallback(() => {
    save(NOTE_KEY, "1");
    setAutoNote(false);
  }, []);

  const setLang = useCallback(
    (code: string) => {
      if (site === "en") {
        if (code === "en") return;
        save(LANG_KEY, code);
        writeGoogTransCookie(code);
        window.location.assign(jaPathOf(pathname));
        return;
      }
      if (code === lang) return;
      if (isStandalone() && !isOwnLang(code)) return; // UI 側で案内する
      save(LANG_KEY, code);
      save(NOTE_KEY, "1");
      setAutoNote(false);
      writeGoogTransCookie(code);
      if (widgetRequested) {
        // 部品が書き換えた画面は、読み直して確実に元へ戻す
        window.location.reload();
        return;
      }
      setLangState(code);
      applyDirAndLang(code);
    },
    [lang, pathname, site],
  );

  const textLang = isOwnLang(lang) ? lang : widgetFailed ? "en" : DEFAULT_LANG;
  const value = useMemo(
    () => ({ site, lang, textLang, setLang, autoNote, closeNote }),
    [site, lang, textLang, setLang, autoNote, closeNote],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}
