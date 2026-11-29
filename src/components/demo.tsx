import type * as React from "react"

import { LIBRARIES, type Library } from "@/src/lib/demo-settings"
import { highlightCode } from "@/src/lib/highlighter"
import { DemoViewer, type DemoVariant } from "@/src/components/demo-viewer"

// Demos live at src/app/components/<component>/demos/<library>-<name>.tsx,
// each a "use client" file with a default export.
const modules = import.meta.glob<React.ComponentType>(
  "/src/app/components/*/demos/*.tsx",
  { import: "default", eager: true }
)
const sources = import.meta.glob<string>("/src/app/components/*/demos/*.tsx", {
  query: "?raw",
  import: "default",
  eager: true,
})

// Server component: collects every library's version of a demo, highlights
// its source here so shiki stays out of the client bundle.
export async function Demo({
  component,
  name,
}: {
  component: string
  name: string
}) {
  const variants: Partial<Record<Library, DemoVariant>> = {}

  for (const { value } of LIBRARIES) {
    const path = `/src/app/components/${component}/demos/${value}-${name}.tsx`
    const Preview = modules[path]
    if (!Preview) continue
    // Show the import paths a consumer gets after `shadcn add`.
    const source = sources[path]!.replace(
      /@\/registry\/(?:bases|shadcn)\/\w+\/ui\//g,
      "@/components/ui/"
    ).trimEnd()
    variants[value] = {
      preview: <Preview />,
      source,
      lines: await highlightCode(source, "tsx"),
    }
  }

  if (!Object.keys(variants).length)
    throw new Error(`No demos for ${component}/${name}`)

  return <DemoViewer title={`${component}-demo.tsx`} variants={variants} />
}
