"use client";

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Assets from '@/lib/assests';
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  href: string;
  additionalImages?: string[];
}

const ProjectCard = ({ title, description, image, tags, href, additionalImages }: ProjectCardProps) => (
  <div className="group">
    <a href={href} className="block group">
      <div className="flex gap-2 mb-3 justify-center h-[48px] items-center">
        {additionalImages && additionalImages.length > 0 ? (
          additionalImages.map((img, index) => (
            <div key={index} className="w-[281px] sm:w-[281px] md:w-[200px] lg:w-[281px] h-[36px] sm:h-[40px] md:h-[48px] flex items-center justify-center flex-shrink-0">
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
      <div data-tp-img className="relative aspect-[4/3] rounded-lg overflow-hidden mb-5">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <h3 data-tp-title className="text-xl md:text-2xl font-normal text-[#0A0A0A] mb-2 group-hover:text-primary transition-colors leading-[1.3]">
        {title}
      </h3>
      <p data-tp-desc className="text-[#71717A] text-sm font-light mb-4 line-clamp-2 leading-[1.6]">
        {description}
      </p>
      <div data-tp-tags className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-[12px] font-normal rounded-full bg-[#F4F4F5] text-[#0A0A0A]/60"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  </div>
);

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  href: string;
  additionalImages?: string[];
}

interface TopProjectsProps {
  projects: Project[];
}

const TopProjects = ({ projects }: TopProjectsProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then(gsap => {
      const g = gsap as any;
      if (!gridRef.current) return;

      const cards  = gridRef.current.querySelectorAll('[data-top-proj]');
      const imgs   = gridRef.current.querySelectorAll('[data-tp-img]');
      const titles = gridRef.current.querySelectorAll('[data-tp-title]');
      const descs  = gridRef.current.querySelectorAll('[data-tp-desc]');
      const tags   = gridRef.current.querySelectorAll('[data-tp-tags]');
      const cta    = ctaRef.current;

      // Initial states
      cards.forEach((card: Element, i: number) => {
        g.set(card, {
          y: 100,
          autoAlpha: 0,
          rotation: i % 2 === 0 ? 5 : -5,
          scale: 0.88,
          transformOrigin: 'bottom center',
        });
      });
      g.set(imgs,   { scale: 1.18, autoAlpha: 0 });
      g.set(titles, { y: 28, autoAlpha: 0 });
      g.set(descs,  { y: 20, autoAlpha: 0 });
      g.set(tags,   { y: 15, autoAlpha: 0 });
      g.set(cta,    { y: 24, autoAlpha: 0, scale: 0.85 });

      ctx = g.context(() => {
        // ── Cards: tilt-rise entrance, staggered
        g.to(cards, {
          y: 0,
          autoAlpha: 1,
          rotation: 0,
          scale: 1,
          duration: 1.1,
          ease: 'power4.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });

        // ── Images: zoom-out reveal (blur dissolve)
        g.to(imgs, {
          scale: 1,
          autoAlpha: 1,
          duration: 1.3,
          ease: 'power3.out',
          stagger: 0.2,
          delay: 0.15,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });

        // ── Titles: slide up per-card
        g.to(titles, {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.2,
          delay: 0.35,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });

        // ── Descriptions
        g.to(descs, {
          y: 0,
          autoAlpha: 1,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.2,
          delay: 0.5,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });

        // ── Tags
        g.to(tags, {
          y: 0,
          autoAlpha: 1,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.2,
          delay: 0.65,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });

        // ── CTA: scale-pop bounce
        g.to(cta, {
          y: 0,
          autoAlpha: 1,
          scale: 1,
          duration: 0.9,
          ease: 'back.out(1.8)',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 92%',
            toggleActions: 'play none none none',
          },
        });
      }, gridRef.current);
    });
    return () => ctx?.revert();
  }, []);

  return (
    <section ref={sectionRef} className="pt-4 pb-6 md:pt-6 lg:pt-16 md:pb-8 px-6 md:px-12 lg:px-32 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <div key={index} data-top-proj>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
        
        <div ref={ctaRef} className="text-center mt-8 md:mt-12">
          <a
            href="/projects"
            className="inline-flex items-center gap-2 text-[#0A0A0A] font-normal hover:translate-x-1 transition-transform duration-300 group text-base"
          >
            <span className="link-animated">More work</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default TopProjects;