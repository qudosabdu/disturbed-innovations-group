"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Assets from '@/lib/assests';
import BrandServicesSection from './brand-services-section';
import FloatingSpotlight from '../FloatingSpotlight';
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';
import GradientBackground from '../GradientBackground';

const Philosophy = () => {
  const approachCards = [
    {
      icon: <Image src={Assets.ArrowOne} alt="Arrow" width={20} height={20} className="text-[#FF7E33]" />,
      // title: "Creative Thinking. Technical Execution",
      title: "DIG creates experiences that audiences can't ignore.",
      // description: "Bold ideas mean nothing without flawless delivery. Our team combines creativity, innovation, and technical expertise to bring standout experiences to life.",
      description: "Combining immersive technology, creative innovation, and flawless execution, we deliver high-impact activations across live events, retail, entertainment, public spaces, and cultural moments worldwide. Built to be remembered. Designed to be shared. Engineered to deliver results.",
    },
    {
      icon: <Image src={Assets.ArrowTwo} alt="Arrow" width={20} height={20} className="text-[#FF7E33]" />,
      title: "Ultra-fast turnaround times",
      // description: "Rapid execution without compromising on quality.",
      description: "Speed matters when opportunities are limited. Our agile global team, streamlined workflows, and trusted production partners allow us to move from concept to live activation at pace, without compromising creativity, quality, or attention to detail.",
    },
    {
      icon: <Image src={Assets.ArrowThree} alt="Arrow" width={20} height={20} className="text-[#FF7E33]" />,
      title: "Flexible partnership models",
      // description: "Scalable solutions that adapt to your brand's needs.",
      description: "Every brand is different. Whether you need end-to-end campaign delivery, specialist creative support, production expertise, or a long-term strategic partner, we build scalable solutions tailored to your goals, timelines, and budget.",
    },
  ];

  const serviceCards = [
    {
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/logo-hypergram-ZdqlpzZs-13.png",
      title: "Holographic Displays",
      description: "8K ultra-HD holographic displays that captivate audiences with stunning visual experiences.",
      link: "/hypergram",
      theme: "light",
    },
    {
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/logo-hypertouch-CjYiJt0r-14.png",
      title: "AR Experiences",
      description: "Interactive augmented reality activations that transform brand engagement.",
      link: "/hypertouch",
      theme: "light",
    },
    {
      title: "New Innovation",
      description: "Something extraordinary is in the works. A groundbreaking technology that will redefine experiential marketing.",
      isDark: true,
      badge: "STAY TUNED",
    },
  ];

  const [isMobile, setIsMobile] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sectionRef   = useRef<HTMLElement>(null);
  const headerRef    = useRef<HTMLDivElement>(null);
  const cardsRef     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    loadGSAP().then((gsap) => {
      if (!sectionRef.current) return;
      const g = gsap as any;

      // ── Header elements initial states ──
      const philLabel   = sectionRef.current.querySelector('[data-phil-label]');
      const philHeading = sectionRef.current.querySelector('[data-phil-heading]');
      const philSub     = sectionRef.current.querySelector('[data-phil-sub]');
      g.set(philLabel,   { y: 32, autoAlpha: 0 });
      g.set(philHeading, { y: 60, autoAlpha: 0, filter: 'blur(12px)' });
      g.set(philSub,     { y: 28, autoAlpha: 0 });

      // ── Cards initial states ──
      const cards = cardsRef.current?.querySelectorAll('[data-phil-card]') ?? [];
      const tiltDirs = [
        { x: -80, rotateY: -18, rotation: -3 },
        { y:  80, rotateX:  16, rotation:  0 },
        { x:  80, rotateY:  18, rotation:  3 },
      ];
      cards.forEach((card, i) => {
        const d = tiltDirs[i] ?? { y: 60 };
        g.set(card, { ...d, autoAlpha: 0, scale: 0.88, transformPerspective: 900, transformOrigin: 'center bottom' });
        const icon  = card.querySelector('[data-phil-icon]');
        const title = card.querySelector('[data-phil-title]');
        const desc  = card.querySelector('[data-phil-desc]');
        if (icon)  g.set(icon,  { scale: 0.4, autoAlpha: 0, rotation: -20 });
        if (title) g.set(title, { y: 22, autoAlpha: 0, filter: 'blur(8px)' });
        if (desc)  g.set(desc,  { x: -28, autoAlpha: 0 });
      });

      ctx = g.context(() => {
        // Header blur-rise scrub
        const hdrTl = g.timeline({
          scrollTrigger: { trigger: sectionRef.current, start: 'top 88%', end: 'top 46%', scrub: 1.8 },
        });
        hdrTl.to(philLabel,   { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
        hdrTl.to(philHeading, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }, 0.25);
        hdrTl.to(philSub,     { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power2.out' }, 0.55);

        // Cards: staggered 3D tilt-rise, with inner element cascade per card
        cards.forEach((card, i) => {
          const icon  = card.querySelector('[data-phil-icon]');
          const title = card.querySelector('[data-phil-title]');
          const desc  = card.querySelector('[data-phil-desc]');

          const tl = g.timeline({
            delay: i * 0.16,
            scrollTrigger: { trigger: cardsRef.current, start: 'top 82%', toggleActions: 'play none none none' },
          });
          tl.to(card,  { x: 0, y: 0, rotateX: 0, rotateY: 0, rotation: 0, autoAlpha: 1, scale: 1, duration: 1.0, ease: 'back.out(1.4)' }, 0);
          if (icon)  tl.to(icon,  { scale: 1, autoAlpha: 1, rotation: 0, duration: 0.5, ease: 'back.out(2.2)' }, 0.38);
          if (title) tl.to(title, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.65, ease: 'power3.out' }, 0.55);
          if (desc)  tl.to(desc,  { x: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out' }, 0.72);
        });
      }, sectionRef.current);
    });
    return () => ctx?.revert();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767.98px)');
    const onChange = (e: MediaQueryListEvent | MediaQueryList) => setIsMobile('matches' in e ? e.matches : mq.matches);
    setIsMobile(mq.matches);
    if ('addEventListener' in mq) mq.addEventListener('change', onChange as any);
    else mq.addListener(onChange as any);
    return () => {
      if ('removeEventListener' in mq) mq.removeEventListener('change', onChange as any);
      else mq.removeListener(onChange as any);
    };
  }, []);

  // scroll to activeIndex when it changes
  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.scrollTo({ left: activeIndex * containerRef.current.offsetWidth, behavior: 'smooth' });
  }, [activeIndex]);

  // auto-advance on mobile every 3s
  useEffect(() => {
    if (!isMobile) return;
    const id = setInterval(() => setActiveIndex((p) => (p + 1) % approachCards.length), 3000);
    return () => clearInterval(id);
  }, [isMobile]);

  return (
    <div className="w-full">

      {/* DIG Approach Section - Dark Theme */}
      <section
        ref={sectionRef}
        className="bg-[#0F0F0F] py-14 md:py-24 px-6 md:px-12 lg:px-32 relative overflow-hidden"
        style={{ perspective: '800px' }}
      >
        {/* <FloatingSpotlight 
          color1="#00D9FF" 
          color2="#00D9FF99"
          duration1={45}
          duration2={50}
          size1={400}
          size2={450}
          blur={40}
        /> */}

        <GradientBackground />

        <div className="max-w-[1280px] mx-auto relative z-10">
          <div ref={headerRef} className="text-center mb-10">
            <p data-phil-label className="text-[13px] font-medium tracking-[1.3px] leading-[22.1px] uppercase text-[#FFFFFF99] mb-2">
              Our Philosophy
            </p>
            <h2 data-phil-heading className="text-2xl md:text-5xl font-light text-white tracking-[-0.01em] mb-2">
              The DIG Approach
            </h2>
            <p data-phil-sub className="text-lg font-normal text-[#FFFFFF99] leading-[28px] max-w-150 mx-auto">
              Top creative global talent
            </p>
          </div>

          {isMobile ? (
            <div className="w-full">
              <div
                ref={containerRef}
                className="flex overflow-hidden w-full snap-x snap-mandatory touch-pan-x"
                style={{ scrollbarWidth: 'none' }}
              >
                {approachCards.map((card, index) => (
                  <div key={index} className="flex-shrink-0 w-full snap-center px-6">
                    <div className="bg-white/5 backdrop-blur-[12px] border border-white/10 p-8 rounded-[16px] flex flex-col items-start">
                      <div className="w-[40px] h-[40px] rounded-full bg-[#383838] flex items-center justify-center mb-6 border border-white/10">
                        {card.icon}
                      </div>
                      <h3 className="text-lg font-normal text-white mb-2">{card.title}</h3>
                      <p className="text-sm font-light text-[#FFFFFF99] leading-[1.6]">{card.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-2 mt-4">
                {approachCards.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`h-[5px] rounded-full transition-all duration-300 ${
                      activeIndex === index ? 'bg-[#737373] w-5' : 'bg-[#737373] w-[5px]'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6" style={{ transformStyle: 'preserve-3d' }}>
              {approachCards.map((card, index) => (
                <div
                  key={index}
                  data-phil-card
                  className="bg-white/5 backdrop-blur-[12px] border border-white/10 p-10 rounded-[16px] flex flex-col items-start will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                  onMouseEnter={(e) => {
                    if (prefersReducedMotion()) return;
                    loadGSAP().then((g) => (g as any).to(e.currentTarget, { y: -8, boxShadow: '0 24px 60px rgba(0,0,0,0.5)', backgroundColor: 'rgba(255,255,255,0.10)', duration: 0.35, ease: 'power2.out', overwrite: 'auto' }));
                  }}
                  onMouseLeave={(e) => {
                    if (prefersReducedMotion()) return;
                    loadGSAP().then((g) => (g as any).to(e.currentTarget, { y: 0, boxShadow: 'none', backgroundColor: 'rgba(255,255,255,0.05)', duration: 0.45, ease: 'power2.inOut', overwrite: 'auto' }));
                  }}
                >
                  <div className="w-[40px] h-[40px] rounded-full bg-[#383838] flex items-center justify-center mb-8 border border-white/10">
                    <span data-phil-icon className="contents">{card.icon}</span>
                  </div>
                  <h3 data-phil-title className="text-lg font-normal text-white mb-3 max-w-[230px] max-w-auto">{card.title}</h3>
                  <p data-phil-desc className="text-sm font-light text-[#FFFFFF99] leading-[1.6]">{card.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>


    </div>
  );
};

export default Philosophy;