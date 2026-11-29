"use client"

import * as React from "react"
import type { DateRange } from "react-day-picker"

import { MultiViewCalendar } from "@/registry/bases/radix/ui/multi-view-calendar"

export default function MultiViewCalendarRangeDemo() {
  const [range, setRange] = React.useState<DateRange | undefined>()

  return (
    <MultiViewCalendar
      mode="range"
      numberOfMonths={2}
      selected={range}
      onSelect={setRange}
    />
  )
}
