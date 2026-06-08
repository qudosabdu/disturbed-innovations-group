"use client";

import React, { useRef, useEffect } from 'react';
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';

const MarqueeBanner = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then(gsap => {
      const g = gsap as any;
      ctx = g.context(() => {
        if (sectionRef.current) {
          g.fromTo(sectionRef.current, { autoAlpha: 0, y: 20 }, {
            autoAlpha: 1, y: 0, duration: 0.6, ease: 'expo.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 90%', toggleActions: 'play none none none' }
          });
        }
      });
    });
    return () => ctx?.revert();
  }, []);

  const marqueeItems = [
    "EXPERIENTIAL MARKETING INNOVATORS",
    "TRUSTED BY 200+ GLOBAL BRANDS",
    "3D EXPERIENTIAL & HOLOGRAPHIC EXPERTS"
    // "HOLOGRAPHIC DISPLAY PIONEERS",
    // "AWARD-WINNING ACTIVATIONS"
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-[#0A0A0A] py-3 sm:py-4 overflow-hidden md:overflow-visible border-y border-white/10"
    >
      <div className="marquee-scroll px-3 sm:px-4">
        {marqueeItems.map((item, index) => (
          <React.Fragment key={index}>
           
            {index < marqueeItems.length && (
              <span className="marquee-item text-[#FFFFFF] text-[11px] sm:text-[12px] md:text-[11px] lg:text-[14px] font-medium tracking-[0.06em] uppercase leading-none inline-block px-1 md:px-1">
                ★
              </span>
            )}

             <span
              className="marquee-item text-[#FFFFFF] text-[11px] sm:text-[12px] md:text-[11px] lg:text-[14px] font-medium tracking-[0.06em] uppercase leading-none inline-block px-2 sm:px-3 md:px-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {item}
            </span>
          </React.Fragment>
        ))}
      </div>
      <style jsx global>{`
        .marquee-scroll {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          white-space: nowrap;
          scrollbar-width: none; /* Firefox */
          padding-inline: 0.75rem;
        }

        .marquee-scroll::-webkit-scrollbar {
          display: none; /* Safari and Chrome */
        }

        .marquee-item {
          flex: 0 0 auto;
        }

        /* Adjust layout and sizing on tablet/desktop */
        @media (min-width: 768px) {
          .marquee-scroll {
            justify-content: flex-start; /* keep items left-aligned to avoid clipping */
            gap: 0.375rem;
            overflow-x: auto; /* keep scrollable on tablet/desktop */
            padding-inline: 0.5rem;
          }
          .marquee-item {
            /* ensure items don't wrap and are compact on tablet */
            padding-inline: 0.5rem;
          }
        }

        /* Center marquee items on desktop screens */
        @media (min-width: 1024px) {
          .marquee-scroll {
            justify-content: center;
            overflow-x: visible; /* allow centered content without scroll */
            gap: 0.75rem;
            padding-inline: 1rem;
          }
        }
      `}</style>
    </section>
  );
};

export default MarqueeBanner;