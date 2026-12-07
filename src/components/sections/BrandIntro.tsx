"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion/react";

/** Fired on window when the intro has handed over to the header logo. */
export const INTRO_DONE_EVENT = "brand-intro-done";

/**
 * Where the header logo's lockup sits inside the 1280×720 intro frame — the
 * same crop logo-loop.mp4 was cut with (ffmpeg crop=1104:288:96:112).
 */
const LOCKUP = { x: 96 / 1280, y: 112 / 720, w: 1104 / 1280, h: 288 / 720 };
const MAX_WAIT_MS = 11_000;

/**
 * Homepage brand intro: the brand animation plays over the page, then the
 * lockup glides into the header logo spot while the white backdrop fades to
 * reveal the hero. Only shown when the pre-paint script in layout.tsx set
 * html[data-intro] (homepage, once per tab session, not for reduced motion).
 * Any click, key, scroll or touch skips straight to the glide.
 */
export function BrandIntro() {
  const backdropRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.intro !== "play") {
      setGone(true);
      return;
    }
    const video = videoRef.current;
    const backdrop = backdropRef.current;
    if (!video || !backdrop) return;

    let finished = false;
    const finish = async () => {
      if (finished) return;
      finished = true;
      cleanup();
      video.pause();

      const logo = document.querySelector<HTMLElement>("[data-site-logo]");
      const v = video.getBoundingClientRect();
      if (logo && v.width > 0) {
        const l = logo.getBoundingClientRect();
        const k = l.width / (LOCKUP.w * v.width);
        const radius = 8 / k; // header logo is rounded-lg
        await Promise.all([
          animate(
            video,
            {
              x: l.left - v.left - k * LOCKUP.x * v.width,
              y: l.top - v.top - k * LOCKUP.y * v.height,
              scale: k,
              clipPath: `inset(${LOCKUP.y * 100}% ${(1 - LOCKUP.x - LOCKUP.w) * 100}% ${
                (1 - LOCKUP.y - LOCKUP.h) * 100
              }% ${LOCKUP.x * 100}% round ${radius}px)`,
            },
            { duration: 0.9, ease: [0.65, 0, 0.35, 1] },
          ),
          animate(backdrop, { opacity: 0 }, { duration: 0.6, delay: 0.25 }),
        ]);
      }
      delete root.dataset.intro;
      window.dispatchEvent(new Event(INTRO_DONE_EVENT));
      setGone(true);
    };

    const skip = () => void finish();
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    events.forEach((e) => window.addEventListener(e, skip, { passive: true }));
    video.addEventListener("ended", skip);
    const timer = window.setTimeout(skip, MAX_WAIT_MS);
    function cleanup() {
      events.forEach((e) => window.removeEventListener(e, skip));
      video?.removeEventListener("ended", skip);
      window.clearTimeout(timer);
    }

    video.play().catch(skip);
    return cleanup;
  }, []);

  if (gone) return null;

  return (
    <div className="brand-intro fixed inset-0 z-[70] grid place-items-center" aria-hidden>
      <div ref={backdropRef} className="absolute inset-0 bg-[#f5f5f5]" />
      <video
        ref={videoRef}
        className="relative aspect-video w-full max-w-[1100px] origin-top-left"
        // feather the frame edges (outside the lockup crop) so the video's
        // off-white never shows as a box against the backdrop
        style={{
          maskImage:
            "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent), linear-gradient(to bottom, transparent, #000 8%, #000 92%, transparent)",
          maskComposite: "intersect",
        }}
        src="/videos/brand-intro.mp4"
        muted
        playsInline
        preload="auto"
      />
    </div>
  );
}
