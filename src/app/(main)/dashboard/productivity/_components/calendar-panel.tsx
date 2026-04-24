"use client";

import React from "react";

import { startOfMonth, startOfToday } from "date-fns";
import { enGB } from "date-fns/locale";

import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";

export function CalendarPanel() {
  const today = startOfToday();
  const [date, setDate] = React.useState<Date | undefined>(today);
  const [currentMonth, setCurrentMonth] = React.useState<Date>(startOfMonth(today));

  return (
    <Card className="w-full" size="sm">
      <CardContent>
        <Calendar
          className="w-full p-0"
          fixedWeeks
          locale={enGB}
          mode="single"
          month={currentMonth}
          onMonthChange={setCurrentMonth}
          onSelect={setDate}
          selected={date}
        />
      </CardContent>
    </Card>
  );
}
