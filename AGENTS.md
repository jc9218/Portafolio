<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Portafolio — Agent Instructions

Minimal always-on ruleset. Domain conventions live in `.agents/rules/` (loaded via `glob` / `model_decision`).

## Stack
- **Framework:** Next.js 16 (App Router, Turbopack) + React 19 (Server Components by default)
- **Language & Styling:** TypeScript 6 (strict, `@/*` -> `src/*`), Tailwind CSS v4 (`@tailwindcss/postcss`, `src/app/globals.css`)
- **UI Deps & Lint:** `lucide-react`, `canvas-confetti`, ESLint 10 (`eslint-config-next`)
- **Runtime & Pkg:** Node.js `26.x`, Yarn 4 Berry (`yarn@4.19.0` via Corepack, `nodeLinker: node-modules`)
- **Layout:** `src/{app,components,config,context,data,hooks}` (no backend API routes, DB, or test runner)

## Verification Commands
Run all checks with 0 errors and 0 warnings before finishing code changes (no `test` script exists in `package.json`):
```bash
yarn lint        # eslint
yarn typecheck   # tsc --noEmit
yarn build       # next build
```
Single-command gate: `yarn lint && yarn typecheck && yarn build`

## Efficiency Rules
- Never read or search paths excluded by `.antigravityignore` (`node_modules/`, `.next/`, `.yarn/`, `yarn.lock`, `out/`, `build/`, `.vercel/`, `*.tsbuildinfo`, logs, binaries), except targeted `node_modules/next/dist/docs/` lookups when verifying Next.js 16 APIs.
- Skip broad repo scans and recursive listings whenever explicit file paths are given; inspect only target files and direct imports.
- Output direct code, edits, and diffs; skip filler preambles, narration, and redundant recaps.
- Keep `AGENTS.md` under 80 lines; place domain-specific rules in `.agents/rules/*.md` with conditional triggers.

## Planning Mode Standard
Every plan must be self-contained for direct execution by a lightweight, low-reasoning model without re-exploring the codebase:
1. **Exact paths:** list every file to create, modify, or delete in execution order.
2. **Exact signatures:** specify symbol names, exported/changed function signatures, component props, and TypeScript interfaces/types.
3. **Exact changes & boundaries:** describe concrete edits per file, invariants (e.g., `es`/`en` parity), and files not to touch.
4. **Final verification:** end with the exact verification command (`yarn lint && yarn typecheck && yarn build`) and pass criteria (0 errors, 0 warnings).
