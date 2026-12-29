"use client";

import { useLang } from "@/components/LangProvider";
import { sns } from "@/lib/data";
import { SHOW_QUIZ, SITE_NAME_EN, SITE_NAME_JA } from "@/lib/siteConfig";
import { InstagramLogo, XLogo, YouTubeLogo } from "./SnsIcons";
import { Keep, SiteLink, T } from "./site/Text";

// 日本語だけのページ。英語の入口には出さない
const JA_ONLY_LINKS: [href: string, label: string][] = [
  ["/review", "レースレビュー"],
  ...(SHOW_QUIZ ? [["/quiz", "Fラボ検定"] as [string, string]] : []),
];
const LINKS: [href: string, label: string][] = [
  ["/about", "運営者情報"],
  ["/contact", "お問い合わせ"],
  ["/privacy", "プライバシーポリシー"],
  ["/credits", "写真・図の出典"],
];

// 表示順は X → Instagram → YouTube。TikTok は掲載しない。
const SNS = [
  { ...sns.x, name: "X", Logo: XLogo },
  { ...sns.instagram, name: "Instagram", Logo: InstagramLogo },
  { ...sns.youtube, name: "YouTube", Logo: YouTubeLogo },
];

export default function Footer() {
  const { site, lang } = useLang();
  const links = site === "en" ? LINKS : [...JA_ONLY_LINKS, ...LINKS];
  return (
    <footer className="mt-3 border-t border-[#3a3a3f] bg-weave pb-[calc(72px+env(safe-area-inset-bottom))] text-white lg:mt-0 lg:pb-0">
      <div className="mx-auto max-w-[1240px] px-4 py-5 lg:px-6">
        <div className="lg:flex lg:justify-between lg:gap-6">
          <ul className="grid grid-cols-2 lg:flex lg:flex-wrap lg:gap-x-6">
            {links.map(([href, label]) => (
              <li key={href}>
                <SiteLink href={href} className="flex min-h-11 items-center text-sm font-bold hover:underline">
                  <T>{label}</T>
                </SiteLink>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-5">
            {SNS.map(({ url, handle, name, Logo }) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="flex min-h-11 items-center gap-2 text-sm font-bold hover:underline">
                  <Logo className="h-4 w-4" />
                  <Keep>{handle}</Keep>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-3 text-[13px] leading-relaxed text-fog">
          <T>当サイトは、F1・FIA・各チームの公式サイトではありません。</T>
          <br />
          <Keep>
            © 2026–2027 {lang === "ja" ? `${SITE_NAME_JA}（Fラボ）` : SITE_NAME_EN} / Produced by{" "}
            <a href="https://tcs-jp.vercel.app" target="_blank" rel="noopener" className="font-bold text-white underline underline-offset-4">
              TCS
            </a>
          </Keep>
        </p>
      </div>
    </footer>
  );
}
