# Graph Report - iprotectcare-website  (2026-12-14)

## Corpus Check
- 107 files · ~34,463 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 453 nodes · 997 edges · 31 communities (21 shown, 10 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 13 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f1fcf0dd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Section
- next
- BookRepairForm.tsx
- iProtectCare Website — Design Spec
- package.json
- iProtectCare Website
- setup-google-reviews.sh
- File Structure
- compilerOptions
- index.ts
- react
- vite-tsconfig-paths
- 1. What Apple actually does (observed, not guessed)
- dependencies
- @playwright/test
- google-reviews.ts
- eslint.config.mjs
- scripts
- @playwright/test
- design-assets
- CLAUDE.md
- 2026-09-03.md
- 2026-09-04.md
- 2026-09-05.md
- postcss.config.mjs
- Hero repair video + new brand banner — design
- Review Focus
- Page works even when JavaScript fails — design (small change)
- 2026-12-07.md
- Page Works Without JavaScript — Implementation Plan
- 2026-12-09.md

## God Nodes (most connected - your core abstractions)
1. `Section()` - 36 edges
2. `SectionHeading()` - 34 edges
3. `Reveal()` - 30 edges
4. `business` - 25 edges
5. `next` - 23 edges
6. `Button()` - 21 edges
7. `react` - 20 edges
8. `Icon()` - 18 edges
9. `Home()` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Task 1: Content visible without JavaScript` --references--> `Reveal()`  [INFERRED]
  docs/superpowers/plans/2026-12-09-mobile-no-js-fallback.md → src/components/ui/Reveal.tsx
- `Self-Review (done)` --references--> `Booking`  [INFERRED]
  docs/superpowers/plans/2026-09-05-iprotectcare-website.md → src/lib/schema.ts
- `Self-Review (done)` --references--> `Device`  [INFERRED]
  docs/superpowers/plans/2026-09-05-iprotectcare-website.md → src/content/devices/types.ts
- `Self-Review (done)` --references--> `Repair`  [INFERRED]
  docs/superpowers/plans/2026-09-05-iprotectcare-website.md → src/content/devices/types.ts
- `2026-12-03` --references--> `Button()`  [INFERRED]
  history/2026-12-03.md → src/components/ui/Button.tsx

## Import Cycles
- None detected.

## Communities (31 total, 10 thin omitted)

### Community 0 - "Section"
Cohesion: 0.09
Nodes (57): 2026-12-03, AboutPage(), metadata, BookPage(), metadata, ContactPage(), metadata, DevicePage() (+49 more)

### Community 1 - "next"
Cohesion: 0.10
Nodes (22): nextConfig, next, vitest, metadata, RootLayout(), metadata, sitemap(), metadata (+14 more)

### Community 2 - "BookRepairForm.tsx"
Cohesion: 0.12
Nodes (22): zod, POST(), requestSchema, formSchema, FormValues, Phase, Field(), inputClass (+14 more)

### Community 3 - "iProtectCare Website — Design Spec"
Cohesion: 0.07
Nodes (28): 10. Performance, 11. Accessibility, 12. Testing, 13. Deployment, 14. Open items before launch, 1. Purpose, 2. Business details, 3. Decisions taken (+20 more)

### Community 4 - "package.json"
Cohesion: 0.13
Nodes (21): devDependencies, eslint@^9, eslint-config-next@15.5.25, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^24.13.3, @types/react@^19, @types/react-dom@^19 (+13 more)

### Community 5 - "iProtectCare Website"
Cohesion: 0.08
Nodes (21): 1. `NEXT_PUBLIC_WHATSAPP_NUMBER`, 2. `SHEETS_SHARED_SECRET`, 3. `SHEETS_WEBHOOK_URL`, 4 & 5. `GOOGLE_PLACE_ID` and `GOOGLE_PLACES_API_KEY`, Environment variable guide, Final check, Where the values go, ☐ 1. `NEXT_PUBLIC_WHATSAPP_NUMBER` — 1 minute (+13 more)

### Community 6 - "setup-google-reviews.sh"
Cohesion: 0.23
Nodes (20): ask(), ask_required(), ask_secret(), ask_secret_required(), banner(), _clear(), confirm(), _existing() (+12 more)

### Community 7 - "File Structure"
Cohesion: 0.11
Nodes (18): File Structure, Global Constraints, iProtectCare Website Implementation Plan, Task 10: BookRepairForm + /book page, Task 11: Device page template + static pages, Task 12: SEO + structured data, Task 13: Playwright e2e, Task 14: Polish + verification (+10 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 9 - "index.ts"
Cohesion: 0.29
Nodes (9): Self-Review (done), ipad, iphone, macbook, Device, DeviceFaq, DeviceImage, Repair (+1 more)

### Community 10 - "react"
Cohesion: 0.11
Nodes (20): embla-carousel-autoplay@^8.6.0, embla-carousel-react@^8.6.0, embla-carousel-autoplay, embla-carousel-react, motion, react, INTRO_DONE_EVENT, LOCKUP (+12 more)

### Community 12 - "1. What Apple actually does (observed, not guessed)"
Cohesion: 0.17
Nodes (11): 1.1 A scroll-position engine, not CSS scroll-timeline, 1.2 Viewport-relative keyframes declared in markup, 1.3 Section-scoped animation groups, 1.4 Video as the animation medium, image as the fallback, 1.5 Sticky is used sparingly, 1.6 Transforms only, with will-change and reduced-motion, 1.7 Responsive asset ladder, 1. What Apple actually does (observed, not guessed) (+3 more)

### Community 13 - "dependencies"
Cohesion: 0.15
Nodes (13): dependencies, geist@^1.7.2, @hookform/resolvers@^5.9.1, motion@^13.2.0, next@15.5.25, react@19.1.0, react-dom@19.1.0, react-hook-form@^7.87.0 (+5 more)

### Community 15 - "google-reviews.ts"
Cohesion: 0.29
Nodes (5): GoogleReview, GoogleReviewData, PlacesResponse, previewData, apiResponse

### Community 16 - "eslint.config.mjs"
Cohesion: 0.22
Nodes (6): compat, __dirname, eslintConfig, __filename, @eslint/eslintrc@^3, @eslint/eslintrc

### Community 17 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:e2e

### Community 19 - "design-assets"
Cohesion: 0.50
Nodes (3): design-assets, Layout, Usage rules

### Community 25 - "Hero repair video + new brand banner — design"
Cohesion: 0.22
Nodes (8): Anti-goals, Approaches considered, Builder's calls (stated, not yet confirmed by the owner), Decided, Goals, Hero repair video + new brand banner — design, Intent, Non-goals

### Community 26 - "Review Focus"
Cohesion: 0.29
Nodes (6): Global Constraints, Hero Repair Video + White Banner Implementation Plan, Review Focus, Task 1: Compressed video + poster, Task 2: Hero option A, Task 3: White banner

### Community 27 - "Page works even when JavaScript fails — design (small change)"
Cohesion: 0.29
Nodes (6): Approaches, Design, Goals, Intent, Non-goals, Page works even when JavaScript fails — design (small change)

### Community 29 - "Page Works Without JavaScript — Implementation Plan"
Cohesion: 0.33
Nodes (5): Global Constraints, Page Works Without JavaScript — Implementation Plan, Review Focus, Task 1: Content visible without JavaScript, Task 2: Intro failsafe in the inline script

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Section`, `BookRepairForm.tsx`, `package.json`, `react`, `dependencies`?**
  _High betweenness centrality (0.096) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Reveal()` (e.g. with `Task 1: Content visible without JavaScript` and `2026-12-03`) actually correct?**
  _`Reveal()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `Section` be split into smaller, more focused modules?**
  _Cohesion score 0.08851540616246499 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Section`, `next`, `BookRepairForm.tsx`, `package.json`, `dependencies`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.09620721554116558 - nodes in this community are weakly interconnected._
- **Should `BookRepairForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11553030303030302 - nodes in this community are weakly interconnected._
- **Should `iProtectCare Website — Design Spec` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._