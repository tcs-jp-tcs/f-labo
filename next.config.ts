import type { NextConfig } from "next";
import { OLD_HOST, REDIRECT_OLD_HOST, SHOW_QUIZ, SITE_URL } from "./src/lib/siteConfig";

const nextConfig: NextConfig = {
  // サーキット図鑑の詳細ルートは、コースマップHTMLの実在チェック（fs.existsSync）を
  // サーバー側で行う。既定では public/ はサーバーレス関数のファイルシステムに含まれず
  // 実在判定が常に false になってしまうため、当該ルートのトレースに明示的に含める。
  outputFileTracingIncludes: {
    "/circuits/[slug]": ["./public/circuit-maps/**"],
    "/en/circuits/[slug]": ["./public/circuit-maps/**"],
  },
  // 検定を外している間は、前のURLで来た人をホームへ移す。戻すかもしれないので一時的な転送（307）にする。
  async redirects() {
    return [
      // 前の住所（f-labo.vercel.app）から新しい住所の同じページへ。確認用のURLには効かない
      ...(REDIRECT_OLD_HOST !== "off"
        ? [
            {
              source: "/:path*",
              has: [{ type: "host" as const, value: OLD_HOST.replaceAll(".", "\\.") }],
              destination: `${SITE_URL}/:path*`,
              permanent: REDIRECT_OLD_HOST === "permanent",
            },
          ]
        : []),
      ...(SHOW_QUIZ ? [] : [{ source: "/quiz/:path*", destination: "/", permanent: false }]),
    ];
  },
  // ルートの layout が (ja)・(en)・(admin) の3つに分かれているため、
  // どれにも当てはまらない URL の 404 は global-not-found.tsx で出す。
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
