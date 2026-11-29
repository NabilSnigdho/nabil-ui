// Builds public/r/<base>-<style>/ for every base × style, the URL layout the
// shadcn CLI requests with `"@ns": ".../r/{style}/{name}.json"`. Like official
// apps/v4/scripts/build-registry.mts: resolve `cn-*` style tokens into a temp
// copy per combo, then let `shadcn build` write the item JSON and the
// registry.json index.
import { execFile } from "node:child_process"
import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, resolve } from "node:path"
import { promisify } from "node:util"
import { registrySchema } from "shadcn/schema"
import { createStyleMap, transformStyle } from "shadcn/utils"

const BASES = ["radix", "base", "aria"]
const STYLES = ["vega", "nova", "maia", "lyra", "mira", "luma", "sera", "rhea"]
// Projects created before base-prefixed styles still request these names.
const LEGACY = {
  "new-york-v4": "radix-nova",
  "new-york": "radix-nova",
  default: "radix-nova",
}
const OUT = resolve("public/r")
const SHADCN = resolve("node_modules/shadcn/dist/index.js")

rmSync(OUT, { recursive: true, force: true })
const tmp = mkdtempSync(join(tmpdir(), "registry-"))

try {
  await Promise.all(
    STYLES.flatMap((style) => {
      const styleMap = createStyleMap(
        readFileSync(`registry/shadcn/styles/style-${style}.css`, "utf8")
      )
      return BASES.map(async (base) => {
        const combo = `${base}-${style}`
        const dir = join(tmp, combo)
        const registryFile = `registry/bases/${base}/registry.json`
        const registry = registrySchema.parse(
          JSON.parse(readFileSync(registryFile, "utf8"))
        )
        // Same relative paths, so registry.json's `path` fields still resolve.
        for (const item of registry.items)
          for (const file of item.files ?? []) {
            mkdirSync(dirname(join(dir, file.path)), { recursive: true })
            writeFileSync(
              join(dir, file.path),
              await transformStyle(readFileSync(file.path, "utf8"), {
                styleMap,
              })
            )
          }
        cpSync(registryFile, join(dir, "registry.json"))
        await promisify(execFile)(process.execPath, [
          SHADCN,
          "build",
          "registry.json",
          "--cwd",
          dir,
          "--output",
          join(OUT, combo),
        ])
      })
    })
  )
} finally {
  rmSync(tmp, { recursive: true, force: true })
}

for (const [legacy, from] of Object.entries(LEGACY))
  cpSync(join(OUT, from), join(OUT, legacy), { recursive: true })

console.log(
  `built ${BASES.length * STYLES.length + Object.keys(LEGACY).length} styles into ${OUT}`
)
