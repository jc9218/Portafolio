---
trigger: glob
globs: "src/app/**/*.tsx, src/components/**/*.tsx, src/hooks/**/*.ts, src/context/**/*.tsx, src/app/globals.css"
description: "Next.js 16 App Router, React 19, Tailwind CSS v4, SOLID UI, i18n, and seasonal theming conventions."
---

# Frontend & UI Conventions

## Server vs. Client Components
- Default to React Server Components; add `"use client"` only when hooks, browser APIs, or interactive state are required.
- Keep `src/app/layout.tsx` and `src/app/page.tsx` as Server Components.
- Guard browser-only APIs (`window`, `document`, `localStorage`, `navigator.clipboard`) and use `useSyncExternalStore` for SSR-safe client reads (see `src/hooks/useSeasonalPalette.ts`).
- Lazy-load optional browser effects such as `canvas-confetti` via dynamic `import()` (see `src/hooks/useClipboard.ts`).

## Internationalization & Content
- Never hardcode profile/resume copy inside components; import typed data from `PORTFOLIO_DATA` (`@/data/portfolio`).
- Read active locale via `useLanguage()` from `@/context/LanguageContext` (`"es" | "en"` persisted in `localStorage` key `portfolio_lang`).
- Maintain 100% `es`/`en` parity in UI labels, `error.tsx`, `not-found.tsx`, and `SkipLink.tsx`.

## Styling, Themes & Accessibility
- Use Tailwind CSS v4 (`@import "tailwindcss";` in `src/app/globals.css`) and semantic CSS variables (`--background`, `--surface`, `--surface-elevated`, `--border-subtle`, `--foreground`, `--muted`, `--accent`, `--accent-soft`, `--accent-tint`, `--accent-contrast`, `--text-heading`, `--text-body`) so all seasonal themes (`html[data-season="christmas"|"new-year"|"halloween"|"valentine"]`) stay consistent.
- Preserve `@media (prefers-reduced-motion: reduce)` and `@media print` rules in `src/app/globals.css` and `tabular-nums` for metrics.
- Preserve keyboard accessibility (`SkipLink`, semantic heading hierarchy with `headingId`, `:focus-visible` outlines, `aria-hidden` on decorative SVGs).

## Modular SOLID Component Structure
- Reuse shared primitives in `src/components/ui/` (`SectionHeader`, `TechBadge`, `LanguageSwitcher`, `ThemeSwitcher`, `M3Button`).
- Use `lucide-react` for UI icons, `src/components/Icons.tsx` for social vectors, and `TechIcon` (register new brand SVGs/matchers in `src/components/icons/tech-icons.data.ts`, keeping generic fallback matchers at the bottom).
- Keep fine-grained prop interfaces in `src/components/projects/types.ts` and `src/components/experience/types.ts` (ISP).
- Use semantic M3 error tokens (`--md-error`, `--md-error-container`, `--md-on-error-container`) and never hardcode dark-only zinc/white text on themed surfaces (`error.tsx`, `not-found.tsx`, `SkipLink.tsx`).
