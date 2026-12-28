import { MoreLink, PageTitle } from "@/components/site/Blocks";

export default function NotFound() {
  return (
    <>
      <PageTitle title="ページが見つかりません" />
      <div className="mx-auto max-w-[1240px] lg:px-6 lg:pt-6">
        <MoreLink href="/" label="ホーム" />
        <MoreLink href="/news" label="ニュース" />
      </div>
    </>
  );
}
