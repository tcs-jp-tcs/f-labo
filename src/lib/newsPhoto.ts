import type { NewsItem } from "@/lib/data";
import { DRIVERS } from "@/lib/drivers";
import { TEAMS } from "@/lib/teams";

/**
 * 記事に添える写真を、見出しと要約に出てくる名前から選ぶ。
 * 他社サイトの写真は使わない（コモンズのドライバー写真だけを、出典つきで使う）。
 */
const NAME_IN_TEXT: [string, string][] = DRIVERS.flatMap((d) => [[d.ja, d.code]] as [string, string][]).concat([
  ["ハジャール", "HAD"],
]);

function driversIn(text: string): string[] {
  const found = NAME_IN_TEXT.map(([ja, code]) => ({ code, at: text.indexOf(ja) }))
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at)
    .map((x) => x.code);
  return [...new Set(found)];
}

function teamDriversIn(text: string): string[] {
  const team = TEAMS.map((t) => ({ t, at: text.indexOf(t.ja) }))
    .filter((x) => x.at >= 0)
    .sort((a, b) => a.at - b.at)[0];
  return team ? [...team.t.drivers] : [];
}

/** 見出しの主役（全角スペースの前）→ 見出し全体 → 要約（大きく出すときは本文も）の順に探す */
export function newsDrivers(item: Pick<NewsItem, "title" | "summary" | "translationBody">, max: number, withBody = false): string[] {
  const head = item.title.split("　")[0];
  for (const text of [head, item.title, item.summary, withBody ? (item.translationBody ?? "") : ""]) {
    const teamFirst = teamDriversIn(text);
    const named = driversIn(text);
    const hit = named.length > 0 ? named : teamFirst;
    if (hit.length > 0) return hit.slice(0, max);
  }
  return [];
}

/** 「見出し　補足　補足」と全角スペースで区切られた題名を、大きい文字と補足に分ける */
export function splitTitle(title: string): { head: string; sub: string } {
  const parts = title.split("　");
  // 【速報】〇〇GP のような短い前置きは、次の言葉とつなげて見出しにする
  let n = 1;
  while (n < parts.length && parts.slice(0, n).join("　").length < 14) n++;
  return { head: parts.slice(0, n).join("　"), sub: parts.slice(n).join("　") };
}
