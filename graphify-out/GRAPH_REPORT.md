# Graph Report - iprotectcare-website  (2026-12-03)

## Corpus Check
- 94 files · ~30,040 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 403 nodes · 925 edges · 25 communities (19 shown, 6 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cf9ce0a3`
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
- Button.tsx
- content.test.ts
- 1. What Apple actually does (observed, not guessed)
- dependencies
- react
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

## God Nodes (most connected - your core abstractions)
1. `Section()` - 35 edges
2. `SectionHeading()` - 33 edges
3. `Reveal()` - 30 edges
4. `next` - 25 edges
5. `business` - 23 edges
6. `Button()` - 19 edges
7. `react` - 18 edges
8. `Icon()` - 17 edges
9. `Home()` - 16 edges
10. `compilerOptions` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Self-Review (done)` --references--> `Booking`  [INFERRED]
  docs/superpowers/plans/2026-09-05-iprotectcare-website.md → src/lib/schema.ts
- `Task 11: Device page template + static pages` --references--> `generateStaticParams()`  [INFERRED]
  docs/superpowers/plans/2026-09-05-iprotectcare-website.md → src/app/[device]/page.tsx
- `Self-Review (done)` --references--> `Repair`  [INFERRED]
  docs/superpowers/plans/2026-09-05-iprotectcare-website.md → src/content/devices/types.ts
- `Self-Review (done)` --references--> `Device`  [INFERRED]
  docs/superpowers/plans/2026-09-05-iprotectcare-website.md → src/content/devices/types.ts
- `generateMetadata()` --calls--> `getDevice()`  [EXTRACTED]
  src/app/[device]/page.tsx → src/content/devices/index.ts

## Import Cycles
- None detected.

## Communities (25 total, 6 thin omitted)

### Community 0 - "Section"
Cohesion: 0.11
Nodes (48): AboutPage(), metadata, BookPage(), metadata, ContactPage(), metadata, DevicePage(), dynamicParams (+40 more)

### Community 1 - "next"
Cohesion: 0.11
Nodes (18): nextConfig, next, metadata, RootLayout(), metadata, metadata, Footer(), Header() (+10 more)

### Community 2 - "BookRepairForm.tsx"
Cohesion: 0.11
Nodes (24): vitest@^5.0.0, vitest, zod, POST(), requestSchema, formSchema, FormValues, Phase (+16 more)

### Community 3 - "iProtectCare Website — Design Spec"
Cohesion: 0.07
Nodes (28): 10. Performance, 11. Accessibility, 12. Testing, 13. Deployment, 14. Open items before launch, 1. Purpose, 2. Business details, 3. Decisions taken (+20 more)

### Community 4 - "package.json"
Cohesion: 0.11
Nodes (24): devDependencies, eslint@^9, eslint-config-next@15.5.25, @eslint/eslintrc@^3, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^24.13.3, @types/react@^19 (+16 more)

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

### Community 10 - "Button.tsx"
Cohesion: 0.16
Nodes (11): AnchorProps, CommonProps, NativeProps, Size, sizes, Variant, variants, flags (+3 more)

### Community 11 - "content.test.ts"
Cohesion: 0.23
Nodes (7): FaqPage(), metadata, generalFaq, steps, commonRepairs, sixPromises, faqJsonLd()

### Community 12 - "1. What Apple actually does (observed, not guessed)"
Cohesion: 0.17
Nodes (11): 1.1 A scroll-position engine, not CSS scroll-timeline, 1.2 Viewport-relative keyframes declared in markup, 1.3 Section-scoped animation groups, 1.4 Video as the animation medium, image as the fallback, 1.5 Sticky is used sparingly, 1.6 Transforms only, with will-change and reduced-motion, 1.7 Responsive asset ladder, 1. What Apple actually does (observed, not guessed) (+3 more)

### Community 13 - "dependencies"
Cohesion: 0.18
Nodes (11): dependencies, geist@^1.7.2, @hookform/resolvers@^5.9.1, next@15.5.25, react-dom@19.1.0, react-hook-form@^7.87.0, zod@^3.25.76, geist (+3 more)

### Community 14 - "react"
Cohesion: 0.27
Nodes (8): embla-carousel-autoplay@^8.6.0, embla-carousel-react@^8.6.0, motion@^13.2.0, react@19.1.0, embla-carousel-autoplay, embla-carousel-react, motion, react

### Community 15 - "google-reviews.ts"
Cohesion: 0.29
Nodes (6): getGoogleReviews(), GoogleReview, GoogleReviewData, PlacesResponse, previewData, apiResponse

### Community 16 - "eslint.config.mjs"
Cohesion: 0.29
Nodes (4): compat, __dirname, eslintConfig, __filename

### Community 17 - "scripts"
Cohesion: 0.29
Nodes (7): scripts, build, dev, lint, start, test, test:e2e

### Community 19 - "design-assets"
Cohesion: 0.50
Nodes (3): design-assets, Layout, Usage rules

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Section`, `BookRepairForm.tsx`, `package.json`, `Button.tsx`, `content.test.ts`, `dependencies`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `Section` be split into smaller, more focused modules?**
  _Cohesion score 0.11424100156494522 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Section`, `next`, `BookRepairForm.tsx`, `package.json`, `Button.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.11463414634146342 - nodes in this community are weakly interconnected._
- **Should `BookRepairForm.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._
- **Should `iProtectCare Website — Design Spec` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.1076923076923077 - nodes in this community are weakly interconnected._