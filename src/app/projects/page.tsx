"use client";

import React, { useState, useRef, useEffect } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import Image from "next/image";
import Assets from "@/lib/assests";
import { loadGSAP, prefersReducedMotion } from "@/lib/animation";

import { projects, categories } from '@/lib/data';

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const heroRef    = useRef<HTMLDivElement>(null);
  const filterRef  = useRef<HTMLDivElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);

  // ── Hero entrance on mount (immediate, no scroll) ──────────────────────────
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then((gsap) => {
      const g = gsap as any;
      if (!heroRef.current) return;

      const label   = heroRef.current.querySelector('[data-hero-label]');
      const heading = heroRef.current.querySelector('[data-hero-heading]');
      const para    = heroRef.current.querySelector('[data-hero-para]');

      g.set(label,   { y: 40,   autoAlpha: 0, filter: 'blur(8px)' });
      g.set(heading, { y: '80%', autoAlpha: 0, filter: 'blur(14px)', skewX: -2 });
      g.set(para,    { y: 32,   autoAlpha: 0, filter: 'blur(6px)' });

      ctx = g.context(() => {
        g.to(label,   { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out', delay: 0.2 });
        g.to(heading, { y: '0%', autoAlpha: 1, filter: 'blur(0px)', skewX: 0, duration: 1.1, ease: 'power3.out', delay: 0.38 });
        g.to(para,    { y: 0,   autoAlpha: 1, filter: 'blur(0px)', duration: 0.75, ease: 'power3.out', delay: 0.58 });
      });
    });
    return () => ctx?.revert();
  }, []);

  // ── Filter tab stagger — fires once on mount ────────────────────────────────
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then((gsap) => {
      const g = gsap as any;
      if (!filterRef.current) return;

      const btns = filterRef.current.querySelectorAll('[data-filter-btn]');
      g.set(btns, { y: 30, scale: 0.82, autoAlpha: 0 });

      ctx = g.context(() => {
        g.to(btns, {
          y: 0, scale: 1, autoAlpha: 1,
          duration: 0.55, ease: 'back.out(1.7)',
          stagger: { each: 0.065, from: 'start' },
          scrollTrigger: { trigger: filterRef.current, start: 'top 92%', toggleActions: 'play none none none' },
        });
      });
    });
    return () => ctx?.revert();
  }, []);

  // ── Animate project cards on scroll — re-runs on every filter change ────────
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    // Wait one frame so React has flushed the new filtered cards into the DOM
    const raf = requestAnimationFrame(() => {
      loadGSAP().then((gsap) => {
        const g = gsap as any;
        if (!gridRef.current) return;

        ctx = g.context(() => {
          const cards = gridRef.current!.querySelectorAll('[data-proj-card]');

          cards.forEach((card: Element, i: number) => {
            const col     = i % 3; // column index for row-stagger delay
            const isEven  = i % 2 === 0;
            const imgEl   = card.querySelector('[data-proj-img]');
            const titleEl = card.querySelector('[data-proj-title]');
            const descEl  = card.querySelector('[data-proj-desc]');
            const tagEls  = card.querySelectorAll('[data-proj-tag]');

            // ── initial hidden states ──
            g.set(card, {
              rotateX: 16, rotation: isEven ? -3 : 3,
              y: 90, scale: 0.86, filter: 'blur(6px)', autoAlpha: 0,
              transformPerspective: 900, transformOrigin: 'center bottom',
            });
            if (imgEl)        g.set(imgEl,   { scale: 1.22 });
            if (titleEl)      g.set(titleEl, { y: 24, filter: 'blur(8px)', autoAlpha: 0 });
            if (descEl)       g.set(descEl,  { x: -30, autoAlpha: 0 });
            if (tagEls.length) g.set(tagEls, { scale: 0.45, y: 12, autoAlpha: 0 });

            // ── per-card timeline, triggered as it scrolls into view ──
            const tl = g.timeline({
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                toggleActions: 'play none none none',
              },
              delay: col * 0.1, // stagger columns within the same row
            });

            tl.to(card,
              { rotateX: 0, rotation: 0, y: 0, scale: 1, filter: 'blur(0px)', autoAlpha: 1, duration: 0.9, ease: 'back.out(1.35)' },
              0
            );
            if (imgEl)
              tl.to(imgEl,   { scale: 1, duration: 1.1, ease: 'power3.out' }, 0.1);
            if (titleEl)
              tl.to(titleEl, { y: 0, filter: 'blur(0px)', autoAlpha: 1, duration: 0.65, ease: 'power3.out' }, 0.18);
            if (descEl)
              tl.to(descEl,  { x: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out' }, 0.26);
            if (tagEls.length)
              tl.to(tagEls,  { scale: 1, y: 0, autoAlpha: 1, duration: 0.45, ease: 'back.out(1.9)', stagger: 0.055 }, 0.34);
          });
        }, gridRef.current);
      });
    });
    return () => {
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, [activeCategory]);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-background">
      <Header forceWhiteBg={true} />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 md:px-12 lg:px-32 bg-gradient-to-b from-[#F8F6FF] to-white text-center relative overflow-hidden">
        {/* Overlay from Top Left */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at top left, rgba(233, 213, 255, 0.6) 0%, transparent 70%)'
          }}
        />
        {/* Overlay from Center Right */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center right, rgba(221, 214, 254, 0.5) 0%, transparent 70%)'
          }}
        />
        {/* Overlay from Bottom Center */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at bottom center, rgba(252, 231, 243, 0.4) 0%, transparent 70%)'
          }}
        />
        <div ref={heroRef} className="max-w-4xl mx-auto relative z-10">
          <p data-hero-label className="label-caps text-[#737373] mb-4 tracking-[0.1em] text-xs lg:text-sm font-normal will-change-transform opacity-0">
            PORTFOLIO
          </p>
          <div className="overflow-hidden pb-1">
            <h1 data-hero-heading className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-[#141414] leading-[1.1] mb-4 will-change-transform opacity-0">
              Projects that make an impact
            </h1>
          </div>
          <p data-hero-para className="text-[#737373] text-xs md:text-base lg:text-[17px] font-normal max-w-2xl mx-auto will-change-transform opacity-0">
            Propel your brand with Disturbed Media Group, where creativity meets productivity
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section ref={filterRef} className="py-8 px-6 md:px-12 lg:px-24 bg-white border-b border-black/5">
        <div
          className="max-w-7xl mx-auto flex flex-nowrap items-center md:justify-center gap-3 overflow-x-auto touch-pan-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories.map((cat, index) => (
            <button
              key={cat}
              data-filter-btn
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 whitespace-nowrap px-3 py-1.5 text-xs sm:px-6 sm:py-2 sm:text-sm rounded-full font-normal transition-all duration-300 will-change-transform ${activeCategory === cat
                  ? "bg-[#141414] text-white"
                  : "bg-[#F4F4F5] text-[#737373] hover:bg-[#E4E4E7] hover:text-[#0A0A0A]"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6 md:px-12 lg:px-32 bg-white">
        <div ref={gridRef} className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filteredProjects.map((project, index) => (
              project.slug ? (
                <a
                  key={`${project.title}-${index}`}
                  href={`/projects/${project.slug}`}
                  data-proj-card
                  className="group block will-change-transform"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-xl mb-4 aspect-4/3 bg-[#F4F4F5]">
                    <Image
                      data-proj-img
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105 will-change-transform"
                    />
                  </div>

                  {/* Title */}
                  <h3 data-proj-title className="text-base font-medium text-[#0A0A0A] mb-1 tracking-tight will-change-transform">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p data-proj-desc className="text-sm text-[#737373] font-light leading-relaxed mb-4 will-change-transform">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        data-proj-tag
                        className="px-3 py-1 text-xs font-normal text-[#141414]/70 rounded-full border border-[#E6E6E6] will-change-transform"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
              </a>
              ) : (
                <div
                  key={`${project.title}-${index}`}
                  data-proj-card
                  className="block will-change-transform"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3] bg-[#F4F4F5]">
                    <Image
                      data-proj-img
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover will-change-transform"
                    />
                  </div>

                  {/* Title */}
                  <h3 data-proj-title className="text-base font-medium text-[#141414] mb-1 tracking-tight will-change-transform">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p data-proj-desc className="text-sm text-[#737373] font-light leading-relaxed mb-4 will-change-transform">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        data-proj-tag
                        className="px-3 py-1 text-xs font-normal text-[#737373]/60 bg-[#F4F4F5] rounded-full will-change-transform"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
