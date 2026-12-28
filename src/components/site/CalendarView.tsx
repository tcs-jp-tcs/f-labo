import { ROUNDS, nextRound } from "@/lib/season2027";
import { Heading, PageTitle, RaceTabs, ZoneName } from "./Blocks";
import { WRAP } from "./layoutClass";
import { CalendarRows, RoundBanner, SessionRows } from "./Season";

/** カレンダー（/schedule と /en/calendar で共通） */
export default function CalendarView({ broadcast }: { broadcast?: React.ReactNode }) {
  const next = nextRound(Date.now());
  return (
    <>
      <PageTitle title="レース" right={<ZoneName />} />
      <RaceTabs />
      <div className={`${WRAP} lg:grid lg:grid-cols-[1fr_1.4fr] lg:items-start lg:gap-3 lg:pt-3 lg:pb-8`}>
        {next && (
          <div className="lg:sticky lg:top-[84px]">
            <RoundBanner round={next} label="次のレース" />
            <Heading title="週末の予定" right={<ZoneName />} />
            <SessionRows round={next} />
            {broadcast}
          </div>
        )}
        <div>
          <Heading title="2027年カレンダー" right={<ZoneName />} />
          <CalendarRows rounds={ROUNDS} />
        </div>
      </div>
    </>
  );
}
