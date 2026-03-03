"use client"

import { useRef, useEffect } from "react"
import GradientBackground from "../GradientBackground"
import { loadGSAP, prefersReducedMotion } from "@/lib/animation"

interface ApplicationsSectionProps {
  label?: string
  title: string
  description: string
  applications: string[]
  imageSrc: string
  imageAlt?: string
  paddingY?: string
  staggerItems?: boolean
}

export default function ApplicationsSection({
  label = "APPLICATIONS",
  title,
  description,
  applications,
  imageSrc,
  imageAlt,
  paddingY = "py-10",
  staggerItems = false,
}: ApplicationsSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then(gsap => {
      const g = gsap as any;
      if (!sectionRef.current) return;

      const headers = sectionRef.current.querySelectorAll('[data-app-header]');
      const left    = sectionRef.current.querySelector('[data-app-left]');
      const subLabel= sectionRef.current.querySelector('[data-app-sublabel]');
      const items   = sectionRef.current.querySelectorAll('[data-app-item]');
      const right   = sectionRef.current.querySelector('[data-app-right]');
      const img     = sectionRef.current.querySelector('[data-app-img]');

      // Initial hidden states
      g.set(headers, { y: 50, autoAlpha: 0 });
      g.set(subLabel,{ y: 25, autoAlpha: 0 });
      g.set(items,   { x: -50, autoAlpha: 0 });
      g.set(right,   { scale: 0.88, autoAlpha: 0, clipPath: 'inset(100% 0% 0% 0%)' });

      ctx = g.context(() => {
        // ── Header timeline (scrub)
        const headTl = g.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            end:   'top 40%',
            scrub: 1.6,
          },
        });
        headers.forEach((el: Element, i: number) => {
          headTl.to(el, { y: 0, autoAlpha: 1, duration: 1, ease: 'power2.out' }, i * 0.5);
        });

        // ── Left column + items (scrub)
        const leftTl = g.timeline({
          scrollTrigger: {
            trigger: left,
            start: 'top 85%',
            end:   'bottom 55%',
            scrub: 1.8,
          },
        });
        leftTl.to(subLabel, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
        items.forEach((el: Element, i: number) => {
          leftTl.to(el, { x: 0, autoAlpha: 1, duration: 0.7, ease: 'power2.out' }, 0.4 + i * 0.3);
        });

        // ── Image reveal (scrub) — clip-path wipe up + scale
        const imgTl = g.timeline({
          scrollTrigger: {
            trigger: right,
            start: 'top 88%',
            end:   'bottom 60%',
            scrub: 2,
          },
        });
        imgTl.to(right, {
          scale: 1,
          autoAlpha: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 2,
          ease: 'power2.out',
        }, 0);
      }, sectionRef.current);
    });
    return () => ctx?.revert();
  }, [staggerItems]);

  return (
    <section
      className={`relative overflow-hidden ${paddingY} px-6 md:px-12 lg:px-32 bg-[#141414]`}
    >
      {/* Glow Background */}
      <div
        className="absolute top-0 left-0 w-1/2 h-1/2"
        style={{
          background:
            "radial-gradient(circle at 0% 0%, #6E0CC3 0%, #141414 50%)",
          filter: "blur(150px)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-1/2 h-1/2"
        style={{
          background:
            "radial-gradient(circle at 100% 100%, #6E0CC3 0%, #141414 50%)",
          filter: "blur(150px)",
        }}
      />

      <GradientBackground />

      <div className="max-w-7xl mx-auto relative z-10" ref={sectionRef}>
        {/* Header */}
        <div
          className="text-center mb-16"
        >
          <span
            data-app-header
            className="label-caps text-xs md:text-[13px] font-medium tracking-[0.2em] text-white mb-4 block"
          >
            {label}
          </span>

          <h2
            data-app-header
            className="text-2xl text-white md:text-5xl font-light leading-[1.15] tracking-tight mb-4"
          >
            {title}
          </h2>

          <p
            data-app-header
            className="text-white text-sm md:text-[17px] font-normal max-w-lg mx-auto leading-relaxed"
          >
            {description}
          </p>
        </div>

        {/* Applications + Image */}
        <div
          className="grid lg:grid-cols-2 gap-12 items-start"
        >
          {/* Applications List */}
          <div
            data-app-left
          >
            <span data-app-sublabel className="label-caps text-[13px] font-medium tracking-[0.2em] text-white mb-5 block">
              ALL APPLICATIONS
            </span>

            <div className="flex flex-col">
              {applications.map((app, i) => (
                <button
                  key={i}
                  data-app-item
                  className="text-left py-4 md:py-5 border-b border-[#E6E6E6] transition-all duration-300 text-white hover:text-[#737373]"
                >
                  <span className="text-sm md:text-lg">{app}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Image */}
          <div
            data-app-right
            className="rounded-2xl overflow-hidden"
          >
            <img
              data-app-img
              src={imageSrc}
              alt={imageAlt || applications[0]}
              className="w-full aspect-[4/3] object-cover transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  )
}