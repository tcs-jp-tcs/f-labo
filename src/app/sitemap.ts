import type { MetadataRoute } from "next";
import { getCircuitGuides } from "@/lib/circuitGuide";
import { EXHIBITS } from "@/lib/museum";
import { getArticleIds } from "@/lib/news";
import { getActiveReviews } from "@/lib/reviews";
import { SHOW_MUSEUM, SHOW_QUIZ, SITE_URL } from "@/lib/siteConfig";
import { TEAMS } from "@/lib/teams";

export const revalidate = 3600;

type Freq = MetadataRoute.Sitemap[number]["changeFrequency"];

const url = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

/** 日本語と英語の対になるページ。検索エンジンに「同じ中身の別の言語」と伝える */
function pair(ja: string, en: string, changeFrequency: Freq, priority: number): MetadataRoute.Sitemap {
  const languages = { ja: url(ja), en: url(en), "x-default": url(en) };
  return [ja, en].map((p) => ({ url: url(p), changeFrequency, priority, alternates: { languages } }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, reviews, circuits] = await Promise.all([getArticleIds(), getActiveReviews(), getCircuitGuides()]);
  const page = (path: string, changeFrequency: Freq, priority: number) => ({ url: url(path), changeFrequency, priority });
  return [
    ...pair("/", "/en", "daily", 1),
    ...pair("/schedule", "/en/calendar", "weekly", 0.9),
    ...pair("/circuits", "/en/circuits", "monthly", 0.8),
    ...circuits.flatMap((c) => pair(`/circuits/${c.slug}`, `/en/circuits/${c.slug}`, "monthly", 0.7)),
    page("/news", "daily", 0.9),
    page("/results", "weekly", 0.8),
    page("/standings", "weekly", 0.8),
    page("/garage", "weekly", 0.8),
    ...TEAMS.map((t) => page(`/garage/${t.id}`, "monthly", 0.7)),
    ...(SHOW_MUSEUM ? [page("/museum", "monthly", 0.7), ...EXHIBITS.map((e) => page(`/museum/${e.id}`, "yearly", 0.7))] : []),
    page("/season/2026", "yearly", 0.6),
    page("/review", "weekly", 0.7),
    ...reviews.map((r) => page(`/review/${r.slug}`, "yearly", 0.6)),
    ...(SHOW_QUIZ ? [page("/quiz", "weekly", 0.6)] : []),
    page("/news/archive", "daily", 0.4),
    page("/about", "yearly", 0.3),
    page("/privacy", "yearly", 0.2),
    page("/credits", "yearly", 0.2),
    ...articles.map((a) => ({
      url: url(`/news/${a.id}`),
      lastModified: a.publishedAt ? new Date(a.publishedAt) : undefined,
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
