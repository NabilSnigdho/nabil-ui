import { atom } from "jotai"
import { atomWithStorage } from "jotai/utils"

export const LIBRARIES = [
  { value: "base", label: "Base UI" },
  { value: "radix", label: "Radix" },
  { value: "aria", label: "React Aria" },
] as const
export type Library = (typeof LIBRARIES)[number]["value"]

export const STYLES = [
  "vega",
  "nova",
  "maia",
  "lyra",
  "mira",
  "luma",
  "sera",
  "rhea",
] as const
export type Style = (typeof STYLES)[number]

// Shared by every DemoViewer and saved between visits. Server HTML renders
// the default; the saved value is read after mount (getOnInit stays false so
// hydration matches). Stale or hand-edited storage falls back to the default.
function persisted<T extends string>(
  key: string,
  values: readonly T[],
  fallback: T
) {
  const stored = atomWithStorage<string>(key, fallback)
  return atom(
    (get) => {
      const value = get(stored)
      return values.includes(value as T) ? (value as T) : fallback
    },
    (_get, set, value: T) => set(stored, value)
  )
}

export const libraryAtom = persisted<Library>(
  "ns-ui:library",
  LIBRARIES.map((l) => l.value),
  "base"
)
export const styleAtom = persisted<Style>("ns-ui:style", STYLES, "sera")
