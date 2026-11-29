import { createRoot, type Root } from "react-dom/client"
import { afterEach, expect, test } from "vite-plus/test"
import { userEvent } from "vite-plus/test/browser/context"

import { DemoViewer } from "@/src/components/demo-viewer"

import "@/src/styles.css"

let root: Root | undefined
afterEach(() => {
  root?.unmount()
  document.body.replaceChildren()
  localStorage.clear()
})

const variant = (name: string) => ({
  preview: <p>{name} preview</p>,
  source: `export const ${name} = 1`,
  lines: null,
})

async function render() {
  const container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  root.render(
    <>
      <DemoViewer
        title="a.tsx"
        variants={{ base: variant("baseA"), radix: variant("radixA") }}
      />
      <DemoViewer title="b.tsx" variants={{ base: variant("baseB") }} />
    </>
  )
  await expect.poll(() => document.body.textContent).toContain("baseB preview")
}

async function pick(trigger: Element, option: string) {
  await userEvent.click(trigger)
  const item = [...document.querySelectorAll("[role=option]")].find(
    (o) => o.textContent === option
  )!
  await userEvent.click(item)
}

test("library and style are shared across viewers and saved", async () => {
  await render()
  const [libA] = [...document.querySelectorAll("[role=combobox]")]
  expect(libA!.textContent).toContain("Base UI")

  await pick(libA!, "Radix")
  await expect.poll(() => document.body.textContent).toContain("radixA preview")
  // b has no radix version, so it keeps showing base and leaves the choice alone.
  expect(document.body.textContent).toContain("baseB preview")
  expect(localStorage.getItem("ns-ui:library")).toBe('"radix"')

  const styleB = [...document.querySelectorAll("[role=combobox]")][3]!
  await pick(styleB, "Lyra")
  await expect
    .poll(() => document.querySelectorAll(".style-lyra").length)
    .toBe(2)
  expect(document.documentElement.className).not.toContain("style-")
  expect(localStorage.getItem("ns-ui:style")).toBe('"lyra"')
})

test("restores saved selection and ignores invalid values", async () => {
  localStorage.setItem("ns-ui:library", '"radix"')
  localStorage.setItem("ns-ui:style", '"bogus"')
  await render()
  await expect.poll(() => document.body.textContent).toContain("radixA preview")
  expect(document.querySelectorAll(".style-sera").length).toBe(2)
})

test("selects have accessible names including the value", async () => {
  await render()
  const [lib] = [...document.querySelectorAll("[role=combobox]")]
  const name = lib!
    .getAttribute("aria-labelledby")!
    .split(" ")
    // Skip the aria-hidden caret, as the accessible name does.
    .map((id) => {
      const el = document.getElementById(id)!
      return (el.querySelector("[data-slot=select-value]") ?? el).textContent
    })
    .join(" ")
  expect(name).toBe("Library Base UI")
})

test("code tab shows the source", async () => {
  await render()
  const [codeTab] = [...document.querySelectorAll("[role=tab]")].filter(
    (t) => t.textContent === "Code"
  )
  await userEvent.click(codeTab!)
  await expect
    .poll(() => document.body.textContent)
    .toContain("export const baseA = 1")
})
