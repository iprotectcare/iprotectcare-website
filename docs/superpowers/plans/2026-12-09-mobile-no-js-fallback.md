# Page Works Without JavaScript — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Homepage content and hero video work even when the page's script never runs.

**Architecture:** Progressive enhancement. Server HTML renders everything visible; `Reveal` hides below-the-fold blocks only after mount; hero entrance becomes CSS; video autoplays natively; the inline intro script carries its own failsafe.

**Tech Stack:** Next.js 15 / React 19, motion 13, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-09-mobile-no-js-fallback-design.md`

## Global Constraints

- Reveal motion unchanged for working browsers: opacity 0→1, 16px rise, 500ms, ease `[0.25, 0.1, 0.25, 1]`, once, viewport margin `0px 0px -10% 0px`.
- Reduced motion: no movement, content visible immediately.

## Review Focus

- Page opened at an anchor (`/#book`): blocks above the viewport must stay visible, not fade in from hidden. Covered by Reveal arming only when `top > innerHeight`.
- Blocks already on screen at load must not flash out and back in. Covered by the same rule.
- Brand intro started but the script never takes over: scrolling and header logo must return. Task 2 test.
- Reduced-motion users with autoplay: video must still end up paused. Existing hero e2e test.
- Carousel / form inside a `Reveal` must not remount when it arms. Keep one `motion.div` element throughout (never swap element types).

---

### Task 1: Content visible without JavaScript

**Files:**
- Modify: `src/components/ui/Reveal.tsx`, `src/components/sections/Hero.tsx`, `src/app/globals.css`
- Test: `tests/e2e/no-js.spec.ts` (create)

- [ ] **Step 1: Failing test** `no-js.spec.ts`, context `javaScriptEnabled: false`, `page.goto("/")`:
  - `main` has 0 elements with computed `opacity === "0"`
  - `video[aria-label*="repair"]` has attribute `autoplay`
  - the `h1` is visible
- [ ] **Step 2:** `npx playwright test tests/e2e/no-js.spec.ts` → FAIL (opacity-0 count > 0, no autoplay).
- [ ] **Step 3:** `Reveal`: one `motion.div` with `initial={false}`; `armed` state set in `useLayoutEffect` when not reduced and `ref.current.getBoundingClientRect().top > innerHeight`; `useInView(ref, { once: true, margin })`; `animate` is hidden (`{opacity:0,y:16}`, `duration: 0`) while `armed && !inView`, else visible with the standard transition.
- [ ] **Step 4:** Hero: drop Motion `initial`/`animate` on h1, p, buttons, trust strip; add class `hero-enter` with `animationDelay` 0 / 80ms / 160ms / 280ms. CSS `@keyframes hero-enter` from `opacity:0; translateY(16px)`, 500ms, same ease, `both` fill. Add `autoPlay` to the hero `<video>`.
- [ ] **Step 5:** Re-run → PASS; full `npx playwright test` green.

### Task 2: Intro failsafe in the inline script

**Files:**
- Modify: `src/app/layout.tsx:15` (`introInit`)
- Test: `tests/e2e/no-js.spec.ts`

- [ ] **Step 1: Failing test:** JS enabled, block `**/_next/static/chunks/**` with `route.abort()`, clear `introSeen`; after `page.waitForTimeout(15000)`, `html` has no `data-intro` attribute.
- [ ] **Step 2:** Run → FAIL.
- [ ] **Step 3:** In `introInit`, after setting `data-intro`, `setTimeout(function(){delete document.documentElement.dataset.intro},14000)`.
- [ ] **Step 4:** Run → PASS; `tsc`, `lint`, `vitest`, `build`, full Playwright green. Commit.
