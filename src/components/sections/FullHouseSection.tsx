"use client"

import { useRef, useEffect } from "react"
import Image from "next/image"
import GradientBackground from "../GradientBackground"
import { ArrowRight } from "lucide-react"
import { loadGSAP, prefersReducedMotion } from "@/lib/animation"

interface FullHouseSectionProps {
  title: React.ReactNode
  paragraphs: string[]
  brands: string[]
  buttonText?: string
  buttonHref?: string
  gapClass?: string
}

export default function FullHouseSection({
  title,
  paragraphs,
  brands,
  buttonText = "Work with us",
  buttonHref = "/contact",
  gapClass = "gap-16",
}: FullHouseSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then(gsap => {
      const g = gsap as any;
      if (!sectionRef.current) return;

      const heading  = sectionRef.current.querySelector('[data-fh-heading]');
      const cta      = sectionRef.current.querySelector('[data-fh-cta]');
      const paras    = sectionRef.current.querySelectorAll('[data-fh-para]');
      const brandsWrap = sectionRef.current.querySelector('[data-fh-brands]');
      const brandEls = sectionRef.current.querySelectorAll('[data-fh-brand]');

      // Initial states
      g.set(heading, { y: 80, autoAlpha: 0, filter: 'blur(12px)' });
      g.set(cta,     { scale: 0.6, autoAlpha: 0, transformOrigin: 'left center' });
      g.set(paras,   { x: 70, autoAlpha: 0 });
      g.set(brandEls,{ y: -50, autoAlpha: 0, rotation: () => Math.random() * 20 - 10 });

      ctx = g.context(() => {
        // ── Heading: blur + rise scrub
        const leftTl = g.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            end:   'top 40%',
            scrub: 1.8,
          },
        });
        leftTl.to(heading, {
          y: 0, autoAlpha: 1, filter: 'blur(0px)',
          duration: 1.5, ease: 'power3.out',
        }, 0);
        leftTl.to(cta, {
          scale: 1, autoAlpha: 1,
          duration: 1.0, ease: 'back.out(1.6)',
        }, 0.9);

        // ── Paragraphs: each slides in from right, staggered, scrub
        const rightTl = g.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end:   'top 30%',
            scrub: 1.6,
          },
        });
        paras.forEach((el: Element, i: number) => {
          rightTl.to(el, {
            x: 0, autoAlpha: 1,
            duration: 1.2, ease: 'power3.out',
          }, i * 0.6);
        });

        // ── Brand logos: scatter-drop from above, one-shot with bounce stagger
        g.to(brandEls, {
          y: 0,
          autoAlpha: 1,
          rotation: 0,
          duration: 0.8,
          ease: 'back.out(1.8)',
          stagger: {
            each: 0.08,
            from: 'random',
          },
          scrollTrigger: {
            trigger: brandsWrap,
            start: 'top 88%',
            toggleActions: 'play none none none',
          },
        });
      }, sectionRef.current);
    });
    return () => ctx?.revert();
  }, []);

  return (
    <section className="relative overflow-hidden py-10 md:py-32 px-6 md:px-12 lg:px-32 bg-[#141414]">
      
      {/* Background Glow */}
      <GradientBackground />

      <div
        className="absolute top-0 left-0 w-1/2 h-1/2"
        style={{
          background:
            "radial-gradient(circle at 0% 0%, rgba(110,12,195,0.4) 0%, transparent 100%)",
          filter: "blur(150px)",
          zIndex: 1,
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-1/2 h-1/2"
        style={{
          background:
            "radial-gradient(circle at 100% 100%, rgba(110,12,195,0.4) 0%, transparent 100%)",
          filter: "blur(150px)",
          zIndex: 1,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10" ref={sectionRef}>

        {/* Top Grid */}
        <div
          className={`grid lg:grid-cols-2 ${gapClass} items-start mb-16`}
        >
          
          {/* Left */}
          <div data-fh-left className="text-center lg:text-left">
            <h2 data-fh-heading className="text-3xl md:text-5xl text-white font-light leading-[1.15] tracking-tight mb-8">
              {title}
            </h2>

            <a
              data-fh-cta
              href={buttonHref}
              className="inline-flex items-center gap-2 text-sm md:text-lg text-white hover:opacity-70 transition-opacity px-6 py-3 rounded-full border border-white/20"
            >
              {buttonText}
              <ArrowRight size={14} />
            </a>
          </div>

          {/* Right */}
          <div
            data-fh-right
            className="space-y-6 text-center lg:text-left"

          >
            {paragraphs.map((text, i) => (
              <p
                key={i}
                data-fh-para
                className="text-[#FFFFFF] text-base md:text-lg leading-relaxed font-light md:font-normal"
              >
                {text}
              </p>
            ))}
          </div>
        </div>

        {/* Logos */}
        {/* <div
          data-fh-brands
          className="flex items-center justify-center gap-4 md:gap-12 flex-wrap opacity-60"
        >
          {brands.map((logo, i) => (
            <div
              key={i}
              data-fh-brand
            >
              <Image
                src={logo}
                alt="Brand logo"
                width={32}
                height={32}
                className="h-6 md:h-8 w-auto object-contain grayscale"
              />
            </div>
          ))}
        </div> */}

      </div>
    </section>
  )
}