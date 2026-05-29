"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Assets from '@/lib/assests';
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';
import Link from 'next/link';

const brands = [
  { name: 'Netflix', logo: Assets.NetflixLogo, maxW: 110, maxH: 20, scale: 1 },
  { name: 'Bayer', logo: Assets.BayerLogo, maxW: 90, maxH: 40, scale: 1 },
  { name: 'Bridgestone', logo: Assets.BridgestoneLogo, maxW: 120, maxH: 40, scale: 1 },
  { name: 'Pepsi', logo: Assets.PepsiLogo, maxW: 80, maxH: 90, scale: 1.2 },
  { name: 'Kellogg', logo: Assets.KelloggLogo, maxW: 90, maxH: 45, scale: 1.2 },
  { name: 'BMW', logo: Assets.BMWLogo, maxW: 70, maxH: 40, scale: 1.1 },
  { name: 'PSG', logo: Assets.PSGLogo, maxW: 75, maxH: 40, scale: 1.1 },
  { name: 'Emporio Armani', logo: Assets.EmporioArmaniLogo, maxW: 120, maxH: 50, scale: 1.3 },
  { name: 'L’Oréal', logo: Assets.LorealLogo, maxW: 120, maxH: 40, scale: 0.9 },
  { name: 'Pandora', logo: Assets.PandoraLogo, maxW: 110, maxH: 40, scale: 1 },
  { name: 'Hasbro', logo: Assets.HasbroLogo, maxW: 90, maxH: 40, scale: 1 },
  { name: 'UEFA Women’s Euro 2025', logo: Assets.UEFAWomenEuroLogo, maxW: 120, maxH: 55, scale: 1 },
  { name: 'Westfield', logo: Assets.WestfieldLogo, maxW: 110, maxH: 40, scale: 0.9 },
  { name: 'Stanley Black & Decker', logo: Assets.StanleyBlackDeckerLogo, maxW: 130, maxH: 45, scale: 1.4 },
  { name: 'Unilever', logo: Assets.UnileverLogo, maxW: 70, maxH: 50, scale: 1 },
  { name: 'Disney', logo: Assets.DisneyLogo, maxW: 120, maxH: 50, scale: 1.2 },
  { name: 'Dolce & Gabbana', logo: Assets.DolceGabbanaLogo, maxW: 130, maxH: 50, scale: 1.2 },
  { name: 'Nestlé', logo: Assets.NestleLogo, maxW: 120, maxH: 50, scale: 1 },
  { name: 'Mastercard Modern', logo: Assets.MastercardModernLogo, maxW: 110, maxH: 40, scale: 0.9 },
  { name: 'Danone', logo: Assets.DanoneLogo, maxW: 110, maxH: 55, scale: 1.2 },
  { name: 'Amazon', logo: Assets.AmazonLogo, maxW: 110, maxH: 40, scale: 0.9 },
  { name: 'Samsung', logo: Assets.SamsungLogo, maxW: 120, maxH: 50, scale: 1 },
  { name: 'Logitech', logo: Assets.LogitechLogo, maxW: 120, maxH: 55, scale: 0.8 },
  { name: 'WWE', logo: Assets.WWELogo, maxW: 80, maxH: 60, scale: 1 },
  { name: 'United Airlines', logo: Assets.UnitedAirlinesLogo, maxW: 120, maxH: 55, scale: 1.2 },
  { name: 'Mattel', logo: Assets.MattelLogo, maxW: 80, maxH: 50, scale: 1 },
  { name: 'Burger King', logo: Assets.BurgerKingLogo, maxW: 90, maxH: 50, scale: 1 },
  { name: 'Harry Potter', logo: Assets.HarryPotterLogo, maxW: 150, maxH: 65, scale: 1.6 },
];


const BrandGrid = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    loadGSAP().then((gsap) => {
      if (!sectionRef.current) return;
      const g = gsap as any;
      const logos = gridRef.current?.querySelectorAll('[data-brand]') ?? [];

      // ── Initial states ──
      g.set(titleRef.current, { y: 55, autoAlpha: 0, filter: 'blur(12px)' });
      g.set(ctaRef.current, { y: 24, autoAlpha: 0, scale: 0.85 });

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
      <div className="max-w-[1420px] mx-auto relative z-10">
        <div className="mb-8 md:mb-12 text-center">
          <h2
            ref={titleRef}
            className="text-[#141414] font-light text-2xl md:text-4xl lg:text-5xl tracking-[-0.01em] will-change-transform"
            style={{ lineHeight: '1.2' }}
          >
            We work with <span className="font-bold">200+ brands</span> across the world, including:
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 
             gap-x-12 gap-y-6 md:gap-y-16 items-center justify-items-center"
        >
          {brands.map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              className="relative flex items-center justify-center w-full h-16 md:h-20"
            >
              <div className="relative w-full h-full flex items-center justify-center p-2">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={140}
                  height={60}
                  style={{
                    maxWidth: `${brand.maxW}px`,
                    maxHeight: `${brand.maxH}px`,
                    transform: `scale(${brand.scale})`,
                  }}
                  className="w-auto object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        <div ref={ctaRef} className="text-center mt-8 md:mt-12 will-change-transform">
          <Link
            href="/projects"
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
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BrandGrid;