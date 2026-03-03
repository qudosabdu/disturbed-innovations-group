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
  const heroRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Hero entrance on mount
  useEffect(() => {
    if (prefersReducedMotion()) return;
    loadGSAP().then((gsap) => {
      const g = gsap as any;
      const items = heroRef.current?.querySelectorAll('[data-hero-item]') ?? [];
      g.set(items, { autoAlpha: 0, y: 28 });
      g.to(items, { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power3.out', stagger: 0.13, delay: 0.15 });
    });
  }, []);

  // Re-animate project cards whenever filter changes
  useEffect(() => {
    if (prefersReducedMotion()) return;
    loadGSAP().then((gsap) => {
      const g = gsap as any;
      const cards = gridRef.current?.querySelectorAll('[data-proj-card]') ?? [];
      g.fromTo(cards,
        { autoAlpha: 0, y: 36 },
        { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.06, overwrite: 'auto' }
      );
    });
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
          <p data-hero-item className="label-caps text-[#737373] mb-4 tracking-[0.1em] text-xs lg:text-sm font-normal">
            PORTFOLIO
          </p>
          <h1 data-hero-item className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-[#141414] leading-[1.1] mb-4">
            Projects that make an impact
          </h1>
          <p data-hero-item className="text-[#737373] text-xs md:text-base lg:text-[17px] font-normal max-w-2xl mx-auto">
            Propel your brand with Disturbed Media Group, where creativity meets productivity
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 px-6 md:px-12 lg:px-24 bg-white border-b border-black/5">
        <div
          className="max-w-7xl mx-auto flex flex-nowrap items-center md:justify-center gap-3 overflow-x-auto touch-pan-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories.map((cat, index) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 whitespace-nowrap px-3 py-1.5 text-xs sm:px-6 sm:py-2 sm:text-sm rounded-full font-normal transition-all duration-300 ${activeCategory === cat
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
                  className="group block"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-xl mb-4 aspect-4/3 bg-[#F4F4F5]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-medium text-[#0A0A0A] mb-1 tracking-tight">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#737373] font-light leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-normal text-[#141414]/70  rounded-full border border-[#E6E6E6]"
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
                  className="block"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3] bg-[#F4F4F5]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-medium text-[#141414] mb-1 tracking-tight">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#737373] font-light leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-normal text-[#737373]/60  bg-[#F4F4F5] rounded-full"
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
