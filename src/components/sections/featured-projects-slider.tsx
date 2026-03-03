"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Image, { StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { projects as sharedProjects } from '@/lib/data';
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';

interface Project {
  id: number;
  title: string;
  image: StaticImageData | string;
  tag: string;
}

const featuredProjects: Project[] = sharedProjects.map((p, i) => ({
  id: i + 1,
  title: p.title,
  image: p.image as any,
  tag: (p.tags && p.tags.length ? p.tags[0] : p.category) || '',
}));

export default function FeaturedProjectsSlider() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef  = useRef<HTMLElement>(null);
  const headerRef   = useRef<HTMLDivElement>(null);
  const navLeftRef  = useRef<HTMLButtonElement>(null);
  const navRightRef = useRef<HTMLButtonElement>(null);
  const ctaRef      = useRef<HTMLDivElement>(null);
  const [isTablet, setIsTablet] = useState(false);

  // GSAP entrance
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    loadGSAP().then((gsap) => {
      if (!sectionRef.current) return;
      const g = gsap as any;

      // ── Header per-element initial states ──
      const fpLabel   = headerRef.current?.querySelector('[data-fp-label]');
      const fpHeading = headerRef.current?.querySelector('[data-fp-heading]');
      const fpDesc    = headerRef.current?.querySelector('[data-fp-desc]');
      g.set(fpLabel,   { y: 32, autoAlpha: 0 });
      g.set(fpHeading, { y: 60, autoAlpha: 0, filter: 'blur(12px)' });
      g.set(fpDesc,    { y: 28, autoAlpha: 0 });
      g.set(navLeftRef.current,  { x: -30, autoAlpha: 0 });
      g.set(navRightRef.current, { x:  30, autoAlpha: 0 });
      g.set(ctaRef.current,      { y: 24, autoAlpha: 0, scale: 0.85 });

      // Cards initial states — alternating tilt
      const cards = sectionRef.current.querySelectorAll('[data-fp-card]') ?? [];
      cards.forEach((card: Element, i: number) => {
        const tiltDir = i % 2 === 0 ? 1 : -1;
        g.set(card, {
          rotateX: 18, rotation: tiltDir * 4,
          y: 80, autoAlpha: 0, scale: 0.85, filter: 'blur(5px)',
          transformPerspective: 900, transformOrigin: 'center bottom',
        });
        const img   = card.querySelector('[data-fp-img]');
        const tag   = card.querySelector('[data-fp-tag]');
        const title = card.querySelector('[data-fp-title]');
        if (img)   g.set(img,   { scale: 1.22, transformOrigin: 'center center' });
        if (tag)   g.set(tag,   { scale: 0.5, autoAlpha: 0, y: -10 });
        if (title) g.set(title, { y: 20, autoAlpha: 0, filter: 'blur(6px)' });
      });

      ctx = g.context(() => {
        // Header blur-rise scrub
        const hdrTl = g.timeline({
          scrollTrigger: { trigger: sectionRef.current, start: 'top 88%', end: 'top 44%', scrub: 1.8 },
        });
        hdrTl.to(fpLabel,   { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
        hdrTl.to(fpHeading, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }, 0.25);
        hdrTl.to(fpDesc,    { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power2.out' }, 0.55);

        // Nav buttons slide in from sides
        g.to([navLeftRef.current, navRightRef.current], {
          x: 0, autoAlpha: 1, duration: 0.65, ease: 'back.out(1.6)',
          stagger: 0.08,
          scrollTrigger: { trigger: scrollContainerRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        });

        // Cards: staggered 3D tilt-rise with inner cascade
        cards.forEach((card: Element, i: number) => {
          const img   = card.querySelector('[data-fp-img]');
          const tag   = card.querySelector('[data-fp-tag]');
          const title = card.querySelector('[data-fp-title]');

          const tl = g.timeline({
            delay: i * 0.09,
            scrollTrigger: { trigger: scrollContainerRef.current, start: 'top 82%', toggleActions: 'play none none none' },
          });
          tl.to(card, {
            rotateX: 0, rotation: 0, y: 0, autoAlpha: 1, scale: 1, filter: 'blur(0px)',
            duration: 0.9, ease: 'back.out(1.3)',
          }, 0);
          if (img)   tl.to(img,   { scale: 1, duration: 1.0, ease: 'power2.out' }, 0);
          if (tag)   tl.to(tag,   { scale: 1, autoAlpha: 1, y: 0, duration: 0.45, ease: 'back.out(2)' }, 0.42);
          if (title) tl.to(title, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.55, ease: 'power3.out' }, 0.6);
        });

        // CTA bounce pop
        g.to(ctaRef.current, {
          y: 0, autoAlpha: 1, scale: 1, duration: 0.65, ease: 'back.out(1.8)',
          scrollTrigger: { trigger: ctaRef.current, start: 'top 95%', toggleActions: 'play none none none' },
        });
      }, sectionRef.current);
    });
    return () => ctx?.revert();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px) and (max-width: 1280px)');
    const onChange = (e: MediaQueryListEvent | MediaQueryList) => setIsTablet('matches' in e ? e.matches : mq.matches);
    setIsTablet(mq.matches);
    if ('addEventListener' in mq) mq.addEventListener('change', onChange as any);
    else mq.addListener(onChange as any);
    return () => {
      if ('removeEventListener' in mq) mq.removeEventListener('change', onChange as any);
      else mq.removeListener(onChange as any);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      // scroll by a quarter of the visible container width (plus gap)
      const delta = Math.round(container.clientWidth * 0.25) + 20;
      const offset = direction === "left" ? -delta : delta;
      container.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section ref={sectionRef} className="py-12 px-2 md:px-12 lg:px-16 md:py-20  bg-background overflow-hidden">
      <div className="container  mx-auto">

        {/* Header */}
        <div ref={headerRef} className="text-center mb-[60px]">
          <span data-fp-label className="text-[13px] font-medium tracking-widest uppercase text-[#737373] mb-3 block">
            Featured Work
          </span>
          <h2 data-fp-heading className="text-2xl md:text-4xl font-normal tracking-[-0.01em] text-[#141414] mb-3">
            Projects &amp; Activations
          </h2>
          <p data-fp-desc className="text-[#737373] text-[17px] max-w-2xl mx-auto font-normal leading-[1.6]">
            Explore our portfolio of brand experiences that create lasting impressions.
          </p>
        </div>

        {/* Slider */}
        <div className="relative px-[48px]">

          {/* Left Button */}
          <button
            ref={navLeftRef}
            onClick={() => scroll("left")}
            className="absolute left-0 top-[45%] -translate-y-1/2 z-50 pointer-events-auto w-10 h-10 rounded-full border border-[#E5E5E5] bg-white flex items-center justify-center hover:bg-[#141414] hover:text-white hover:border-[#141414] transition-all duration-300 shadow-sm"
            aria-label="Previous project"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          {/* Right Button */}
          <button
            ref={navRightRef}
            onClick={() => scroll("right")}
            className="absolute right-0 top-[45%] -translate-y-1/2 z-50 pointer-events-auto w-10 h-10 rounded-full border border-[#E5E5E5] bg-white flex items-center justify-center hover:bg-[#141414] hover:text-white hover:border-[#141414] transition-all duration-300 shadow-sm"
            aria-label="Next project"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>

          {/* Cards Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-[20px] overflow-x-auto overflow-y-hidden snap-x snap-mandatory touch-pan-x no-scrollbar"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none", WebkitOverflowScrolling: "touch" as any }}
          >
            {featuredProjects.map((project, index) => (
              <div
                key={project.id}
                data-fp-card
                className="flex-shrink-0 snap-start w-full md:w-[calc(25%-15px)] will-change-transform"
              >
                <div  className="block group/card">
                  {/* Image */}
                  <div className="relative aspect-3/4 rounded-2xl overflow-hidden mb-4">
                    <div data-fp-img className="absolute inset-0 will-change-transform">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-in-out group-hover/card:scale-105"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                    </div>
                    {/* Dark gradient at bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                    {/* Tag pill */}
                    <div className="absolute top-4 left-4 z-10">
                      <span
                        data-fp-tag
                        className="px-3 py-1.5 text-sm md:text-[8px] lg:text-[12px] font-medium rounded-full bg-white/90 backdrop-blur-sm text-[#141414] shadow-sm"
                      >
                        {project.tag}
                      </span>
                    </div>
                  </div>
                  {/* Title */}
                  <h3 data-fp-title className="text-[15px] md:text-sm lg:text-[17px] font-semibold text-[#141414] group-hover/card:text-[#737373] transition-colors duration-300 leading-snug">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All */}
        <div ref={ctaRef} className="text-center mt-12 will-change-transform">
          <a
            href="/projects"
            className="inline-flex items-center gap-2 text-[15px] font-normal text-[#737373] hover:text-[#141414] hover:gap-3 transition-all duration-300"
          >
            View all projects
            <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}