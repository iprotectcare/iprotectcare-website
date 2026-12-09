# Page works even when JavaScript fails — design (small change)

**Date:** 2026-12-09 · **Approved by owner:** 2026-12-09 ("yes, go ahead with the fix")

## Intent

On the owner's iPhone (iOS 18, Low Power Mode off) the live homepage shows the
hero video as a still frame and the sections below are blank. Loading the page
in WebKit with JavaScript disabled reproduces this exactly: 32 blocks stay at
`opacity: 0` and the hero video never starts. The page's script is not running
(or crashes) on that phone. Root cause is still being captured via Safari Web
Inspector; this change makes the page correct regardless of the cause.

## Goals

- Content is visible without JavaScript: no section can be left blank by a
  script that never runs.
- The hero video starts by itself (`autoPlay`), without waiting for the script.
- If the brand intro starts but the script never takes over, the page still
  scrolls and the header logo shows.
- Working phones keep the same fade-in animations.

## Non-goals

- Fixing the underlying iPhone error (follow-up once the console error is known).
- Search Console / indexing work (separate task).

## Approaches

- **A — progressive enhancement (picked).** Server HTML is fully visible; the
  script hides below-the-fold blocks only after it is running, then fades them in.
- **B — find and fix only the iPhone error.** Leaves every future script failure
  able to blank the page. Kept as the follow-up, not instead of A.

## Design

- `Reveal`: render visible (`initial={false}`). After mount, if the block is
  below the viewport, hide it instantly and fade it in on scroll (same 16px
  rise, 500ms, once). Blocks already on screen at load stay put.
- Hero headline, promise, buttons and trust strip: replace the Motion
  `initial` opacity-0 entrance with a CSS keyframe fade-up, which needs no JS.
  The existing reduced-motion CSS rule already neutralises it.
- Hero `<video>`: add `autoPlay`; keep the effect that pauses it under
  reduced motion.
- `introInit` inline script: also schedule removal of `data-intro` after 14s,
  matching the existing CSS failsafe, so scrolling and the header logo come back.
- Test: Playwright homepage with JavaScript disabled: no element with computed
  `opacity: 0` inside `main`, hero video has `autoplay`.
