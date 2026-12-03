# Hero Repair Video + White Banner Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Play a compressed, silent copy of the owner's macro repair ad in the homepage hero (option A) and swap the brand banner for the new white banner.

**Architecture:** ffmpeg produces a muted, faststart MP4 and a poster JPG in `public/videos/`. `Hero.tsx` renders a `<video>` in the right-hand card (poster-only under reduced motion); `BrandBanner.tsx` points at the new image.

**Tech Stack:** Next.js 15, React 19, motion, Tailwind 4, Playwright, ffmpeg 9.1.

**Spec:** `docs/superpowers/specs/2026-12-03-hero-video-design.md`

## Global Constraints

- Video: H.264 MP4, 1280×720, no audio track, `+faststart`, target ≈2–3 MB.
- Output paths: `public/videos/hero-repair.mp4`, `public/videos/hero-repair-poster.jpg`.
- The 8.8 MB original `public/Cinematic-macro-product-ad-15-seconds.mp4` is not committed.
- Hero grid keeps its original ratio `md:grid-cols-[1.1fr_0.9fr]` (headline on two lines at 1440 px).
- Video attributes: `muted`, `loop`, `playsInline`, `autoPlay` unless reduced motion; `poster` always set.
- Banner image: `/images/white-banner-image.png`, 2688×1520.

## Review Focus

- Reduced motion: no video autoplay; the poster still shows (covered in Task 2 e2e).
- iPhone Safari: autoplay needs `muted` + `playsInline` as real attributes (Task 2 e2e asserts them).
- Dark theme: white banner and video card must not look broken on the dark surface (Task 3 visual check).
- Phone width: video card below the CTAs, no horizontal scroll (Task 2 visual check at 390 px).
- Slow networks: poster shows before video data arrives (`preload="metadata"`, poster set).

---

### Task 1: Compressed video + poster

**Files:**
- Create: `public/videos/hero-repair.mp4`, `public/videos/hero-repair-poster.jpg`
- Modify: `.gitignore` (ignore `public/Cinematic-macro-product-ad-15-seconds.mp4`)

**Interfaces:**
- Produces: `/videos/hero-repair.mp4`, `/videos/hero-repair-poster.jpg`

- [ ] **Step 1:** Encode: `ffmpeg -i public/Cinematic-macro-product-ad-15-seconds.mp4 -an -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart public/videos/hero-repair.mp4`; raise/lower CRF until size is 2–3 MB without visible banding.
- [ ] **Step 2:** Poster at a strong frame (~1 s): `ffmpeg -ss 1 -i public/videos/hero-repair.mp4 -frames:v 1 -q:v 3 public/videos/hero-repair-poster.jpg`.
- [ ] **Step 3:** Verify: `ffprobe` shows one video stream, zero audio streams, 1280×720, ~15 s.

### Task 2: Hero option A

**Files:**
- Modify: `src/components/sections/Hero.tsx` (device-image block → video card)
- Test: `tests/e2e/theme.spec.ts`, new `tests/e2e/hero.spec.ts`

**Interfaces:**
- Consumes: Task 1 paths.

- [ ] **Step 1: Write failing e2e `tests/e2e/hero.spec.ts`:** `hero video is silent, looping and inline` — locator `video[aria-label*="repair"]` has attributes `muted`, `loop`, `playsinline`, `poster="/videos/hero-repair-poster.jpg"`, src ends with `/videos/hero-repair.mp4`.
- [ ] **Step 2:** In `theme.spec.ts` reduced-motion test, assert the hero video does not have the `autoplay` attribute and has the poster.
- [ ] **Step 3:** Implement: replace the `<Image>` card with a `rounded-3xl border border-hairline bg-black` card holding the `<video>` (`aspect-[16/10] w-full object-cover`, `preload="metadata"`, `aria-label="Close-up of a technician repairing an Apple logic board"`); keep the existing `y`/`opacity` motion style; keep grid `1.1fr_0.9fr`; drop the unused `next/image` import.
- [ ] **Step 4:** Stop the dev server; run `npm run test:e2e -- hero theme` → PASS. Screenshot 1440 px (headline two lines) and 390 px.
- [ ] **Step 5:** Commit Task 1 + Task 2 together.

### Task 3: White banner

**Files:**
- Modify: `src/components/sections/BrandBanner.tsx`

- [ ] **Step 1:** `src="/images/white-banner-image.png"`, `width={2688}`, `height={1520}`; update the doc comment path.
- [ ] **Step 2:** `npm run build` succeeds; screenshot the banner in light and dark themes.
- [ ] **Step 3:** Full `npx vitest run` + `npm run test:e2e` pass; `graphify update .`; worklog; commit.
