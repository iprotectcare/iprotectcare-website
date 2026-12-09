"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

const EASE = [0.25, 0.1, 0.25, 1] as const;

/**
 * Scroll reveal (spec §6): opacity 0→1 with a 16px rise, ~500ms ease-out,
 * fires once and never replays on scroll-back. Under prefers-reduced-motion
 * content renders instantly with no movement.
 *
 * Progressive enhancement: the server HTML is fully visible. Only once this
 * script is running does a block that starts below the fold hide itself and
 * wait to fade in, so a script that never runs can't leave the page blank.
 * Blocks on screen (or already scrolled past) at load stay put.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [armed, setArmed] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (el && !reduced && el.getBoundingClientRect().top > window.innerHeight) setArmed(true);
  }, [reduced]);

  const hidden = armed && !inView;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={hidden ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
      transition={hidden ? { duration: 0 } : { duration: 0.5, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Stagger helper: children delayed 60ms apart (spec §6). */
export function RevealGroup({
  children,
  className = "",
  step = 0.06,
}: {
  children: ReactNode[];
  className?: string;
  step?: number;
}) {
  return (
    <div className={className}>
      {children.map((child, i) => (
        <Reveal key={i} delay={i * step}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}
