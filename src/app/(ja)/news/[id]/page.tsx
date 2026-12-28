import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { DriverImage, MoreLink, PageTitle, PhotoCredit } from "@/components/site/Blocks";
import { WRAP } from "@/components/site/layoutClass";
import { NewsRow } from "@/components/site/News";
import { When } from "@/components/site/Text";
import { getActiveNews, getNewsById } from "@/lib/news";
import { newsDrivers, splitTitle } from "@/lib/newsPhoto";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const item = await getNewsById(Number(id));
  if (!item?.translationBody) return { title: "ニュース" };
  const title = item.title.replace(/　+/g, " ");
  const description = item.summary.slice(0, 120);
  return {
    title,
    description,
    alternates: { canonical: `/news/${item.id}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `/news/${item.id}`,
      publishedTime: item.publishedAt ? new Date(item.publishedAt).toISOString() : undefined,
      siteName: "フォーミュラ研究所",
      locale: "ja_JP",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { id } = await params;
  const item = await getNewsById(Number(id));

  // 翻訳/解説本文が無い記事は全文ページを持たない → 404
  if (!item || !item.translationBody) notFound();

  const others = (await getActiveNews("F1")).filter((n) => n.id !== item.id).slice(0, 5);
  const codes = newsDrivers(item, 2, true);
  const { head, sub } = splitTitle(item.title);
  const isCommentary = item.contentType === "commentary";
  const source = (
    <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-black text-flabo-red underline underline-offset-4">
      {isCommentary ? "元の記事を読む" : "原文を読む"}
    </a>
  );

  return (
    <>
      <PageTitle title="ニュース" back={{ href: "/news", label: "ニュース" }} right={item.publishedAt && <When ts={item.publishedAt} style="mdtime" />} />
      <div className={`${WRAP} lg:grid lg:grid-cols-[1.9fr_1fr] lg:items-start lg:gap-3 lg:pt-3 lg:pb-8`}>
        <article className="on-light bg-white text-ink">
          {codes.length > 0 && (
            <div className={`grid h-[236px] bg-ink lg:h-[400px] ${codes.length > 1 ? "grid-cols-2" : ""}`}>
              {codes.map((c) => (
                <div key={c} className="relative overflow-hidden">
                  <DriverImage code={c} eager className="absolute inset-0 size-full" />
                </div>
              ))}
            </div>
          )}
          <div className="mx-auto max-w-[760px] px-4 pt-2 pb-8">
            <PhotoCredit codes={codes} className="text-mute" />
            <h1 className="mt-1 text-[26px] leading-[1.35] font-black text-pretty lg:text-[36px]">{head}</h1>
            {sub && <p className="mt-2 text-base leading-relaxed font-bold text-mute">{sub}</p>}
            <p className="mt-3 border-b border-line pb-4 text-[13px] font-bold text-mute">
              {item.date}
              {item.category !== "F1" && `　${item.category}`}
            </p>
            {isCommentary && (
              <p className="mt-5 bg-[#ededf0] p-4 text-sm leading-relaxed">
                この記事は {item.source} の記事をもとに、Fラボが独自に要点をまとめた解説です。{source}
              </p>
            )}
            <div className="mt-6">
              <Markdown content={item.translationBody} />
            </div>
            {!isCommentary && (
              <p className="mt-8 border-t border-line pt-5 text-sm text-mute">
                出典：{item.source}　{source}
              </p>
            )}
          </div>
        </article>
        <aside className="mt-3 lg:mt-0">
          {others.map((n) => (
            <NewsRow key={n.id} item={n} />
          ))}
          <MoreLink href="/news" label="ニュースをもっと見る" />
        </aside>
      </div>
    </>
  );
}
