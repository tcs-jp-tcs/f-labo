import Link from "next/link";

export default function SectionHeader({
  title,
  seeAllHref,
  seeAllLabel = "すべて見る →",
}: {
  title: string;
  seeAllHref?: string;
  seeAllLabel?: string;
}) {
  return (
    <div className="-mx-4 -mt-5 mb-6 flex min-h-16 items-center justify-between gap-3 bg-flabo-red px-4 lg:-mx-6 lg:min-h-[84px] lg:px-6">
      <h1 className="text-[22px] leading-tight font-black lg:text-[38px]">{title}</h1>
      {seeAllHref && (
        <Link href={seeAllHref} className="shrink-0 text-sm font-bold underline underline-offset-4">
          {seeAllLabel}
        </Link>
      )}
    </div>
  );
}
