import type { Metadata } from "next";
import ScheduleList from "@/components/ScheduleList";
import { Heading } from "@/components/site/Blocks";
import CalendarView from "@/components/site/CalendarView";
import { altLinks } from "@/lib/altLinks";
import { getSchedules, selectNextRace } from "@/lib/schedules";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "2027年F1カレンダー 全24戦の日程と決勝時刻",
  description:
    "2027年F1の全24戦の日程。フリー走行から決勝まで、すべてのセッションの開始時刻を日本時間で。時間帯は見る人の国に切り替えられます。",
  alternates: altLinks("/schedule", "/en/calendar", "ja"),
};

export default async function SchedulePage() {
  // 放送予定は、データベースに次のレースが登録されているときだけ出す
  const next = selectNextRace(await getSchedules());
  return (
    <CalendarView
      broadcast={
        next && (
          <>
            <Heading title="放送予定" />
            <div className="on-dark bg-weave p-3">
              <ScheduleList items={[{ ...next, status: "next" }]} variant="weekend" />
            </div>
          </>
        )
      }
    />
  );
}
