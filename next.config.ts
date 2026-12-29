import type { NextConfig } from "next";

// 2027-01-01 0:00（日本時間）までの予告ページ。formula-labo.com で開いた人にだけ、どの URL でも
// public/coming-soon/index.html を見せる。f-labo.vercel.app の表示には効かない。
// 新しいサイトを main に入れると、この設定ごと消えて切り替わる。
const NEW_HOST = [{ type: "host" as const, value: "(?:www\\.)?formula-labo\\.com" }];
const NOT_ASSET = "/:path((?!coming-soon/).*)";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [{ source: NOT_ASSET, has: NEW_HOST, destination: "/coming-soon/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
  // 切り替えのあとに予告ページが見る人の側に残らないように、保存させない
  async headers() {
    return [
      {
        source: "/:path*",
        has: NEW_HOST,
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
    ];
  },
  // サーキット図鑑の詳細ルートは、コースマップHTMLの実在チェック（fs.existsSync）を
  // サーバー側で行う。既定では public/ はサーバーレス関数のファイルシステムに含まれず
  // 実在判定が常に false になってしまうため、当該ルートのトレースに明示的に含める。
  outputFileTracingIncludes: {
    "/circuits/[slug]": ["./public/circuit-maps/**"],
  },
};

export default nextConfig;
