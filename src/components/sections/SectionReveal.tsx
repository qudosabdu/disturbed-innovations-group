"use client";

/**
 * SectionReveal
 * Wraps any section and animates children tagged with [data-reveal]
 * (or all direct children if none are tagged) using GSAP ScrollTrigger.
 */

import React, { useEffect, useRef, type PropsWithChildren } from "react";
import { loadGSAP, prefersReducedMotion } from "@/lib/animation";

interface SectionRevealProps extends PropsWithChildren {
  /** Additional class names for the wrapper div */
  className?: string;
  /** How far each element travels from (px). Default 28 */
  y?: number;
  /** Stagger between elements in seconds. Default 0.08 */
  stagger?: number;
  /** ScrollTrigger start string. Default 'top 82%' */
  start?: string;
  /** Animation duration per element (s). Default 0.9 */
  duration?: number;
}

const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  className = "",
  y = 28,
  stagger = 0.08,
  start = "top 82%",
  duration = 0.9,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;

    loadGSAP().then((gsap) => {
      if (!ref.current) return;

      // Prefer explicitly tagged elements; else fall back to direct children
      const tagged = ref.current.querySelectorAll("[data-reveal]");
      const targets =
        tagged.length > 0 ? Array.from(tagged) : Array.from(ref.current.children);

      if (targets.length === 0) return;

      ctx = (gsap as any).context(() => {
        (gsap as any).from(targets, {
          y,
          autoAlpha: 0,
          duration,
          ease: "power3.out",
          stagger,
          scrollTrigger: {
            trigger: ref.current,
            start,
            toggleActions: "play none none reverse",
          },
        });
      }, ref.current);
    });

    return () => ctx?.revert();
  }, [y, stagger, start, duration]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export default SectionReveal;
