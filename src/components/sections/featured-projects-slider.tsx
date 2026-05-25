"use client";

import React, { useRef, useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { projects as sharedProjects } from '@/lib/data';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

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
  const [isTablet, setIsTablet] = useState(false);
  const titleRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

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

  // GSAP animations for header text (matching LocationActivations)
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.6,
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%'
        }
      });

      gsap.from(headingRef.current, {
        x: -30,
        opacity: 0,
        duration: 0.6,
        delay: 0.1,
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%'
        }
      });

      gsap.from(descriptionRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        delay: 0.2,
        scrollTrigger: {
          trigger: descriptionRef.current,
          start: 'top 80%'
        }
      });
    });

    return () => ctx.revert();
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
    <section className="py-12 px-2 md:px-12 lg:px-16 md:py-20  bg-background overflow-hidden">
      <div className="container  mx-auto">

        {/* Header */}
        <div className="text-center mb-[60px]">
          <span ref={titleRef} className="text-[13px] font-medium tracking-widest uppercase text-[#737373] mb-3 block">
            Featured Work
          </span>
          <h2 ref={headingRef} className="text-2xl md:text-5xl font-light tracking-[-0.01em] text-[#141414] mb-3">
            Projects & Activations
          </h2>
          <p ref={descriptionRef} className="text-[#737373] text-lg max-w-2xl mx-auto font-normal leading-[1.6]">
            Explore our portfolio of brand experiences that create lasting impressions.
          </p>
        </div>

        {/* Slider */}
        <div className="relative px-[48px]">

          {/* Left Button */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-[45%] -translate-y-1/2 z-50 pointer-events-auto w-10 h-10 rounded-full border border-[#E5E5E5] bg-white flex items-center justify-center hover:bg-[#141414] hover:text-white hover:border-[#141414] transition-all duration-300 shadow-sm"
            aria-label="Previous project"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          {/* Right Button */}
          <button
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
                className="flex-shrink-0 snap-start w-full md:w-[calc(25%-15px)]"
              >
                <div className="block group/card">
                  {/* Image */}
                  <div className="relative aspect-3/4 rounded-2xl overflow-hidden mb-4">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-in-out group-hover/card:scale-105"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                    {/* Dark gradient at bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                    {/* Tag pill */}
                    <div className="absolute top-4 left-4 z-10">
                      <span
                        className="px-3 py-1.5 text-sm md:text-[8px] lg:text-[12px] font-medium rounded-full bg-white/90 backdrop-blur-sm text-[#141414] shadow-sm"
                      >
                        {project.tag}
                      </span>
                    </div>
                  </div>
                  {/* Title */}
                  <h3 className="text-[15px] md:text-sm lg:text-[17px] font-semibold text-[#141414] group-hover/card:text-[#737373] transition-colors duration-300 leading-snug text-center md:text-left">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All */}
        <div className="text-center mt-12">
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