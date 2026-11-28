# Project Instructions for AI Agents

This file provides instructions and context for AI coding agents working on this project.

<!-- BEGIN BEADS INTEGRATION v:1 profile:minimal hash:1105d646 -->

## Beads Issue Tracker

This project uses **bd (beads)** for issue tracking. Run `bd prime` to see full workflow context and commands.

### Quick Reference

```bash
bd ready              # Find available work
bd show <id>          # View issue details
bd update <id> --claim  # Claim work
bd close <id>         # Complete work
```

### Rules

- Use `bd` for ALL task tracking — do NOT use TodoWrite, TaskCreate, or markdown TODO lists
- Run `bd prime` for detailed command reference and session close protocol
- Use `bd remember` for persistent knowledge — do NOT use MEMORY.md files

**Architecture in one line:** issues live in a local Dolt DB; sync uses `refs/dolt/data` on your git remote; `.beads/issues.jsonl` is a passive export. See https://github.com/gastownhall/beads/blob/main/docs/core-concepts/sync-concepts.md for details and anti-patterns.

## Agent Context Profiles

The managed Beads block is task-tracking guidance, not permission to override repository, user, or orchestrator instructions.

- **Conservative (default)**: Use `bd` for task tracking. Do not run git commits, git pushes, or Dolt remote sync unless explicitly asked. At handoff, report changed files, validation, and suggested next commands.
- **Minimal**: Keep tool instruction files as pointers to `bd prime`; use the same conservative git policy unless active instructions say otherwise.
- **Team-maintainer**: Only when the repository explicitly opts in, agents may close beads, run quality gates, commit, and push as part of session close. A current "do not commit" or "do not push" instruction still wins.

## Session Completion

This protocol applies when ending a Beads implementation workflow. It is subordinate to explicit user, repository, and orchestrator instructions.

1. **File issues for remaining work** - Create beads for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **Handle git/sync by active profile**:
   ```bash
   # Conservative/minimal/default: report status and proposed commands; wait for approval.
   git status

   # Team-maintainer opt-in only, unless current instructions forbid it:
   git pull --rebase
   git push
   git status
   ```
5. **Hand off** - Summarize changes, validation, issue status, and any blocked sync/commit/push step

**Critical rules:**

- Explicit user or orchestrator instructions override this Beads block.
- Do not commit or push without clear authority from the active profile or the current user request.
- If a required sync or push is blocked, stop and report the exact command and error.

<!-- END BEADS INTEGRATION -->

## Build & Test

Toolchain is Vite+ (`vp`); all config lives in `vite.config.ts`.

```bash
pnpm install
pnpm dev              # docs site (vinext app router + RSC) + serves public/r at /r
pnpm check            # format check + lint + type check (`pnpm check --fix` to fix)
pnpm test             # Vitest browser mode in system Google Chrome
pnpm build            # registry JSON + static export: dist/client/$BASE_PATH (HTML, RSC .txt payloads, r/); CI deploys it (no BASE_PATH) to GitHub Pages at ui.nabilsnigdho.dev
pnpm build:registry   # registry JSON only
pnpm vendor [name...] # refresh official shadcn sources/styles in registry/shadcn
```

The pre-commit hook (`vp staged`, added after the beads section of
`.beads/hooks/pre-commit`) runs `vp check --fix` on staged files. CI runs
check, test and build (`.github/workflows/ci.yml`).

Local install test: point a shadcn app's `registries` at
`"@nabil": "http://localhost:5173/r/{style}/{name}.json"` and run `npx shadcn add @nabil/<name>`.

## Architecture Overview

- `registry/bases/{radix,base,aria}/` — our components, one implementation per primitive library, plus a `registry.json` per base.
- `src/app/` — docs site: a Next.js-style App Router app built by [vinext](https://vinext.dev) (`vinext()` in `vite.config.ts`, `next.config.ts` for `output: "export"`, `basePath`, `trailingSlash`). Pages are server components by default; interactive bits are `"use client"` files (`site-shell.tsx`, `demos.tsx`). Static export writes each route's HTML plus its RSC payload (`index.txt`), so client-side navigation works on GitHub Pages. `BASE_PATH` must have no trailing slash (`/nabil-ui/` breaks prerendering with 308s). `.next/`, `.vinext/` and `next-env.d.ts` are generated and gitignored.
- `registry/shadcn/` — vendored official shadcn sources (unresolved `cn-*` tokens) and `styles/style-*.css`. Not shipped; installs pull the official items via `registryDependencies`.
- `scripts/build.ts` resolves `cn-*` tokens per style and writes every `<base>-<style>` combo (+ legacy `new-york*`/`default`).
- Why this layout, and CLI transform gotchas: `docs/registry-research.md`.

## Conventions & Patterns

- Import official components as `@/registry/shadcn/<base>/ui/<name>`, ours as `@/registry/bases/<base>/ui/<name>`; the CLI rewrites both to the consumer's `ui` alias.
- Icons: `<IconPlaceholder>` from `@/registry/shadcn/icon-placeholder` with all five library props.
- Never use a real CSS class starting with `cn-` (the CLI strips them). Don't use `registry:file`/`registry:item` types.
- `registry/shadcn/**` must stay byte-identical to upstream: the formatter skips import and class sorting there, and `scripts/vendor.ts` fails if formatting would change a vendored file.
- Keep the radix and base files in sync; they differ only in imports and the `onViewChange` signature.
