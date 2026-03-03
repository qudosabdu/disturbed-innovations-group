"use client";

/**
 * MarqueeAnimated
 * Drop-in replacement wrapper for MarqueeBanner that uses a proper
 * GSAP seamless loop instead of CSS overflow scroll.
 *
 * Strategy: render each item twice (JSX duplication) so the total
 * flex-row is 2× wide. GSAP animates x: 0 → -50% with ease:'none'
 * and repeat:-1 — perfectly seamless with zero DOM measurement.
 * Pauses on hover / on reduced-motion preference.
 */

import React, { useEffect, useRef } from "react";
import { loadGSAP, prefersReducedMotion } from "@/lib/animation";

const items = [
  { type: "text" as const, value: "EXPERIENTIAL MARKETING INNOVATORS" },
  { type: "star" as const, value: "★" },
  { type: "text" as const, value: "TRUSTED BY 200+ GLOBAL BRANDS" },
  { type: "star" as const, value: "★" },
  { type: "text" as const, value: "HOLOGRAPHIC DISPLAY PIONEERS" },
  { type: "star" as const, value: "★" },
];

const ItemList = () => (
  <>
    {items.map((item, i) => (
      <span
        key={i}
        className={`flex-shrink-0 text-[#FFFFFF] text-[11px] sm:text-[12px] lg:text-[14px] font-medium tracking-[0.06em] uppercase leading-none inline-block ${
          item.type === "star" ? "px-1 md:px-2" : "px-2 sm:px-3 md:px-3"
        }`}
        style={item.type === "text" ? { fontFamily: "var(--font-display)" } : undefined}
      >
        {item.value}
      </span>
    ))}
  </>
);

const MarqueeAnimated: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    loadGSAP().then((gsap) => {
      if (!trackRef.current) return;

      tweenRef.current = (gsap as any).to(trackRef.current, {
        x: "-50%",
        duration: 22,
        ease: "none",
        repeat: -1,
      });
    });

    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  // Pause on hover
  const pause = () => tweenRef.current?.pause();
  const resume = () => tweenRef.current?.resume();

  return (
    <section
      className="bg-[#0A0A0A] py-3 sm:py-4 overflow-hidden border-y border-white/10"
      aria-label="Marquee banner"
    >
      <div
        ref={trackRef}
        className="flex items-center will-change-transform"
        style={{ width: "max-content" }}
        onMouseEnter={pause}
        onMouseLeave={resume}
      >
        {/* Two identical copies → -50% translate = seamless loop */}
        <ItemList />
        <ItemList />
      </div>
    </section>
  );
};

export default MarqueeAnimated;
