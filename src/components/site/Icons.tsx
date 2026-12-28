import type { NavIcon } from "@/lib/siteConfig";

const NAV: Record<NavIcon, string> = {
  home: "M4 11 12 4l8 7v9h-5v-6H9v6H4z",
  news: "M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7",
  race: "M5 21V4M5 5h14l-3 4.5 3 4.5H5",
  rank: "M4 20v-7h5v7M9 20V5h6v15M15 20v-10h5v10z",
  garage: "M3 21V9l9-5 9 5v12M7 21v-9h10v9M7 15h10M7 18h10",
  circuit: "M5 19c-3-4 1-6 1-9s2-6 6-5 3 5 6 5 4 4 1 7-10 5-14 2z",
};

function Svg({ d, size = 24, w = 2, className = "" }: { d: string; size?: number; w?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={w}
      strokeLinejoin="round"
      aria-hidden
      className={`shrink-0 ${className}`}
    >
      <path d={d} />
    </svg>
  );
}

export const NavSvg = ({ icon }: { icon: NavIcon }) => <Svg d={NAV[icon]} />;
export const Arrow = ({ size = 22 }: { size?: number }) => <Svg d="M9 4l8 8-8 8" size={size} w={2.6} className="rtl:-scale-x-100" />;
export const BackArrow = () => <Svg d="M15 4l-8 8 8 8" w={2.8} className="rtl:-scale-x-100" />;
export const Down = () => <Svg d="M4 8l8 8 8-8" size={12} w={4} />;
export const Cross = () => <Svg d="M4 4l16 16M20 4 4 20" size={20} w={3} />;
export const Burger = () => <Svg d="M3 6h18M3 12h18M3 18h18" size={26} w={2.4} />;
export const Globe = () => (
  <Svg d="M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M3 12h18M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18" size={20} />
);
export const Clock = () => <Svg d="M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7v5l3 2" size={20} />;
