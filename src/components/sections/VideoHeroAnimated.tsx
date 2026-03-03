"use client";

/**
 * VideoHeroAnimated
 * Thin wrapper around VideoHero that adds:
 *  - A slow "float" oscillation via a GSAP infinite yoyo timeline.
 *  - The timeline automatically pauses when VideoHero scrolls out of
 *    view (via IntersectionObserver), saving CPU.
 *  - Respects prefers-reduced-motion.
 */

import React, { useEffect, useRef } from "react";
import VideoHero from "@/components/sections/VideoHero";
import { loadGSAP, prefersReducedMotion } from "@/lib/animation";

type VideoHeroAnimatedProps = React.ComponentProps<typeof VideoHero>;

const VideoHeroAnimated: React.FC<VideoHeroAnimatedProps> = (props) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const floatTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    loadGSAP().then((gsap) => {
      if (!wrapperRef.current) return;

      // Gentle y-oscillation on the entire block
      floatTweenRef.current = (gsap as any).to(wrapperRef.current, {
        y: 10,
        duration: 4.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Pause float when out of view
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!floatTweenRef.current) return;
          if (entry.isIntersecting) {
            floatTweenRef.current.resume();
          } else {
            floatTweenRef.current.pause();
          }
        },
        { threshold: 0.1 }
      );

      observer.observe(wrapperRef.current);

      return () => observer.disconnect();
    });

    return () => {
      floatTweenRef.current?.kill();
    };
  }, []);

  return (
    <div ref={wrapperRef} className="will-change-transform">
      <VideoHero {...props} />
    </div>
  );
};

export default VideoHeroAnimated;
