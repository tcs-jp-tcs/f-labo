import Script from "next/script";
import Footer from "@/components/Footer";
import LangProvider, { type Site } from "@/components/LangProvider";
import TestBanner from "@/components/TestBanner";
import TzProvider from "@/components/TzProvider";
import { siteFontClass } from "@/lib/fonts";
import { LANG_BOOT } from "@/lib/langBoot";
import { tzBoot } from "@/lib/tzBoot";
import { BottomNav, Header } from "./Shell";

const GA_ID = "G-WVP9R50FW5";

/** 日本語サイトと英語の入口（/en）で共通の <html>。違いは html の lang と、最初の言語・時間帯だけ */
export default function RootFrame({ site, children }: { site: Site; children: React.ReactNode }) {
  const defaultTz = site === "ja" ? "Asia/Tokyo" : "UTC";
  return (
    <html lang={site} className={`${siteFontClass} h-full antialiased`} suppressHydrationWarning>
      <head>
        {site === "ja" && <script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} />}
        <script dangerouslySetInnerHTML={{ __html: tzBoot(defaultTz) }} />
      </head>
      <body className="flex min-h-full flex-col">
        {/* React安定化パッチ: Google翻訳×React の removeChild/insertBefore クラッシュを
            ハイドレーション前にガード（子でないノード操作を no-op 化） */}
        <Script id="gt-removechild-guard" strategy="beforeInteractive">
          {`
            if (typeof Node === 'function' && Node.prototype) {
              const _r = Node.prototype.removeChild;
              Node.prototype.removeChild = function(c){ if(c && c.parentNode !== this){ return c; } return _r.apply(this, arguments); };
              const _i = Node.prototype.insertBefore;
              Node.prototype.insertBefore = function(n, ref){ if(ref && ref.parentNode !== this){ return n; } return _i.apply(this, arguments); };
            }
          `}
        </Script>
        {/* Google Analytics 4。確認用のページの閲覧が混ざらないよう、本番だけで動かす */}
        {process.env.VERCEL_ENV === "production" && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        )}
        {/* Google翻訳の部品（見えない入れ物）。読み込みは LangProvider が必要なときだけ行う */}
        <div id="google_translate_element" className="hidden" />
        <LangProvider site={site}>
          <TzProvider defaultTz={defaultTz} initialNow={Date.now()}>
            <TestBanner />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <BottomNav />
          </TzProvider>
        </LangProvider>
      </body>
    </html>
  );
}
