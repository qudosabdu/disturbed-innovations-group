"use client";

/**
 * TopProjectsAnimated
 * Wraps TopProjects and replaces its Framer Motion card entrances
 * with a richer GSAP ScrollTrigger timeline (rotateX + scale + y stagger).
 * Framer Motion is kept for card hover micro-interactions only.
 */

import React, { useCallback, useEffect, useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { loadGSAP, prefersReducedMotion } from "@/lib/animation";

interface Project {
  title: string;
  description: string;
  image: string | StaticImageData;
  tags: string[];
  href: string;
  additionalImages?: (string | StaticImageData)[];
}

interface TopProjectsAnimatedProps {
  projects: Project[];
}

const ProjectCardAnimated = ({
  title,
  description,
  image,
  tags,
  href,
  additionalImages,
}: Project) => (
  <div className="group">
    <a href={href} className="block group">
      {/* Logo / additional images row */}
      <div data-pc-logo className="flex gap-2 mb-3 justify-center h-[48px] items-center">
        {additionalImages && additionalImages.length > 0 ? (
          additionalImages.map((img, index) => (
            <div
              key={index}
              className="w-[281px] sm:w-[281px] md:w-[200px] lg:w-[281px] h-[36px] sm:h-[40px] md:h-[48px] flex items-center justify-center flex-shrink-0"
            >
              <Image
                src={img}
                alt={`Additional image ${index + 1}`}
                width={281}
                height={48}
                className="object-contain w-full h-full"
              />
            </div>
          ))
        ) : (
          <div className="w-[140px] sm:w-[180px] md:w-[220px] lg:w-[281px] h-[36px] sm:h-[40px] md:h-[48px]" />
        )}
      </div>

      {/* Project image */}
      <div data-pc-img className="relative aspect-4/3 rounded-lg overflow-hidden mb-5">
        <div
          data-proj-img
          className="absolute inset-0 will-change-transform transform scale-100 group-hover:scale-105 transition-transform duration-700 origin-center"
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      </div>

      <h3 data-pc-title className="text-xl md:text-2xl font-normal text-[#0A0A0A] mb-2 group-hover:text-primary transition-colors leading-[1.3]">
        {title}
      </h3>
      <p data-pc-desc className="text-[#71717A] text-sm font-light mb-4 line-clamp-2 leading-[1.6]">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            data-pc-tag
            className="px-3 py-1 text-[12px] font-normal rounded-full bg-[#F4F4F5] text-[#0A0A0A]/60"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  </div>
);

const TopProjectsAnimated: React.FC<TopProjectsAnimatedProps> = ({ projects }) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let ctx: { revert: () => void } | undefined;

    loadGSAP().then((gsap) => {

      if (!gridRef.current) return;

      // Remove per-card GSAP entrance/parallax animations — cards remain static.
      // Keep context for CTA animation below.
      ctx = (gsap as any).context(() => {
        const g = gsap as any;

        // ── CTA bounce pop ──
        if (ctaRef.current) {
          g.set(ctaRef.current, { autoAlpha: 0, y: 24, scale: 0.85 });
          g.to(ctaRef.current, {
            autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.6)',
            scrollTrigger: { trigger: ctaRef.current, start: 'top 92%', toggleActions: 'play none none none' },
          });
        }
      }, gridRef.current);
    });

    return () => ctx?.revert();
  }, []);

  // Card hover animations removed — cards stay static on hover to reduce motion.

  return (
    <section className="pt-4 pb-6 md:pt-6 lg:pt-16 md:pb-8 px-6 md:px-12 lg:px-32 bg-white">
      <div className="max-w-7xl mx-auto">
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {projects.map((project, index) => (
            <div
              key={index}
              data-card
            >
              <ProjectCardAnimated {...project} />
            </div>
          ))}
        </div>

        <div ref={ctaRef} className="text-center mt-8 md:mt-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[#0A0A0A] font-normal hover:translate-x-1 transition-transform duration-300 group text-base"
          >
            <span className="link-animated">More work</span>
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TopProjectsAnimated;
