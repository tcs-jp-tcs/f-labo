import type { NextConfig } from "next";
import { SHOW_QUIZ } from "./src/lib/siteConfig";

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
    return SHOW_QUIZ ? [] : [{ source: "/quiz/:path*", destination: "/", permanent: false }];
  },
  // ルートの layout が (ja)・(en)・(admin) の3つに分かれているため、
  // どれにも当てはまらない URL の 404 は global-not-found.tsx で出す。
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;
