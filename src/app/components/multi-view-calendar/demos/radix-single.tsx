"use client"

import * as React from "react"

import { MultiViewCalendar } from "@/registry/bases/radix/ui/multi-view-calendar"

export default function MultiViewCalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(() => new Date())

  return <MultiViewCalendar mode="single" selected={date} onSelect={setDate} />
}
