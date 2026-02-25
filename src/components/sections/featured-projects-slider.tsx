"use client";

import React, { useRef, useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import Assets from "@/lib/assests";
import { motion } from "framer-motion";

interface Project {
  id: number;
  title: string;
  image: StaticImageData | string;
  tag: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "WWE 02 Arena",
    image: Assets.WWE_Live,
    tag: "Sports Entertainment",
  },
  {
    id: 2,
    title: "Bahamas Tourism Board",
    image: Assets.BahamasHypergram,
    tag: "Travel & Tourism",
  },
  {
    id: 3,
    title: "Mastercard Priceless",
    image: Assets.MasterCard,
    tag: "Brand Campaign",
  },
  {
    id: 4,
    title: "Nescafe Experience",
    image: Assets.NescafeExperience,
    tag: "Product Launch",
  },
  {
    id: 5,
    title: "Europ Sports Activation",
    image: Assets.WomensEuros,
    tag: "Sports Activation",
  },
];

export default function FeaturedProjectsSlider() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isTablet, setIsTablet] = useState(false);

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
    <section className="py-12 md:py-20 bg-background overflow-hidden">
      <div className="container px-6 md:px-12 mx-auto">

        {/* Header */}
        <motion.div
          className="text-center mb-[60px]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="text-[13px] font-medium tracking-widest uppercase text-[#737373] mb-3 block">
            Featured Work
          </span>
          <h2 className="text-2xl md:text-4xl font-normal tracking-[-0.01em] text-[#141414] mb-3">
            Projects & Activations
          </h2>
          <p className="text-[#737373] text-[17px] max-w-2xl mx-auto font-normal leading-[1.6]">
            Explore our portfolio of brand experiences that create lasting impressions.
          </p>
        </motion.div>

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
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="flex-shrink-0 snap-start w-full md:w-[calc(25%-15px)]"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <a href={`/projects/${project.id}`} className="block group/card">
                  {/* Image */}
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4">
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
                        className="px-3 py-1.5 text-[11px] font-medium rounded-full bg-white/90 backdrop-blur-sm text-[#141414] shadow-sm"
                        style={{ fontSize: isTablet ? '8px' : undefined }}
                      >
                        {project.tag}
                      </span>
                    </div>
                  </div>
                  {/* Title */}
                  <h3 className="text-[15px] md:text-sm lg:text-[17px] font-semibold text-[#141414] group-hover/card:text-[#737373] transition-colors duration-300 leading-snug">
                    {project.title}
                  </h3>
                </a>
              </motion.div>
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