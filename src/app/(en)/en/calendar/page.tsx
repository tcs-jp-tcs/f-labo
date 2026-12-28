import type { Metadata } from "next";
import CalendarView from "@/components/site/CalendarView";
import { altLinks } from "@/lib/altLinks";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "F1 2027 calendar: all 24 races in your time zone",
  description:
    "Dates and start times for all 24 races of the 2027 F1 season, including practice, sprint and qualifying, shown in your own time zone.",
  alternates: altLinks("/schedule", "/en/calendar", "en"),
};

export default function EnglishCalendarPage() {
  return <CalendarView />;
}
