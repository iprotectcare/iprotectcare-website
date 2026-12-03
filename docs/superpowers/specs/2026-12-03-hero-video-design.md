# Hero repair video + new brand banner — design

Date: 2026-12-03 · Size: small change

## Intent

Make visitors trust iProtectCare's repair skill the moment they land, by
showing the owner's 15-second cinematic macro repair ad
(`public/Cinematic-macro-product-ad-15-seconds.mp4`) silently in the
homepage hero. Swap the brand banner under the hero for the owner's new
white banner (`public/images/white-banner-image.png`).

## Goals

- The ad plays muted, looping and inline (iPhone-safe) in the hero.
- The repair detail stays clearly visible — no tint over the footage.
- The headline stays on two lines on desktop.
- The brand banner under the hero shows the new white banner image.

## Non-goals

- No sound, play button or full-screen ad section.
- No change to the other homepage sections or to device pages.
- The other new images in `public/images/` (`Clean-flat-brand-logo-…`,
  `Recreate-the-reference-…`) are not used here.

## Anti-goals

- A hero that makes phone visitors download ~9 MB before the page feels
  ready.
- Motion for visitors who asked their OS for reduced motion.

## Approaches considered

- **A. Video in a rounded card in place of the device image** — repair
  detail fully visible, works in light and dark themes. **Chosen** by the
  owner after seeing A and B live.
- B. Full-bleed background video behind the headline with a dark tint —
  strongest first impression but the tint hides the detail, and it forces
  the hero dark. Previewed and not chosen.
- C. Keep the device image and add a video strip below the hero — mostly
  seen after scrolling. Not previewed.

## Decided

- Option A layout; the hero's existing scroll drift/fade carries over to
  the video card.
- Headline on two lines: the hero grid returns to its original column
  ratio (`1.1fr / 0.9fr`); the video card fills the narrower column at a
  landscape 16:10 crop.
- Banner: `BrandBanner` points at `white-banner-image.png`
  (2688×1520, same ~16:9 shape as the old banner); alt text unchanged.

## Builder's calls (stated, not yet confirmed by the owner)

- **Compression:** re-encode with ffmpeg (installed via Homebrew on the
  dev machine) to a muted H.264 MP4 at 1280×720, target ≈2–3 MB, audio
  stripped, `faststart` so it begins playing before fully downloaded.
  Committed as `public/videos/hero-repair.mp4`; the 8.8 MB original is not
  committed.
- **Poster:** a still frame from the ad exported as
  `public/videos/hero-repair-poster.jpg`, shown until the video plays.
- **Reduced motion:** visitors with reduced motion get the poster only;
  the video does not autoplay.
- **Accessibility:** the video is decorative-plus-label
  (`aria-label` describing the close-up repair); no controls.
- **Phones:** video stays below the text and buttons (current A order).
- **Tests:** unit suite unchanged; e2e smoke check that the hero video
  element is present with `muted`, `loop`, `playsinline`.
