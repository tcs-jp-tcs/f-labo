/**
 * 新しいサイト（formula-labo.com）の案内。2027-01-01 0:00 の公開まで、ホームの名前の下に出す。
 * 予告ページと同じ、閉じたガレージのシャッターの見た目。
 */
export default function NewSiteNotice() {
  return (
    <a
      href="https://formula-labo.com"
      className="group mt-6 block w-full max-w-[640px] overflow-hidden rounded-lg border-x-[6px] border-[#26262c] text-white shadow-[0_4px_22px_rgba(255,190,110,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
    >
      <span
        className="block px-4 py-5"
        style={{
          backgroundColor: "#e10600",
          backgroundImage:
            "linear-gradient(to bottom, rgba(0,0,0,.4), rgba(0,0,0,0) 28px), repeating-linear-gradient(to bottom, rgba(255,255,255,.1) 0 2px, rgba(0,0,0,0) 2px 26px, rgba(0,0,0,.38) 26px 29px)",
        }}
      >
        <span translate="no" className="notranslate block font-display text-[1.35rem] font-black leading-tight sm:text-3xl" style={{ textShadow: "0 2px 0 rgba(0,0,0,.4)" }}>
          NEW SITE 1.1.2027
        </span>
        <span className="mt-2 block text-[0.95rem] font-bold leading-snug sm:text-lg" style={{ textShadow: "0 1px 2px rgba(0,0,0,.6)" }}>
          新しいサイト、1月1日 0:00オープン
        </span>
      </span>
      <span className="flex items-center justify-center gap-2 border-b-4 border-[#ffd9a0] bg-[#0b0b0d] px-4 py-3 text-sm font-bold group-hover:bg-[#1f1f25]">
        <span translate="no" className="notranslate">formula-labo.com</span>
        <span>予告を見る →</span>
      </span>
    </a>
  );
}
