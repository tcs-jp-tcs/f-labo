"use client";

import { useLang } from "@/components/LangProvider";
import { driverByCode, driverPhoto } from "@/lib/drivers";
import { roundLabel } from "@/lib/i18n";
import { SHOW_DRIVER_PHOTOS, SHOW_TEAM_LOGOS } from "@/lib/siteConfig";
import { teamById, teamLogo } from "@/lib/teams";
import { usePathname } from "next/navigation";
import { useTz } from "@/components/TzProvider";
import { tzRegionIn } from "@/lib/timezone";
import { Arrow, BackArrow } from "./Icons";
import { WRAP } from "./layoutClass";
import { Keep, Name, SiteLink, T, siteHref, zoneLabel } from "./Text";

/* eslint-disable @next/next/no-img-element -- 写真とロゴは大きさを合わせて書き出してある小さな画像なので、そのまま配る */

/** ページの題名の帯 */
export function PageTitle({
  title,
  right,
  back,
  className = "bg-flabo-red text-white",
  style,
}: {
  title: React.ReactNode;
  right?: React.ReactNode;
  back?: { href: string; label: string };
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      <div className={`${WRAP} flex min-h-16 items-center gap-1 pe-4 lg:min-h-[84px] ${back ? "ps-1" : "ps-4"}`}>
        {back && (
          <SiteLink href={back.href} className="flex h-11 shrink-0 items-center gap-1 ps-2 pe-2 text-sm font-bold">
            <BackArrow />
            <span className="sr-only">
              <T>もどる</T>
            </span>
          </SiteLink>
        )}
        <h1 className="min-w-[40%] flex-1 py-2 text-[22px] leading-tight font-black lg:text-[38px]">
          {typeof title === "string" ? <T>{title}</T> : title}
        </h1>
        {right && <span className="max-w-[60%] py-2 text-end text-sm leading-snug font-bold lg:text-lg">{right}</span>}
      </div>
    </div>
  );
}

/** 白い地の見出し */
export function Heading({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-2 bg-white px-4 pt-4 pb-2 text-ink">
      <h2 className="text-xl font-black">
        <T>{title}</T>
      </h2>
      {right && <span className="text-[13px] text-mute">{right}</span>}
    </div>
  );
}

export function MoreLink({ href, label }: { href: string; label: string }) {
  return (
    <SiteLink href={href} className="flex min-h-[54px] items-center justify-between gap-2 bg-white ps-4 pe-3 text-base font-black text-ink hover:bg-[#ededf0]">
      <T>{label}</T>
      <Arrow />
    </SiteLink>
  );
}

/** 黒い地の入口 */
export function Entry({ href, title, sub }: { href: string; title: string; sub?: string }) {
  return (
    <SiteLink href={href} className="flex min-h-[76px] items-center justify-between gap-2.5 border-t border-[#3a3a3f] bg-weave py-2 ps-4 pe-3 hover:bg-panel">
      <span className="flex flex-col gap-0.5">
        <span className="text-lg font-black">
          <T>{title}</T>
        </span>
        {sub && (
          <span className="text-[13px] text-fog">
            <T>{sub}</T>
          </span>
        )}
      </span>
      <Arrow />
    </SiteLink>
  );
}

export function Note({ children }: { children: string }) {
  return (
    <p className="bg-white px-4 pt-3 pb-4 text-[13px] leading-relaxed text-mute">
      <T>{children}</T>
    </p>
  );
}

/** いま選んでいる時間帯の名前 */
export function ZoneName() {
  const { zone } = useTz();
  const { lang } = useLang();
  return <Keep className="tzv">{zone === "UTC" ? "UTC" : zoneLabel(tzRegionIn(zone, lang), lang)}</Keep>;
}

export function RoundNo({ n }: { n: number }) {
  const { lang } = useLang();
  return <Keep>{roundLabel(lang, n)}</Keep>;
}

/** レースの画面（カレンダー・結果・レビュー・図鑑）を行き来するボタン */
export function RaceTabs() {
  const pathname = usePathname();
  const { site } = useLang();
  const tabs = [
    { href: "/schedule", label: "カレンダー" },
    ...(site === "ja"
      ? [
          { href: "/results", label: "結果" },
          { href: "/review", label: "レビュー" },
        ]
      : []),
    { href: "/circuits", label: "サーキット図鑑" },
  ];
  return (
    <nav className="bg-weave">
      <div className={`${WRAP} flex gap-0.5 pt-0.5`}>
        {tabs.map((t) => {
          const on = pathname === siteHref(t.href, site);
          return (
            <SiteLink
              key={t.href}
              href={t.href}
              aria-current={on ? "page" : undefined}
              className={`flex min-h-12 flex-auto items-center justify-center px-1.5 py-1 text-center text-[15px] leading-tight font-black lg:flex-none lg:px-8 ${on ? "bg-white text-ink" : "bg-panel text-white hover:bg-[#3a3a40]"}`}
            >
              <T>{t.label}</T>
            </SiteLink>
          );
        })}
      </div>
    </nav>
  );
}

/** ドライバーの写真。写真を出さない設定のときは車番 */
export function DriverImage({ code, className = "", eager = false }: { code: string; className?: string; eager?: boolean }) {
  const d = driverByCode(code);
  const { lang } = useLang();
  if (!d) return null;
  if (!SHOW_DRIVER_PHOTOS)
    return <span className={`num flex items-center justify-center bg-panel text-4xl font-extrabold text-white ${className}`}>{d.number}</span>;
  return (
    <img
      src={driverPhoto(code)}
      alt={lang === "ja" ? d.jaFull : d.en}
      width={480}
      height={600}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      className={`object-cover object-[50%_4%] ${className}`}
    />
  );
}

/** 撮影者とライセンス。写真のそばに必ず置く */
export function PhotoCredit({ codes, className = "" }: { codes: string[]; className?: string }) {
  const photos = codes.map(driverByCode).filter((d) => d !== undefined);
  if (!SHOW_DRIVER_PHOTOS || photos.length === 0) return null;
  // 同じ人が撮った写真は1つにまとめる
  const seen = new Set<string>();
  const list = photos.filter((d) => {
    const key = `${d.photo.by}|${d.photo.licence}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return (
    <span className={`relative z-10 text-[11px] leading-snug ${className}`}>
      <T>撮影</T>
      <Keep>
        {" "}
        {list.map((d, i) => (
          <span key={d.code}>
            {i > 0 && ", "}
            <a href={d.photo.page} target="_blank" rel="noopener noreferrer" className="hover:underline">
              {d.photo.by} / {d.photo.licence}
            </a>
          </span>
        ))}
      </Keep>
    </span>
  );
}

/** チームのロゴ。出さない設定のときは名前 */
export function TeamMark({ id, className = "" }: { id: string; className?: string }) {
  const team = teamById(id);
  const { lang } = useLang();
  if (!team) return null;
  if (!SHOW_TEAM_LOGOS)
    return (
      <span className={`flex items-center justify-center text-center text-sm leading-tight font-black ${className}`}>
        <Name ja={team.ja} en={team.en} />
      </span>
    );
  return <img src={teamLogo(id)} alt={lang === "ja" ? team.ja : team.en} loading="lazy" className={`object-contain ${className}`} />;
}
