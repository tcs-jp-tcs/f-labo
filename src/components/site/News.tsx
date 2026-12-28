import Link from "next/link";
import type { NewsItem } from "@/lib/data";
import { newsDrivers, splitTitle } from "@/lib/newsPhoto";
import { DriverImage, PhotoCredit } from "./Blocks";
import { T, When } from "./Text";

const linkOf = (n: NewsItem) => (n.translationBody && n.id != null ? `/news/${n.id}` : undefined);

/** 写真ごと押せるように、題名のリンクをカード全体に広げる */
function TitleLink({ item, children }: { item: NewsItem; children: React.ReactNode }) {
  const href = linkOf(item);
  return href ? (
    <Link href={href} className="after:absolute after:inset-0">
      {children}
    </Link>
  ) : (
    <>{children}</>
  );
}

/** いちばん上の大きなニュース */
export function LeadNews({ item, bar = "トップニュース" }: { item: NewsItem; bar?: string }) {
  const codes = newsDrivers(item, 2, true);
  const { head, sub } = splitTitle(item.title);
  return (
    <article className="relative flex flex-1 flex-col bg-ink text-white">
      <div className="flex items-baseline justify-between gap-2 bg-flabo-red px-4 py-2 text-[15px] font-black lg:text-[17px]">
        <T>{bar}</T>
        {item.publishedAt && (
          <span className="text-[13px] font-bold">
            <When ts={item.publishedAt} style="mdtime" />
          </span>
        )}
      </div>
      {codes.length > 0 && (
        <div className={`grid h-[236px] lg:h-auto lg:min-h-[420px] lg:flex-1 ${codes.length > 1 ? "grid-cols-2" : ""}`}>
          {codes.map((c) => (
            <div key={c} className="relative overflow-hidden">
              <DriverImage code={c} eager className={`absolute inset-0 size-full ${codes.length > 1 ? "" : "object-[50%_18%]"}`} />
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-col gap-2 px-4 pt-2 pb-5 lg:px-6 lg:pb-6">
        <PhotoCredit codes={codes} className="text-[#a9a9b0]" />
        <h1 className="text-[27px] leading-[1.32] font-black text-pretty lg:text-[38px]">
          <TitleLink item={item}>{head}</TitleLink>
        </h1>
        {sub && <p className="text-[15px] leading-relaxed font-bold text-fog">{sub}</p>}
      </div>
    </article>
  );
}

/** ニュースの1行 */
export function NewsRow({ item }: { item: NewsItem }) {
  const [code] = newsDrivers(item, 1);
  const { head } = splitTitle(item.title);
  return (
    <article className="relative flex min-h-[88px] flex-1 items-center gap-3 border-b border-line bg-white py-3 ps-4 pe-3 text-ink hover:bg-[#f4f4f6]">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {item.publishedAt && (
          <span className="text-[13px] font-bold text-mute">
            <When ts={item.publishedAt} style="mdtime" />
          </span>
        )}
        <h3 className="text-base leading-[1.45] font-black text-pretty">
          <TitleLink item={item}>{head}</TitleLink>
        </h3>
        {code && <PhotoCredit codes={[code]} className="text-mute" />}
      </div>
      {code && <DriverImage code={code} className="size-[84px] shrink-0" />}
    </article>
  );
}

/** F1以外のニュース。写真なしで小さく */
export function OtherNews({ items }: { items: NewsItem[] }) {
  if (items.length === 0) return null;
  return (
    <section className="bg-[#e9e9ec] px-4 pt-[18px] pb-5 text-ink">
      <h2 className="mb-1.5 text-[15px] font-black">
        <T>ほかのレース</T>
      </h2>
      {items.map((n) => (
        <p key={n.id} className="relative border-t border-[#c4c4ca] py-2.5 text-sm leading-normal font-bold">
          <span className="font-black">{n.category === "SF" ? "スーパーフォーミュラ" : n.category}</span>
          {n.publishedAt && (
            <span className="ms-2 text-mute">
              <When ts={n.publishedAt} style="md" />
            </span>
          )}
          <br />
          <TitleLink item={n}>{splitTitle(n.title).head}</TitleLink>
        </p>
      ))}
    </section>
  );
}
