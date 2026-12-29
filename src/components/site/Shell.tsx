"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLang, useT } from "@/components/LangProvider";
import { NAV_EN, NAV_MAIN, SITE_NAME_EN, SITE_NAME_JA, type NavItem } from "@/lib/siteConfig";
import Controls from "./Controls";
import { Burger, Cross, NavSvg } from "./Icons";
import { Keep, SiteLink, T } from "./Text";

function useNav() {
  const { site } = useLang();
  const pathname = usePathname();
  const items = site === "en" ? NAV_EN : NAV_MAIN;
  const under = (base: string) => pathname === base || pathname.startsWith(`${base}/`);
  const isActive = (i: NavItem) =>
    i.href === "/" || i.href === "/en" ? pathname === i.href : [i.href, ...(i.match ?? [])].some(under);
  return { items, isActive };
}

/** 上の帯。スマホは名前の段だけスクロールで隠れ、言語と時間のボタンは残る */
export function Header() {
  const { lang } = useLang();
  const { items, isActive } = useNav();
  const t = useT();
  return (
    <header className="sticky -top-14 z-50 bg-weave lg:top-0">
      <div className="relative mx-auto max-w-[1240px] lg:flex lg:items-center lg:justify-between lg:gap-3.5 lg:px-6">
        <div className="flex h-14 items-center justify-between ps-3 pe-1.5 lg:h-[72px] lg:p-0">
          <SiteLink href="/" className="flex items-center gap-2.5">
            <Image src="/flabo-emblem.png" alt="" width={52} height={52} priority className="size-11 object-contain lg:size-[52px]" />
            <Keep className="text-lg font-black whitespace-nowrap lg:text-xl xl:text-[22px]">{lang === "ja" ? SITE_NAME_JA : SITE_NAME_EN}</Keep>
          </SiteLink>
          <SiteLink href="/menu" aria-label={t("メニュー")} className="flex size-12 items-center justify-center lg:hidden">
            <Burger />
          </SiteLink>
        </div>
        <nav aria-label="Main" className="hidden lg:flex">
          {items.map((i) => (
            <SiteLink
              key={i.href}
              href={i.href}
              aria-current={isActive(i) ? "page" : undefined}
              className={`flex h-[72px] items-center px-3 text-base font-black whitespace-nowrap xl:text-[17px] ${isActive(i) ? "shadow-[inset_0_-5px_0_var(--color-flabo-red)]" : "hover:text-fog"}`}
            >
              <T>{i.label}</T>
            </SiteLink>
          ))}
        </nav>
        <div className="pb-0.5 lg:pb-0">
          <Controls />
        </div>
      </div>
      <AutoLangNote />
    </header>
  );
}

/** 端末の言語で自動的に開いたとき、最初の1回だけ出す知らせ */
function AutoLangNote() {
  const { autoNote, setLang, closeNote, lang } = useLang();
  const t = useT();
  if (!autoNote) return null;
  const native = (() => {
    try {
      return new Intl.DisplayNames([lang], { type: "language" }).of(lang);
    } catch {
      return lang;
    }
  })();
  return (
    <div className="bg-white text-ink">
      <div className="mx-auto flex max-w-[1240px] items-center gap-2 ps-4 pe-1 text-sm lg:px-6">
        <p className="min-w-0 flex-1 py-2 leading-snug font-bold">
          <T>あなたの端末の言語で開きました</T>
          <Keep> ({native})</Keep>
        </p>
        <button type="button" onClick={() => setLang("ja")} translate="no" className="notranslate h-11 shrink-0 px-2 font-black text-flabo-red underline underline-offset-4">
          日本語で見る
        </button>
        <button type="button" aria-label={t("閉じる")} onClick={closeNote} className="flex size-11 shrink-0 items-center justify-center">
          <Cross />
        </button>
      </div>
    </div>
  );
}

/** スマホの下のボタン */
export function BottomNav() {
  const { items, isActive } = useNav();
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 grid border-t border-[#2b2b2f] bg-weave pb-[env(safe-area-inset-bottom)] lg:hidden"
      style={{ gridTemplateColumns: items.length === 5 ? "repeat(4,minmax(0,1fr)) minmax(0,1.5fr)" : `repeat(${items.length},minmax(0,1fr))` }}
    >
      {items.map((i) => (
        <SiteLink
          key={i.href}
          href={i.href}
          aria-current={isActive(i) ? "page" : undefined}
          className={`flex h-[72px] min-w-0 flex-col items-center justify-center gap-[5px] text-[13px] font-bold ${isActive(i) ? "text-white shadow-[inset_0_4px_0_var(--color-flabo-red)]" : "text-[#b9b9bd]"}`}
        >
          <NavSvg icon={i.icon} />
          <span className="max-w-full truncate px-0.5">
            <T>{i.label}</T>
          </span>
        </SiteLink>
      ))}
    </nav>
  );
}
