# Graph Report - Portafolio  (2026-12-06)

## Corpus Check
- 66 files · ~25,783 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 370 nodes · 727 edges · 21 communities (19 shown, 2 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 6 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4ab80395`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- devDependencies
- react
- projects/types.ts
- layout.tsx
- compilerOptions
- TechIcon.tsx
- 🏛️ The Five SOLID Principles in React & TypeScript
- with
- scripts
- updates
- postcss.config.mjs
- steps
- Engineering Guidelines & AI Agent Rules (`AGENTS.md`)
- Juan Camilo López Espitia — Engineering Portfolio
- portfolio.ts
- package.json
- dependencies
- eslint.config.mjs
- author
- repository
- @types/react-dom@^19.3.0

## God Nodes (most connected - your core abstractions)
1. `react` - 36 edges
2. `useLanguage()` - 30 edges
3. `lucide-react` - 19 edges
4. `compilerOptions` - 16 edges
5. `SectionHeader()` - 13 edges
6. `Home()` - 12 edges
7. `TechIcon()` - 12 edges
8. `PORTFOLIO_DATA` - 12 edges
9. `Language` - 12 edges
10. `next` - 11 edges

## Surprising Connections (you probably didn't know these)
- `💡 Refactoring Recipe` --references--> `ProjectPreviewProps`  [INFERRED]
  .github/skills/solid-principles/SKILL.md → src/components/projects/types.ts
- `💡 Refactoring Recipe` --references--> `useLanguage()`  [INFERRED]
  .github/skills/solid-principles/SKILL.md → src/context/LanguageContext.tsx
- `🚩 Anti-Patterns (Smells)` --references--> `PersonalProject`  [INFERRED]
  .github/skills/solid-principles/SKILL.md → src/data/types.ts
- `Home()` --calls--> `FeaturedProjects()`  [EXTRACTED]
  src/app/page.tsx → src/components/FeaturedProjects.tsx
- `robots()` --calls--> `getAbsoluteUrl()`  [EXTRACTED]
  src/app/robots.ts → src/config/site.ts

## Import Cycles
- None detected.

## Communities (21 total, 2 thin omitted)

### Community 0 - "devDependencies"
Cohesion: 0.15
Nodes (13): devDependencies, tailwindcss@^4.3.5, @tailwindcss/postcss@^4.3.5, @types/canvas-confetti@^1.9.0, @types/node@^26.6.11, @types/react@^19.3.3, typescript@^6.0.3, tailwindcss (+5 more)

### Community 1 - "react"
Cohesion: 0.11
Nodes (33): lucide-react, react, ErrorPage(), NotFound(), Home(), ContactSection(), EducationSection(), ExperienceTimeline() (+25 more)

### Community 2 - "projects/types.ts"
Cohesion: 0.17
Nodes (17): FeaturedProjects(), KomTrainerPreview(), MultimodalRagPreview(), PolyvaPreview(), PreviewDetailRow, PreviewMetricBox, ProjectPreviewWidget(), ProjectPreviewWidgetProps (+9 more)

### Community 3 - "layout.tsx"
Cohesion: 0.08
Nodes (22): contentSecurityPolicy, nextConfig, securityHeaders, next, contentType, size, geistMono, geistSans (+14 more)

### Community 4 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 5 - "TechIcon.tsx"
Cohesion: 0.21
Nodes (11): ExperienceCard(), ProjectExperienceItem(), ICON_MATCHER_RULES, IconDefinition, IconMatcherRule, TECH_ICONS, ProjectTechStackProps, TechIcon() (+3 more)

### Community 6 - "🏛️ The Five SOLID Principles in React & TypeScript"
Cohesion: 0.08
Nodes (24): 1. S — Single Responsibility Principle (SRP), 2. O — Open/Closed Principle (OCP), 3. L — Liskov Substitution Principle (LSP), 4. I — Interface Segregation Principle (ISP), 5. D — Dependency Inversion Principle (DIP), 🚩 Anti-Patterns (Smells), 🚩 Anti-Patterns (Smells), 🚩 Anti-Patterns (Smells) (+16 more)

### Community 7 - "with"
Cohesion: 0.08
Nodes (24): jobs, update-dependencies, name, on, schedule, workflow_dispatch, permissions, contents (+16 more)

### Community 8 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, typecheck, update:deps

### Community 9 - "updates"
Cohesion: 0.10
Nodes (20): patterns, prefix, patterns, all-dependencies, github-actions, dependency-name, versions, day (+12 more)

### Community 11 - "steps"
Cohesion: 0.11
Nodes (18): jobs, quality, name, on, pull_request, push, permissions, contents (+10 more)

### Community 12 - "Engineering Guidelines & AI Agent Rules (`AGENTS.md`)"
Cohesion: 0.13
Nodes (14): 1.1 Conventional Commits Specification, 1.2 Linear, Atomic & Curated Git History, 1. Repository Hygiene & Commit Standards (MANDATORY), 2. Primary Execution Environment & Workflow, 3. Technology Stack & Architecture, 4. Directory Structure & Responsibilities, 5. Common Modification Guides, 6. Production Domain & Environment Variables (+6 more)

### Community 13 - "Juan Camilo López Espitia — Engineering Portfolio"
Cohesion: 0.17
Nodes (11): 📬 Contact, 📐 Engineering & Commit Standards, 🚀 Getting Started, Juan Camilo López Espitia — Engineering Portfolio, ⚡ Key Highlights, Local Development, Prerequisites, Project Knowledge Graph (+3 more)

### Community 14 - "portfolio.ts"
Cohesion: 0.12
Nodes (28): ExperienceCardProps, ProjectExperienceItemProps, ProjectActionsProps, ProjectCardProps, ProjectFeaturesProps, LanguageContextType, EXPERIENCES_DATA, EDUCATION_DATA (+20 more)

### Community 15 - "package.json"
Cohesion: 0.20
Nodes (9): description, engines, node, homepage, keywords, license, name, packageManager (+1 more)

### Community 16 - "dependencies"
Cohesion: 0.25
Nodes (8): dependencies, canvas-confetti@^1.9.4, lucide-react@^1.87.0, next@^16.5.0, react@^19.3.1, react-dom@^19.3.1, canvas-confetti, react-dom

### Community 17 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10.16.0, eslint-config-next@^16.5.0, eslint, eslint-config-next

### Community 18 - "author"
Cohesion: 0.50
Nodes (4): author, email, name, url

### Community 19 - "repository"
Cohesion: 0.67
Nodes (3): repository, type, url

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `projects/types.ts`, `layout.tsx`, `TechIcon.tsx`, `package.json`, `dependencies`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.10983606557377049 - nodes in this community are weakly interconnected._
- **Why does `next` connect `layout.tsx` to `dependencies`, `react`, `package.json`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `layout.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08108108108108109 - nodes in this community are weakly interconnected._
- **Why does `useLanguage()` connect `react` to `projects/types.ts`, `🏛️ The Five SOLID Principles in React & TypeScript`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `🏛️ The Five SOLID Principles in React & TypeScript` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._