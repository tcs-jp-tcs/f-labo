import type { Metadata } from "next";
import { MoreLink, PageTitle } from "@/components/site/Blocks";
import { WRAP } from "@/components/site/layoutClass";
import { LeadNews, NewsRow, OtherNews } from "@/components/site/News";
import { Keep } from "@/components/site/Text";
import { getActiveNews } from "@/lib/news";

// ニュースはSupabaseの最新状態を常に反映（静的化させない）
export const revalidate = 0;

export const metadata: Metadata = {
  title: "F1ニュース",
  description: "F1の最新ニュース。レース結果の速報、チームとドライバーの発言、2027年の動きを、毎日更新しています。",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const all = await getActiveNews();
  const [lead, ...rest] = all.filter((n) => n.category === "F1");
  return (
    <>
      <PageTitle title="ニュース" right={<Keep>F1</Keep>} />
      <div className={`${WRAP} lg:pt-3 lg:pb-8`}>
        {lead && (
          <div className="lg:grid lg:grid-cols-[1.7fr_1fr] lg:gap-3">
            <LeadNews item={lead} />
            <div className="flex flex-col">
              {rest.slice(0, 4).map((n) => (
                <NewsRow key={n.id} item={n} />
              ))}
            </div>
          </div>
        )}
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-3 lg:pt-3">
          {rest.slice(4).map((n) => (
            <NewsRow key={n.id} item={n} />
          ))}
        </div>
        <OtherNews items={all.filter((n) => n.category !== "F1")} />
        <MoreLink href="/news/archive" label="過去のニュースを見る" />
      </div>
    </>
  );
}
