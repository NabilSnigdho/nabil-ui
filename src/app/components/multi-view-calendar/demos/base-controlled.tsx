"use client"

import * as React from "react"

import {
  MultiViewCalendar,
  type CalendarView,
} from "@/registry/bases/base/ui/multi-view-calendar"

export default function MultiViewCalendarControlledDemo() {
  const [view, setView] = React.useState<CalendarView>("month")
  const [log, setLog] = React.useState<string[]>([])

  return (
    <div className="flex flex-wrap items-start gap-4">
      <MultiViewCalendar
        mode="single"
        startMonth={new Date(2020, 0)}
        endMonth={new Date(2030, 11)}
        view={view}
        onViewChange={(next, details) => {
          setLog((l) => [`${next} (${details.reason})`, ...l].slice(0, 5))
          if (next === "century") details.cancel()
          else setView(next)
        }}
      />
      <pre className="text-xs text-muted-foreground">
        view: {view}
        {"\n"}
        {log.join("\n")}
      </pre>
    </div>
  )
}
