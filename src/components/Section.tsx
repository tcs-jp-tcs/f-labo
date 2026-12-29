/** 読みもの系のページ（レビュー・検定・運営者情報など）の枠。長い文章が読みやすいように、カーボン柄を敷かない無地の黒に、左右の余白つき */
export default function Section({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`on-dark bg-ink mx-auto max-w-[1240px] px-4 pt-5 pb-10 lg:px-6 ${className}`}>{children}</section>;
}
