"use client";

import React, { useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Assets from '@/lib/assests';
import GradientBackground from '../GradientBackground';
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';

interface LocationCardProps {
  title: string;
  description: string;
  image: string;
}

const locations: LocationCardProps[] = [
  {
    title: "Shopping Malls",
    description: "High-traffic retail environments",
    image: Assets.ShoppingMall.src,
  },
  {
    title: "Train Stations",
    description: "Commuter touchpoints",
    image: Assets.TrainStation.src,
  },
  {
    title: "Music Events",
    description: "Festival & concert activations",
    image: Assets.MusicEvents.src,
  },
  {
    title: "Sports Arenas",
    description: "High-energy fan engagement",
    image: Assets.SportArena.src,
  },
  {
    title: "Corporate Events",
    description: "B2B brand experiences",
    image: Assets.CoorporateEvents.src,
  },
  {
    title: "Outdoor Spaces",
    description: "Public space activations",
    image: Assets.OutdoorSpaces,
  },
];

const LocationActivations = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  const navLeftRef  = useRef<HTMLButtonElement>(null);
  const navRightRef = useRef<HTMLButtonElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 767.98px)').matches;
      const cardWidth = isMobile ? clientWidth : clientWidth / 4;
      const scrollTo = direction === 'left' ? scrollLeft - cardWidth : scrollLeft + cardWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  /* ─── GSAP entrance + parallax ─── */
  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!sectionRef.current) return;

    let ctx: { revert: () => void } | undefined;

    loadGSAP().then((gsap) => {
      if (!sectionRef.current) return;

      ctx = (gsap as any).context(() => {
        const g = gsap as any;
        const section = sectionRef.current!;

        // ── Initial hidden states ──
        g.set(labelRef.current,  { y: 32, autoAlpha: 0 });
        g.set(titleRef.current,  { y: '110%', skewX: -2, filter: 'blur(10px)' });
        g.set(descRef.current,   { y: 30, autoAlpha: 0 });
        g.set(navLeftRef.current,  { x: -30, autoAlpha: 0 });
        g.set(navRightRef.current, { x:  30, autoAlpha: 0 });

        // Cards: alternating tilt directions
        const cards = section.querySelectorAll('[data-loc-card]');
        cards.forEach((card: Element, i: number) => {
          const tiltY = i % 2 === 0 ? 14 : -14;
          g.set(card, {
            rotateY: tiltY, x: tiltY > 0 ? -30 : 30,
            y: 55, autoAlpha: 0, scale: 0.88, filter: 'blur(5px)',
            transformPerspective: 900, transformOrigin: 'center bottom',
          });
          const title   = card.querySelector('[data-loc-title]');
          const desc    = card.querySelector('[data-loc-desc]');
          if (title) g.set(title, { y: 20, autoAlpha: 0, filter: 'blur(6px)' });
          if (desc)  g.set(desc,  { y: 14, autoAlpha: 0 });
        });

        // Header blur-rise scrub
        const hdrTl = g.timeline({
          scrollTrigger: { trigger: section, start: 'top 88%', end: 'top 44%', scrub: 1.8 },
        });
        hdrTl.to(labelRef.current, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
        hdrTl.to(titleRef.current, { y: '0%', skewX: 0, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }, 0.25);
        hdrTl.to(descRef.current,  { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power2.out' }, 0.55);

        // Nav buttons slide in
        g.to([navLeftRef.current, navRightRef.current], {
          x: 0, autoAlpha: 1, duration: 0.65, ease: 'back.out(1.6)',
          stagger: 0.08,
          scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none none' },
        });

        // Cards: staggered 3D tilt-rise with inner cascade
        cards.forEach((card: Element, i: number) => {
          const title   = card.querySelector('[data-loc-title]');
          const desc    = card.querySelector('[data-loc-desc]');

          const tl = g.timeline({
            delay: i * 0.1,
            scrollTrigger: { trigger: scrollRef.current, start: 'top 82%', toggleActions: 'play none none none' },
          });
          tl.to(card, {
            rotateY: 0, x: 0, y: 0, autoAlpha: 1, scale: 1, filter: 'blur(0px)',
            duration: 0.9, ease: 'back.out(1.3)',
          }, 0);
          if (title) tl.to(title, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.6, ease: 'power3.out' }, 0.45);
          if (desc)  tl.to(desc,  { y: 0, autoAlpha: 1, duration: 0.5, ease: 'power3.out' }, 0.62);
        });

        // Per-card image parallax scrub
        cards.forEach((card: Element) => {
          const img = card.querySelector('[data-loc-img]');
          if (!img) return;
          g.fromTo(img, { yPercent: -9 }, {
            yPercent: 9, ease: 'none',
            scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1.8 },
          });
        });
      }, sectionRef.current);
    });

    return () => ctx?.revert();
  }, []);

  /* ─── Card hover micro interactions (GSAP) ─── */
  const handleCardEnter = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    const card = e.currentTarget;
    const img = card.querySelector('[data-loc-img]');
    const content = card.querySelector('[data-loc-content]');
    loadGSAP().then((gsap) => {
      const g = gsap as any;
      g.to(card, { scale: 1.03, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
      if (img) g.to(img, { scale: 1.25, duration: 0.65, ease: 'power2.out', overwrite: 'auto' });
      if (content) g.to(content, { y: -7, duration: 0.38, ease: 'power2.out', overwrite: 'auto' });
    });
  }, []);

  const handleCardLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    const card = e.currentTarget;
    const img = card.querySelector('[data-loc-img]');
    const content = card.querySelector('[data-loc-content]');
    loadGSAP().then((gsap) => {
      const g = gsap as any;
      g.to(card, { scale: 1, duration: 0.55, ease: 'power2.inOut', overwrite: 'auto' });
      if (img) g.to(img, { scale: 1.18, duration: 0.7, ease: 'power2.inOut', overwrite: 'auto' });
      if (content) g.to(content, { y: 0, duration: 0.45, ease: 'power2.inOut', overwrite: 'auto' });
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-dark-section py-12 md:py-24 lg:px-12 overflow-hidden text-white relative"
    >
      <GradientBackground />

      {/* Radial overlays */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top right, rgba(110, 12, 195, 0.4) 0%, transparent 40%)' }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom left, rgba(110, 12, 195, 0.4) 0%, transparent 40%)' }}
      />

      <div className="container px-6 md:px-12 mx-auto relative z-10">

        {/* ── Header ── */}
        <div className="text-center mb-12">
          <p
            ref={labelRef}
            className="mb-3 text-white/60 tracking-[0.2em] text-[13px] uppercase font-medium"
          >
            Global Reach
          </p>

          {/* overflow-hidden clips the skewed rise */}
          <div className="overflow-hidden pb-1">
            <h2
              ref={titleRef}
              className="text-2xl md:text-4xl font-normal leading-[1.2] tracking-[-0.01em] will-change-transform"
              style={{ transformOrigin: 'bottom center' }}
            >
              Where We Activate
            </h2>
          </div>

          <p
            ref={descRef}
            className="text-white/60 text-lg font-light max-w-2xl mx-auto mt-4"
          >
            Explore where our brand experiences connect with audiences.
          </p>
        </div>

        {/* ── Slider ── */}
        <div className="relative px-8">

          <button
            ref={navLeftRef}
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-black transition-all duration-300"
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          <button
            ref={navRightRef}
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-black transition-all duration-300"
            aria-label="Scroll right"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>

          <div className="bg-[#141414] rounded-[12px] p-5 overflow-hidden">
            <div
              ref={scrollRef}
              className="flex gap-3 overflow-x-auto overflow-y-hidden snap-x snap-mandatory no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {locations.map((item, index) => (
                <div
                  key={index}
                  data-loc-card
                  className="shrink-0 snap-start h-80 relative rounded-sm overflow-hidden cursor-pointer will-change-transform w-full md:w-[calc((100%-36px)/3)] lg:w-[calc((100%-36px)/4)]"
                  onMouseEnter={handleCardEnter}
                  onMouseLeave={handleCardLeave}
                >
                  {/* Image wrapper — scaled to allow parallax travel */}
                  <div
                    data-loc-img
                    className="absolute inset-0 will-change-transform"
                    style={{ scale: '1.18', transformOrigin: 'center center' }}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="25vw"
                    />
                  </div>

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent z-10" />

                  {/* Hover tint */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 z-10" />

                  {/* Card text content */}
                  <div
                    data-loc-content
                    className="absolute left-0 right-0 bottom-0 p-5 z-20 will-change-transform"
                    style={{ height: '110px' }}
                  >
                    <h3 data-loc-title className="text-[17px] md:text-[19px] font-normal leading-[1.3] text-white mb-1">
                      {item.title}
                    </h3>
                    <p data-loc-desc className="text-white/60 text-[13px] font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default LocationActivations;
