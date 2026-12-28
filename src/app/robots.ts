import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/siteConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // 管理人専用ページはクロール対象外（サイト内リンクも張っていない）
      disallow: ["/admin", "/api/admin"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
