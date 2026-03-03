"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Assets from '@/lib/assests';
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';

const brands = [
  { name: 'WWE', logo: Assets.WWE },
  { name: 'Red Bull', logo: Assets.RedBull },
  { name: 'Samsung', logo: Assets.Samsung },
  { name: 'Vodafone', logo: Assets.Vodafone },
  { name: 'Hot Wheels', logo: Assets.HotWheels },
  { name: 'Burger King', logo: Assets.BurgerKing },
  { name: 'Bayer', logo: Assets.Bayer },
  { name: 'Emporio Armani', logo: Assets.EmporioArmani },
  { name: 'Unilever', logo: Assets.Unilever },
  { name: 'Google', logo: Assets.Google },
  { name: 'Pepsi', logo: Assets.Pepsi },
  { name: 'Visa', logo: Assets.Visa },
  { name: 'Colgate', logo: Assets.Colgate },
  { name: 'Nestle', logo: Assets.Nestle },
  { name: 'PSG', logo: Assets.PSG },
  { name: 'Audi', logo: Assets.Audi },
  { name: 'Disney', logo: Assets.Disney },
  { name: 'Universal Music Group', logo: Assets.UniversalMusicGroup },
];

const BrandGrid = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef   = useRef<HTMLHeadingElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);
  const ctaRef     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    loadGSAP().then((gsap) => {
      if (!sectionRef.current) return;
      const g = gsap as any;
      const logos = gridRef.current?.querySelectorAll('[data-brand]') ?? [];

      // ── Initial states ──
      g.set(titleRef.current, { y: 55, autoAlpha: 0, filter: 'blur(12px)' });
      g.set(ctaRef.current,   { y: 24, autoAlpha: 0, scale: 0.85 });

      // Logos: random scatter from above with random tilt
      logos.forEach((logo: Element) => {
        const rot = (Math.random() - 0.5) * 24; // ±12°
        g.set(logo, { y: -55, autoAlpha: 0, rotation: rot, scale: 0.65, transformOrigin: 'center center' });
      });

      ctx = g.context(() => {
        // Heading blur-rise scrub
        const hdrTl = g.timeline({
          scrollTrigger: { trigger: sectionRef.current, start: 'top 88%', end: 'top 44%', scrub: 1.8 },
        });
        hdrTl.to(titleRef.current, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }, 0);

        // Brand logos: scatter-drop from above, random stagger back.out
        g.to(logos, {
          y: 0, autoAlpha: 1, rotation: 0, scale: 1,
          duration: 0.75, ease: 'back.out(1.6)',
          stagger: { each: 0.055, from: 'random' },
          scrollTrigger: { trigger: gridRef.current, start: 'top 82%', toggleActions: 'play none none none' },
        });

        // CTA bounce pop
        g.to(ctaRef.current, {
          y: 0, autoAlpha: 1, scale: 1, duration: 0.65, ease: 'back.out(1.8)',
          scrollTrigger: { trigger: ctaRef.current, start: 'top 94%', toggleActions: 'play none none none' },
        });
      }, sectionRef.current);
    });
    return () => ctx?.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16 px-6 md:px-32 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #D9CDDF 30%, #D9D4E2 50%, #D9E3E8 80%, #DEEDE8 100%), linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 58%)'
      }}
    >
      <div className="max-w-[1280px] mx-auto relative z-10">
        <div className="mb-8 md:mb-12 text-center">
          <h2
            ref={titleRef}
            className="text-[#141414] font-light text-2xl md:text-4xl tracking-[-0.01em] will-change-transform"
            style={{ lineHeight: '1.2' }}
          >
            We work with <span className="font-bold">200+ brands</span> across the world, including:
          </h2>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-6 md:gap-y-16 items-center justify-items-center">
          {brands.map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              data-brand
              className="relative flex items-center justify-center w-full h-16 md:h-20 will-change-transform cursor-pointer"
              onMouseEnter={(e) => {
                if (prefersReducedMotion()) return;
                loadGSAP().then((gsap) => (gsap as any).to(e.currentTarget, { scale: 1.18, duration: 0.35, ease: 'power2.out', overwrite: 'auto' }));
              }}
              onMouseLeave={(e) => {
                if (prefersReducedMotion()) return;
                loadGSAP().then((gsap) => (gsap as any).to(e.currentTarget, { scale: 1, duration: 0.45, ease: 'power2.inOut', overwrite: 'auto' }));
              }}
            >
              <div className="relative w-full h-full flex items-center justify-center p-2">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={140}
                  height={60}
                  className="w-auto max-w-[100px] md:max-w-[120px] max-h-[40px] md:max-h-[50px] object-contain transition-opacity duration-300 opacity-60 hover:opacity-100"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        <div ref={ctaRef} className="text-center mt-8 md:mt-12 will-change-transform">
          <a
            href="/clients"
            className="group inline-flex items-center gap-2 text-sm font-normal text-[#14141499]/60 hover:text-black transition-all duration-300 link-animated"
          >
            Our clients
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default BrandGrid;