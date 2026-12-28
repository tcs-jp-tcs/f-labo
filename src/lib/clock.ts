/**
 * 日付と時刻を「見る人の時間帯・見る人の言語」で文字にする。
 * 日本語だけ「3月12日(金) 20:30」の形を固定し、ほかは Intl の並びに任せる（時刻は24時間表記）。
 */
export type ClockStyle = "full" | "day" | "md" | "weekday" | "time" | "mdtime";

const WEEK = ["日", "月", "火", "水", "木", "金", "土"];
const DAY_MS = 86_400_000;

type Parts = { m: number; d: number; w: number; time: string; dayUtc: number };

export function partsAt(ts: number, tz: string): Parts {
  const o: Record<string, string> = {};
  new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    hourCycle: "h23",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
    .formatToParts(new Date(ts))
    .forEach((p) => {
      o[p.type] = p.value;
    });
  const dayUtc = Date.UTC(+o.year, +o.month - 1, +o.day);
  return {
    m: +o.month,
    d: +o.day,
    w: new Date(dayUtc).getUTCDay(),
    time: `${+o.hour}:${o.minute}`,
    dayUtc,
  };
}

function intl(ts: number, tz: string, lang: string, opt: Intl.DateTimeFormatOptions) {
  const o = { ...opt, timeZone: tz };
  try {
    return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, o).format(new Date(ts)).replace(",", "");
  } catch {
    return new Intl.DateTimeFormat("en-GB", o).format(new Date(ts)).replace(",", "");
  }
}

export function formatAt(ts: number, tz: string, lang: string, style: ClockStyle): string {
  const p = partsAt(ts, tz);
  if (style === "time") return p.time;
  if (lang === "ja") {
    if (style === "weekday") return WEEK[p.w];
    if (style === "md") return `${p.m}/${p.d}`;
    if (style === "mdtime") return `${p.m}/${p.d} ${p.time}`;
    const day = `${p.m}月${p.d}日(${WEEK[p.w]})`;
    return style === "day" ? day : `${day} ${p.time}`;
  }
  if (style === "weekday") return intl(ts, tz, lang, { weekday: "short" });
  const md = intl(ts, tz, lang, { day: "numeric", month: "short" });
  if (style === "md") return md;
  if (style === "mdtime") return `${md} ${p.time}`;
  const day = intl(ts, tz, lang, { weekday: "short", day: "numeric", month: "short" });
  return style === "day" ? day : `${day} ${p.time}`;
}

/** 今日から、その瞬間がある日まで何日か（どちらも tz の日付で数える） */
export function daysUntil(ts: number, now: number, tz: string): number {
  return Math.round((partsAt(ts, tz).dayUtc - partsAt(now, tz).dayUtc) / DAY_MS);
}

/** 今日から、現地の日付（年月日だけ決まっている予定）まで何日か */
export function daysUntilDate(dayUtc: number, now: number, tz: string): number {
  return Math.round((dayUtc - partsAt(now, tz).dayUtc) / DAY_MS);
}
