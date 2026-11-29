"use client"

import * as React from "react"
import { CodeIcon, EyeIcon } from "@phosphor-icons/react"
import { useAtom } from "jotai"

import {
  LIBRARIES,
  STYLES,
  libraryAtom,
  styleAtom,
  type Library,
  type Style,
} from "@/src/lib/demo-settings"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/src/components/ui/code-block"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/src/components/ui/tabs"

export type DemoVariant = {
  preview: React.ReactNode
  source: string
  // Highlighted on the server; null when the language isn't supported.
  lines: React.ReactNode[] | null
}

const STYLE_ITEMS = STYLES.map((s) => ({
  value: s,
  label: s[0]!.toUpperCase() + s.slice(1),
}))

export function DemoViewer({
  title,
  variants,
}: {
  title: string
  variants: Partial<Record<Library, DemoVariant>>
}) {
  const [selected, setLibrary] = useAtom(libraryAtom)
  const [style, setStyle] = useAtom(styleAtom)
  // A demo may lack a version for the saved library; show the first one it has.
  const library = variants[selected]
    ? selected
    : LIBRARIES.find((l) => variants[l.value])!.value
  const variant = variants[library]!

  return (
    <Tabs defaultValue="preview" className="gap-0 border">
      <div className="flex flex-wrap items-center gap-2 border-b px-2">
        <TabsList variant="line">
          <TabsTrigger value="preview">
            <EyeIcon />
            Preview
          </TabsTrigger>
          <TabsTrigger value="code">
            <CodeIcon />
            Code
          </TabsTrigger>
        </TabsList>
        <div className="ml-auto flex gap-4">
          <LabeledSelect
            label="Library"
            items={LIBRARIES.map((l) => ({
              ...l,
              disabled: !variants[l.value],
            }))}
            value={library}
            onValueChange={(v) => setLibrary(v as Library)}
          />
          <LabeledSelect
            label="Style"
            items={STYLE_ITEMS}
            value={style}
            onValueChange={(v) => setStyle(v as Style)}
          />
        </div>
      </div>
      <TabsContent
        value="preview"
        className={`style-${style} flex min-h-80 items-center justify-center p-6 md:p-10`}
      >
        {variant.preview}
      </TabsContent>
      <TabsContent value="code">
        <CodeBlock className="border-0">
          <CodeBlockHeader>
            <CodeBlockTitle>{title}</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={variant.source} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent className="max-h-120">
            {variant.lines?.map((line, i) => (
              <CodeBlockLine key={i}>{line}</CodeBlockLine>
            )) ?? variant.source}
          </CodeBlockContent>
        </CodeBlock>
      </TabsContent>
    </Tabs>
  )
}

function LabeledSelect({
  label,
  items,
  value,
  onValueChange,
}: {
  label: string
  items: { value: string; label: string; disabled?: boolean }[]
  value: string
  onValueChange: (value: string) => void
}) {
  const id = React.useId()

  return (
    <Select
      items={items}
      value={value}
      onValueChange={(v) => v && onValueChange(v)}
    >
      {/* Visually hidden label; the trigger reads as "Library, Base UI". */}
      <span id={`${id}-label`} className="sr-only">
        {label}
      </span>
      <SelectTrigger
        id={`${id}-trigger`}
        size="sm"
        aria-labelledby={`${id}-label ${id}-trigger`}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {items.map((item) => (
          <SelectItem
            key={item.value}
            value={item.value}
            disabled={item.disabled}
          >
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
