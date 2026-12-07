"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { INTRO_DONE_EVENT } from "@/components/sections/BrandIntro";

/** Start of the clone-hold at the end of logo-loop.mp4 (72 frames @ 24 fps). */
const FINISHED_LOCKUP_AT = 3;

/**
 * Header logo: the build-up of the brand animation (logo-loop.mp4, cropped to
 * the lockup, with a short hold on the finished logo) on loop. While the
 * homepage brand intro runs it stays hidden; when the intro's lockup lands
 * here it picks up from the finished logo so the hand-over is seamless.
 * Its poster is the finished lockup, which is all reduced-motion visitors see.
 */
export function AnimatedLogo() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reduced) {
      video.pause();
      return;
    }
    if (document.documentElement.dataset.intro !== "play") {
      video.play().catch(() => {});
      return;
    }
    const resume = () => {
      video.currentTime = FINISHED_LOCKUP_AT;
      video.play().catch(() => {});
    };
    window.addEventListener(INTRO_DONE_EVENT, resume, { once: true });
    return () => window.removeEventListener(INTRO_DONE_EVENT, resume);
  }, [reduced]);

  return (
    <video
      ref={ref}
      data-site-logo
      aria-hidden // the wrapping home link already carries the business name
      className="h-10 w-auto rounded-lg bg-[#f5f5f5]"
      width={614}
      height={160}
      src="/videos/logo-loop.mp4"
      poster="/videos/logo-poster.jpg"
      muted
      loop
      playsInline
      preload="auto"
    />
  );
}
