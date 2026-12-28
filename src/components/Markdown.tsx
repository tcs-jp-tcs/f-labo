import Link from "next/link";
import type { ReactNode } from "react";

/**
 * 依存ゼロの軽量 Markdown レンダラ。
 * レビュー記事（/review）本文のタイポグラフィに合わせたスタイルで描画する。
 * 対応: 見出し(#/##/###)、段落、箇条書き(- / *)、番号付き(1.)、引用(>)、
 *       水平線(---)、強調(**bold**)、リンク([text](url))、テーブル(| a | b |)。
 */

/** インライン: **bold** と [text](url) を解釈 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const regex = /(\*\*([^*]+)\*\*)|(\[([^\]]+)\]\(([^)]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    if (match[1]) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${i}`} className="font-black">
          {match[2]}
        </strong>,
      );
    } else if (match[3]) {
      const label = match[4];
      const href = match[5];
      const external = /^https?:\/\//.test(href);
      nodes.push(
        external ? (
          <a
            key={`${keyPrefix}-a-${i}`}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-flabo-red hover:underline"
          >
            {label}
          </a>
        ) : (
          <Link
            key={`${keyPrefix}-a-${i}`}
            href={href}
            className="text-flabo-red hover:underline"
          >
            {label}
          </Link>
        ),
      );
    }
    lastIndex = regex.lastIndex;
    i++;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

export default function Markdown({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let para: string[] = [];
  let key = 0;

  const flushPara = () => {
    if (para.length === 0) return;
    const text = para.join(" ").trim();
    if (text) {
      blocks.push(
        <p key={`p-${key}`}>{renderInline(text, `p-${key}`)}</p>,
      );
      key++;
    }
    para = [];
  };

  let i = 0;
  while (i < lines.length) {
    const t = lines[i].trim();

    if (t === "") {
      flushPara();
      i++;
      continue;
    }

    if (/^###\s+/.test(t)) {
      flushPara();
      blocks.push(
        <h3 key={`h3-${key++}`} className="font-bold text-base mt-2 mb-2">
          {renderInline(t.replace(/^###\s+/, ""), `h3-${key}`)}
        </h3>,
      );
      i++;
      continue;
    }

    if (/^##\s+/.test(t)) {
      flushPara();
      blocks.push(
        <h2
          key={`h2-${key++}`}
          className="font-black text-[1.25rem] leading-snug border-s-[6px] border-flabo-red ps-3 mt-8 mb-3"
        >
          {renderInline(t.replace(/^##\s+/, ""), `h2-${key}`)}
        </h2>,
      );
      i++;
      continue;
    }

    if (/^#\s+/.test(t)) {
      flushPara();
      blocks.push(
        <h2
          key={`h1-${key++}`}
          className="font-display font-black text-xl md:text-2xl leading-snug pt-4 mb-3"
        >
          {renderInline(t.replace(/^#\s+/, ""), `h1-${key}`)}
        </h2>,
      );
      i++;
      continue;
    }

    if (/^---+$/.test(t)) {
      flushPara();
      blocks.push(
        <hr key={`hr-${key++}`} className="border-current/20 my-2" />,
      );
      i++;
      continue;
    }

    if (/^>\s?/.test(t)) {
      flushPara();
      const quote: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quote.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote
          key={`bq-${key++}`}
          className="border-l-2 border-flabo-red/60 pl-4 italic"
        >
          {renderInline(quote.join(" "), `bq-${key}`)}
        </blockquote>,
      );
      continue;
    }

    if (/^[-*]\s+/.test(t)) {
      flushPara();
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={`ul-${key++}`} className="list-disc pl-5 space-y-1.5">
          {items.map((it, idx) => (
            <li key={idx}>{renderInline(it, `ul-${key}-${idx}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s+/.test(t)) {
      flushPara();
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol key={`ol-${key++}`} className="list-decimal pl-5 space-y-1.5">
          {items.map((it, idx) => (
            <li key={idx}>{renderInline(it, `ol-${key}-${idx}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // テーブル（| a | b | の行 + 2行目が区切り | --- | --- |）
    if (
      /^\|.*\|$/.test(t) &&
      i + 1 < lines.length &&
      /^\|[\s:|-]+\|$/.test(lines[i + 1].trim())
    ) {
      flushPara();
      const parseRow = (line: string): string[] =>
        line
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());
      const headers = parseRow(lines[i]);
      i += 2; // ヘッダ行と区切り行をスキップ
      const rows: string[][] = [];
      while (i < lines.length && /^\|.*\|$/.test(lines[i].trim())) {
        rows.push(parseRow(lines[i]));
        i++;
      }
      const tKey = key++;
      blocks.push(
        <div
          key={`tbl-${tKey}`}
          className="border border-current/20 overflow-x-auto"
        >
          <table className="w-full text-[0.82rem]">
            <thead className="text-[0.8rem] font-bold">
              <tr className="border-b border-current/20">
                {headers.map((h, hi) => (
                  <th key={hi} className="px-3 py-2 text-left">
                    {renderInline(h, `th-${tKey}-${hi}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((cells, ri) => (
                <tr key={ri} className="border-b border-current/20 last:border-b-0">
                  {cells.map((c, ci) => (
                    <td key={ci} className="px-3 py-2">
                      {renderInline(c, `td-${tKey}-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    para.push(t);
    i++;
  }
  flushPara();

  return (
    <div className="space-y-5 text-base leading-[1.9] text-current">
      {blocks}
    </div>
  );
}
