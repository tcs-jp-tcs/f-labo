/** 読みもの系のページ（レビュー・検定・運営者情報など）の枠。黒い地に、左右の余白つき */
export default function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`on-dark mx-auto max-w-[1240px] px-4 pt-5 pb-10 lg:px-6 ${className}`}>{children}</section>;
}
