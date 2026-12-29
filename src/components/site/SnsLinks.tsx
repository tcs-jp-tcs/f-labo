import { InstagramLogo, XLogo, YouTubeLogo } from "@/components/SnsIcons";
import { sns } from "@/lib/data";
import { Keep } from "./Text";

// 表示順は X → Instagram → YouTube。TikTok は掲載しない。
export const SNS = [
  { ...sns.x, name: "X", Logo: XLogo },
  { ...sns.instagram, name: "Instagram", Logo: InstagramLogo },
  { ...sns.youtube, name: "YouTube", Logo: YouTubeLogo },
];

/** ホームの動画のすぐ上に並べるSNSのボタン */
export default function SnsLinks() {
  return (
    <ul className="grid w-full grid-cols-3 gap-2 lg:mx-auto lg:max-w-[560px]">
      {SNS.map(({ url, handle, name, Logo }) => (
        <li key={name}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[68px] flex-col items-center justify-center gap-1 bg-white px-1 py-2 text-ink hover:bg-line"
          >
            <span className="flex items-center gap-1.5 text-[15px] font-black">
              <Logo className="h-[18px] w-[18px]" />
              <Keep>{name}</Keep>
            </span>
            <Keep className="text-[13px] text-mute">{handle}</Keep>
          </a>
        </li>
      ))}
    </ul>
  );
}
