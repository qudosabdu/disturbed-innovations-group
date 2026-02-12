"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  tag: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "WWE Live Tour",
    category: "Sports Entertainment",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/event-wwe-new-Bp7p8Dry-21.png",
    tag: "Sports Entertainment",
  },
  {
    id: 2,
    title: "Heineken Stadium Experience",
    category: "Sports Sponsorship",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/event-heineken-DRDjaQB6-22.png",
    tag: "Sports Sponsorship",
  },
  {
    id: 3,
    title: "Mastercard Priceless",
    category: "Brand Campaign",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/event-mastercard-Am2hhvS3-23.png",
    tag: "Brand Campaign",
  },
  {
    id: 4,
    title: "Nescafe Experience",
    category: "Product Launch",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/event-nescafe-D482sGDF-24.png",
    tag: "Product Launch",
  },
];

export default function FeaturedProjectsSlider() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth / 4
          : scrollLeft + clientWidth / 4;
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="py-[100px] md:py-[140px] bg-background">
      <div className="container px-6 md:px-12">
        <div className="text-center mb-[60px]">
          <span className="label-caps mb-3 block opacity-60">Featured Work</span>
          <h2 className="text-[36px] md:text-[44px] font-normal tracking-[-0.01em] text-foreground mb-4">
            Projects & Activations
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl mx-auto font-light">
            Explore our portfolio of brand experiences that create lasting impressions.
          </p>
        </div>

        <div className="relative group">
          {/* Slider Navigation Buttons */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-[-20px] md:left-[-40px] top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-border bg-white flex items-center justify-center hover:bg-foreground hover:text-white transition-all duration-300 shadow-sm"
            aria-label="Previous project"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>
          
          <button
            onClick={() => scroll("right")}
            className="absolute right-[-20px] md:right-[-40px] top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full border border-border bg-white flex items-center justify-center hover:bg-foreground hover:text-white transition-all duration-300 shadow-sm"
            aria-label="Next project"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>

          {/* Project Grid / Slider Container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="min-w-[85%] md:min-w-[calc(25%-18px)] flex-shrink-0 snap-start"
              >
                <a href={`/projects/${project.id}`} className="block group/card">
                  <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-5">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover/card:scale-110"
                      sizes="(max-width: 768px) 85vw, 25vw"
                    />
                    {/* Floating Label */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider rounded-full bg-white/90 backdrop-blur-sm text-foreground shadow-sm">
                        {project.tag}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-[18px] md:text-[20px] font-normal text-foreground group-hover/card:text-muted-foreground transition-colors duration-300">
                    {project.title}
                  </h3>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <a
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:opacity-70 transition-opacity"
          >
            View all projects
            <ArrowRight size={16} />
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