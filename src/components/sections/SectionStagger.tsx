"use client";

/**
 * SectionStagger
 * Similar to SectionReveal but adds a subtle rotateX/scale 3-D depth
 * effect to each staggered child — ideal for card grids.
 */

import React, { useEffect, useRef, type PropsWithChildren } from "react";
import { loadGSAP, prefersReducedMotion } from "@/lib/animation";

interface SectionStaggerProps extends PropsWithChildren {
  className?: string;
  /** Stagger between elements (s). Default 0.1 */
  stagger?: number;
  /** Y offset from (px). Default 40 */
  y?: number;
  /** rotateX from (deg). Default 8 */
  rotateX?: number;
  /** Scale from. Default 0.94 */
  scaleFrom?: number;
  /** ScrollTrigger start string. Default 'top 80%' */
  start?: string;
  /** Duration per element (s). Default 0.85 */
  duration?: number;
}

const SectionStagger: React.FC<SectionStaggerProps> = ({
  children,
  className = "",
  stagger = 0.1,
  y = 40,
  rotateX = 8,
  scaleFrom = 0.94,
  start = "top 80%",
  duration = 0.85,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;

    loadGSAP().then((gsap) => {
      if (!ref.current) return;

      const tagged = ref.current.querySelectorAll("[data-stagger]");
      const targets =
        tagged.length > 0 ? Array.from(tagged) : Array.from(ref.current.children);

      if (targets.length === 0) return;

      ctx = (gsap as any).context(() => {
        (gsap as any).from(targets, {
          y,
          autoAlpha: 0,
          rotateX,
          scale: scaleFrom,
          transformOrigin: "center bottom",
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
  }, [y, stagger, start, duration, rotateX, scaleFrom]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export default SectionStagger;
