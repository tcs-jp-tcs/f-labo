import { cache } from "react";
import { supabase } from "@/lib/supabase";
import { isNewsCategoryVisible } from "@/lib/displayConfig";
import type { NewsContentType, NewsItem } from "@/lib/data";

/**
 * Supabase news テーブルから記事を取得するデータアクセス層。
 * Server Component から直接 await して使う（anon key・読み取り専用）。
 *
 * テーブルカラム: id, category, title, summary, source_name, source_url,
 *                 thumbnail_url, published_at, archived, created_at
 */

/** DB の news 行（読み取りに使うカラムのみ） */
type NewsRow = {
  id: number;
  category: string;
  title: string;
  summary: string | null;
  source_name: string | null;
  source_url: string | null;
  thumbnail_url: string | null;
  published_at: string | null;
  translation_body: string | null;
  content_type: string | null;
};

/** published_at(ISO) → 表示用「2026年5月26日」(JST) に整形 */
function formatJpDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const parts = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(d);
  return parts; // 例: "2026年5月26日"
}

/** DB 行 → 既存の NewsItem 型に変換 */
function toNewsItem(row: NewsRow): NewsItem {
  const contentType =
    row.content_type === "translation" || row.content_type === "commentary"
      ? (row.content_type as NewsContentType)
      : undefined;
  return {
    id: row.id,
    category: row.category as NewsItem["category"],
    source: row.source_name ?? "",
    title: row.title,
    summary: row.summary ?? "",
    date: formatJpDate(row.published_at),
    publishedAt: row.published_at ? Date.parse(row.published_at) : undefined,
    url: row.source_url ?? "",
    imageUrl: row.thumbnail_url ?? undefined,
    translationBody: row.translation_body ?? undefined,
    contentType,
  };
}

const SELECT_COLUMNS =
  "id, category, title, summary, source_name, source_url, thumbnail_url, published_at, translation_body, content_type";

/**
 * archived 状態を指定して記事を取得（published_at DESC、同日内は登録順）。
 * category: "F2/F3" は F2・F3 をまとめて取得。未指定なら全カテゴリ。
 */
async function fetchNews(
  archived: boolean,
  category?: string,
): Promise<NewsItem[]> {
  let query = supabase
    .from("news")
    .select(SELECT_COLUMNS)
    .eq("archived", archived)
    .order("published_at", { ascending: false })
    .order("id", { ascending: true });

  if (category && category !== "ALL") {
    if (category === "F2/F3") {
      query = query.in("category", ["F2", "F3"]);
    } else {
      query = query.eq("category", category);
    }
  }

  const { data, error } = await query;
  if (error) {
    console.error("[news] fetch failed:", error.message);
    return [];
  }
  return (data ?? [])
    .map((row) => toNewsItem(row as NewsRow))
    .filter((n) => isNewsCategoryVisible(n.category));
}

/** archived=false の記事を取得 */
export const getActiveNews = cache(
  (category?: string): Promise<NewsItem[]> => fetchNews(false, category),
);

/** archived=true の記事を取得 */
export const getArchivedNews = cache(
  (category?: string): Promise<NewsItem[]> => fetchNews(true, category),
);

/** id 指定で記事1件を取得（無ければ null） */
export const getNewsById = cache(async (id: number): Promise<NewsItem | null> => {
  if (!Number.isFinite(id)) return null;
  const { data, error } = await supabase
    .from("news")
    .select(SELECT_COLUMNS)
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("[news] getNewsById failed:", error.message);
    return null;
  }
  if (!data) return null;
  const item = toNewsItem(data as NewsRow);
  // 非表示カテゴリの記事は直接URLでも見せない（ページ側で 404）
  return isNewsCategoryVisible(item.category) ? item : null;
});

/** 全文ページのある記事の id（サイトマップ用。1回で取れるのは1000件までなので分けて取る） */
export async function getArticleIds(): Promise<{ id: number; publishedAt: string | null }[]> {
  const PAGE = 1000;
  const out: { id: number; publishedAt: string | null }[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from("news")
      .select("id, category, published_at")
      .not("translation_body", "is", null)
      .order("id", { ascending: false })
      .range(from, from + PAGE - 1);
    if (error) {
      console.error("[news] getArticleIds failed:", error.message);
      return out;
    }
    for (const r of data ?? []) {
      if (isNewsCategoryVisible(r.category)) out.push({ id: r.id, publishedAt: r.published_at });
    }
    if ((data?.length ?? 0) < PAGE) return out;
  }
}
