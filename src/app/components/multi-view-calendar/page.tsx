import type { Metadata } from "next"

import { Demo } from "@/src/components/demo"

export const metadata: Metadata = { title: "Multi-view Calendar" }

export default function Page() {
  return (
    <div className="flex max-w-4xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Multi-view Calendar
        </h1>
        <p className="text-muted-foreground">
          Calendar with month, year, decade and century views. Click the caption
          to go up a view, pick a tile to go down.
        </p>
        <pre className="w-fit max-w-full overflow-x-auto border bg-muted px-4 py-2 text-sm">
          npx shadcn@latest add @ns/multi-view-calendar
        </pre>
      </header>

      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium">Single</h2>
        <Demo component="multi-view-calendar" name="single" />
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium">Range, 2 months</h2>
        <Demo component="multi-view-calendar" name="range" />
      </section>
      <section className="flex flex-col gap-3">
        <h2 className="text-lg font-medium">
          Controlled view, 2020–2030, can&apos;t open century
        </h2>
        <Demo component="multi-view-calendar" name="controlled" />
      </section>
    </div>
  )
}
