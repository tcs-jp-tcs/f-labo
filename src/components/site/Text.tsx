"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLang } from "@/components/LangProvider";
import { useTz } from "@/components/TzProvider";
import { daysUntil, daysUntilDate, formatAt, type ClockStyle } from "@/lib/clock";
import { driverName } from "@/lib/drivers";
import { isOwnLang, translate } from "@/lib/i18n";
import { PLACE_PT_ES } from "@/lib/season2027";
import { teamByEn, teamById } from "@/lib/teams";

/** Google 翻訳に触らせない文字。訳は自分たちで持っているか、訳すと壊れるもの */
export function Keep({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span translate="no" className={`notranslate ${className}`}>
      {children}
    </span>
  );
}

/** サイト自身の言葉。日本語で書くと、辞書（lib/i18n.ts）で見る人の言語になる */
export function T({ children }: { children: string }) {
  const { lang, textLang } = useLang();
  const text = translate(textLang, children);
  // Google 翻訳に任せる言語では、文字が変わったら要素ごと作り直す（訳文の上書きが効かないため）
  if (!isOwnLang(lang) && textLang === "ja") return <span key={text}>{text}</span>;
  return <Keep>{text}</Keep>;
}

/** 日本語と英語の2つだけ持っている名前（日本語以外では英語を出す） */
export function Name({ ja, en }: { ja: string; en: string }) {
  const { lang } = useLang();
  return <Keep>{lang === "ja" ? ja : en}</Keep>;
}

/** 国や開催地の名前。gp を付けると「〇〇GP」 */
export function Place({ ja, en, gp = false }: { ja: string; en: string; gp?: boolean }) {
  const { lang } = useLang();
  const local = lang === "pt" ? PLACE_PT_ES[en]?.[0] : lang === "es" ? PLACE_PT_ES[en]?.[1] : undefined;
  if (lang === "ja") return <Keep>{gp ? `${ja}GP` : ja}</Keep>;
  const name = local ?? en;
  return <Keep>{gp ? (local ? `GP: ${name}` : `${name} GP`) : name}</Keep>;
}

/** データベースのドライバー名（「M.VERSTAPPEN」「K.アントネッリ」） */
export function DriverName({ raw }: { raw: string }) {
  const { lang } = useLang();
  return <Keep>{driverName(raw, lang)}</Keep>;
}

/** データベースのチーム名（英語） */
export function TeamName({ en, id }: { en?: string; id?: string }) {
  const { lang } = useLang();
  const team = id ? teamById(id) : teamByEn(en);
  return <Keep>{team ? (lang === "ja" ? team.ja : team.en) : en}</Keep>;
}

/** その瞬間を、見る人の時間帯で */
export function When({ ts, style = "full" }: { ts: number; style?: ClockStyle }) {
  const { zone } = useTz();
  const { lang } = useLang();
  return <Keep className="tzv">{formatAt(ts, zone, lang, style)}</Keep>;
}

/** 日付だけ決まっている予定（現地の日付のまま出す） */
export function LocalDay({ day, style = "day" }: { day: number; style?: ClockStyle }) {
  const { lang } = useLang();
  return <Keep>{formatAt(day, "UTC", lang, style)}</Keep>;
}

/** 1戦の走り出し（金曜のフリー走行1）までの日数。決勝の日付と並ぶので、何までの日数かを上に書く */
export function DaysToStart({ round, size, className }: { round: { round: number; fp1: number }; size: string; className?: string }) {
  const { zone, now } = useTz();
  return (
    <span className="flex shrink-0 flex-col items-end gap-1">
      {daysUntil(round.fp1, now, zone) > 0 && (
        <span className="tzv text-sm font-bold text-fog">
          <T>{round.round === 1 ? "開幕まで" : "フリー走行1まで"}</T>
        </span>
      )}
      <DaysLeft ts={round.fp1} size={size} className={className} />
    </span>
  );
}

/** 「あと74日」。day は現地の日付、ts は瞬間 */
export function DaysLeft({ ts, day, size, className = "" }: { ts?: number; day?: number; size: string; className?: string }) {
  const { zone, now } = useTz();
  const { lang } = useLang();
  const n = Math.max(0, ts !== undefined ? daysUntil(ts, now, zone) : daysUntilDate(day ?? 0, now, zone));
  if (n === 0) return <span className={`tzv font-black ${className}`}><T>今日</T></span>;
  const [before, after] =
    lang === "ja" ? ["あと", "日"] : lang === "pt" ? ["em", "dias"] : lang === "es" ? ["en", "días"] : ["in", n === 1 ? "day" : "days"];
  return (
    <Keep className={`tzv inline-flex items-baseline gap-1 whitespace-nowrap ${className}`}>
      {before}
      <span className={`num leading-[.95] font-extrabold ${size}`}>{n}</span>
      {after}
    </Keep>
  );
}

/** 時計ボタンや見出しの横に出す「日本時間」「Argentina time」 */
export function zoneLabel(region: string, lang: string): string {
  if (lang === "ja") return `${region}時間`;
  if (lang === "pt" || lang === "es") return `Hora: ${region}`;
  return `${region} time`;
}

/** 英語の入口（/en）の中では、同じ中身の /en のページへ向ける */
export function siteHref(href: string, site: "ja" | "en"): string {
  if (site !== "en") return href;
  if (href === "/") return "/en";
  if (href === "/schedule") return "/en/calendar";
  if (href === "/circuits" || href.startsWith("/circuits/")) return `/en${href}`;
  return href;
}

export function SiteLink({ href, ...rest }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const { site } = useLang();
  const to = siteHref(href, site);
  // /en と日本語サイトは <html> から別なので、またぐときは普通の移動にする
  if (site === "en" && !to.startsWith("/en")) return <a href={to} {...rest} />;
  return <Link href={to} {...rest} />;
}
