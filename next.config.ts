import type { NextConfig } from "next"

export default {
  // Static HTML + RSC payloads for GitHub Pages.
  output: "export",
  // Emit dir/index.html so GitHub Pages serves every route.
  trailingSlash: true,
  // Optional subpath (no trailing slash); unset for ui.nabilsnigdho.dev.
  basePath: process.env.BASE_PATH,
} satisfies NextConfig
