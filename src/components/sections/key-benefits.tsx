"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';

const benefits = [
  {
    title: "Disrupting Attention. Driving Impact.",
    description: "Disturbed Innovations Group, Also Know Worldwide As Disturbed Media Group, Are A Full Service Marketing And Media Agency. Combining Over 35 Years Of Experience In Creating The Most Effective, Engaging & Disruptive Campaigns By Utilizing An Expansive Network Of Outdoor, Digital And Experiential Solutions. We Are The Go-To Guys When It Comes To Disturbing Consumers In A Competitive Ever-Changing World!"
  },
  {
    title: "Boost Engagement",
    description: "Create deep, lasting connections with your audience through interactive moments. We design experiences that invite participation, turning passive observers into active brand advocates who feel personally invested in your story."
  },
  {
    title: "Unforgettable Moments",
    description: "Deliver experiences that remain in memory long after the event is over. Our holographic displays and cutting-edge technology create those 'wow' moments that people talk about, share, and remember for years to come."
  },
  {
    title: "Disrupt Advertising",
    description: "Break through the noise with innovative technology that commands attention. In a world of banner blindness and ad fatigue, our experiential approach creates genuine curiosity and stops people in their tracks."
  }
];

const IPhoneMockup = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <div className={`relative flex-shrink-0 ${className}`}>
    <div className="relative rounded-[40px]  bg-[#2a2a2c]/10 shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_20px_50px_rgba(0,0,0,0.1)]">
      <div className="bg-black rounded-[38px] p-2">
        <div className="relative rounded-[32px] overflow-hidden bg-black w-[130px] h-[280px] sm:w-[160px] sm:h-[340px] md:w-[200px] md:h-[420px] lg:w-[224px] lg:h-[480px]">
          {/* Dynamic Island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30">
            <div className="w-16 h-[20px] bg-black rounded-full" />
          </div>

          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            priority
          />

          {/* Glass Finish */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 to-transparent" />

          {/* Home Indicator */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-16 h-[4px] bg-white/40 rounded-full" />
        </div>
      </div>
    </div>
  </div>
);

export default function KeyBenefits() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef   = useRef<HTMLElement>(null);
  const labelRef     = useRef<HTMLParagraphElement>(null);
  const titleRef     = useRef<HTMLHeadingElement>(null);
  const phonesRef    = useRef<HTMLDivElement>(null);
  const textRef      = useRef<HTMLDivElement>(null);

  const controlsRef  = useRef<HTMLDivElement>(null);
  const backPhoneRef  = useRef<HTMLDivElement>(null);
  const frontPhoneRef = useRef<HTMLDivElement>(null);

  // GSAP entrance
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    loadGSAP().then((gsap) => {
      if (!sectionRef.current) return;
      const g = gsap as any;

      // ── Initial hidden states ──
      g.set(labelRef.current,    { y: 32, autoAlpha: 0 });
      g.set(titleRef.current,    { y: '110%', skewX: -2, filter: 'blur(10px)' });
      g.set(backPhoneRef.current, {
        x: -80, rotateY: -22, autoAlpha: 0, scale: 0.85, y: 96,
        transformPerspective: 900, transformOrigin: 'center bottom',
      });
      g.set(frontPhoneRef.current, {
        x: -50, rotateY: -18, autoAlpha: 0, scale: 0.82, y: 200,
        transformPerspective: 900, transformOrigin: 'center bottom',
      });
      g.set(textRef.current,     { x: 70, autoAlpha: 0 });
      if (controlsRef.current) g.set(controlsRef.current, { y: 28, autoAlpha: 0 });

      ctx = g.context(() => {
        // Header blur-rise scrub
        const hdrTl = g.timeline({
          scrollTrigger: { trigger: sectionRef.current, start: 'top 88%', end: 'top 48%', scrub: 1.8 },
        });
        hdrTl.to(labelRef.current, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
        hdrTl.to(titleRef.current, { y: '0%', skewX: 0, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }, 0.25);

        // Back phone — flies in with 3D flip (y:96 preserves translate-y-24 offset)
        g.to(backPhoneRef.current, {
          x: 0, rotateY: 0, autoAlpha: 1, scale: 1, y: 96,
          duration: 1.1, ease: 'back.out(1.5)',
          scrollTrigger: { trigger: phonesRef.current, start: 'top 82%', toggleActions: 'play none none none' },
        });

        // Front phone — slightly delayed, larger bounce (y:170 > translate-y-36=144, keeps it below header)
        g.to(frontPhoneRef.current, {
          x: 0, rotateY: 0, autoAlpha: 1, scale: 1, y: 170,
          duration: 1.2, ease: 'back.out(1.7)',
          delay: 0.18,
          scrollTrigger: { trigger: phonesRef.current, start: 'top 82%', toggleActions: 'play none none none' },
        });

        // Text panel: scrub slide from right
        const textTl = g.timeline({
          scrollTrigger: { trigger: textRef.current, start: 'top 85%', end: 'top 48%', scrub: 1.8 },
        });
        textTl.to(textRef.current, { x: 0, autoAlpha: 1, duration: 1.0, ease: 'power3.out' }, 0);

        // Controls drift up — one-shot after text
        if (controlsRef.current) {
          g.to(controlsRef.current, {
            y: 0, autoAlpha: 1, duration: 0.65, ease: 'power3.out',
            scrollTrigger: { trigger: controlsRef.current, start: 'top 92%', toggleActions: 'play none none none' },
          });
        }
      }, sectionRef.current);
    });
    return () => ctx?.revert();
  }, []);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % benefits.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + benefits.length) % benefits.length);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        left: activeIndex * containerRef.current.offsetWidth,
        behavior: 'smooth'
      });
    }
  }, [activeIndex]);

  return (
    <section ref={sectionRef} className="pt-4 pb-4 md:pt-6 md:pb-6 px-4 md:px-8 lg:px-12 bg-background overflow-hidden">
      
      <div className="max-w-7xl mx-auto rounded-2xl bg-[#EBEBEB] relative overflow-hidden shadow-sm">

        <div className="px-5 sm:px-8 md:px-10 pt-6 sm:pt-8 md:pt-8 relative z-10">

          {/* Header */}
          <div className="text-center">
            <p ref={labelRef} className="text-xs uppercase tracking-[0.2em] font-medium mb-1 text-[#737373]">
              Key Benefits
            </p>
            <div className="overflow-hidden pb-1">
              <h2 ref={titleRef} className="text-2xl md:text-4xl pb-4 lg:text-5xl leading-[1.2] font-normal text-[#141414] will-change-transform">
                Why Brands Choose Us
              </h2>
            </div>
          </div>

          {/* Body */}
          <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-8 items-end">

            {/* ── Phones ── */}
            <div ref={phonesRef} className="relative flex justify-center items-end w-full will-change-transform">
              {/*
                On mobile/tablet: fixed height container so phones never
                bleed into the text below. On desktop (lg+): auto height
                so the original bleed-off-bottom effect is preserved.
              */}
              <div className="h-[300px] sm:h-[380px] md:h-[440px] md:pb-8 md:pt-8 lg:pt-0 w-full flex justify-center items-center lg:items-end overflow-hidden md:overflow-visible">
                <div className="relative flex items-end">
              {/* Back phone */}
              <div ref={backPhoneRef} className="relative z-10 lg:translate-y-24 will-change-transform">
                <IPhoneMockup
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/event-santa-stand-C5s6VnBA-5.jpg"
                  alt="Santa hologram activation at Kings Cross"
                />
              </div>
              {/* Front phone */}
              <div ref={frontPhoneRef} className="relative z-20 -ml-10 sm:-ml-14 md:-ml-18 lg:-ml-20 transition-transform duration-300 lg:translate-y-36 will-change-transform">
                <IPhoneMockup
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/event-luxe-watch-BrGmnyPJ-6.jpg"
                  alt="Luxury watch hologram display"
                />
              </div>
                </div>
              </div>
            </div>

            {/* —— Text carousel —— */}
            <div
              ref={textRef}
              className="w-full pb-4 sm:pb-6 md:pb-8 lg:pb-12 pt-2 lg:pt-0 will-change-transform"
            >
              <div className="relative flex flex-col w-full max-w-lg mx-auto lg:mx-0">
                {/* Slides */}
                <div
                  ref={containerRef}
                  className="overflow-hidden flex w-full snap-x snap-mandatory"
                  style={{ scrollbarWidth: 'none' }}
                >
                  {benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0 w-full snap-center flex flex-col items-start transition-opacity duration-500 pb-1"
                      style={{ opacity: activeIndex === index ? 1 : 0.3 }}
                    >
                      <h3 className="text-lg sm:text-xl font-normal text-[#141414] mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-[14px] sm:text-[16px] leading-[1.6] text-[#14141480] font-light">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Controls */}
                <div ref={controlsRef} className="flex items-center justify-between mt-6 sm:mt-8 will-change-transform">
                  {/* Dots */}
                  <div className="flex items-center gap-2">
                    {benefits.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={`h-[5px] rounded-full transition-all duration-300 ${
                          activeIndex === index
                            ? "bg-[#0A0A0A] w-5"
                            : "bg-[#0A0A0A]/20 w-[5px]"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>

                  {/* Arrows */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      onClick={prevSlide}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#14141426] flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all duration-300 text-[#0A0A0A]/60"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      onClick={nextSlide}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#0A0A0A]/10 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all duration-300 text-[#0A0A0A]/60"
                      aria-label="Next slide"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}