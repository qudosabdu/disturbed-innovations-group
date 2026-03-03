"use client";

import React, { useRef, useState, useEffect } from "react";
import { loadGSAP, prefersReducedMotion } from "@/lib/animation";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Assets from "@/lib/assests";
import { sub } from "date-fns";
import VideoHero from "@/components/sections/VideoHero";
import GradientBackground from "@/components/GradientBackground";
import { showcaseItems, services, capabilities, processSteps } from '@/lib/data';



export default function StudioPage() {

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroRef     = useRef<HTMLDivElement>(null);
  const videoSectionRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const capsRef     = useRef<HTMLElement>(null);
  const processRef  = useRef<HTMLElement>(null);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    loadGSAP().then((gsap) => {
      const g = gsap as any;
      // Hero — immediate (above fold)
      if (heroRef.current) {
        const items = heroRef.current.querySelectorAll('[data-hero-item]');
        g.set(items, { autoAlpha: 0, y: 20 });
        g.to(items, { autoAlpha: 1, y: 0, duration: 0.65, ease: 'power3.out', stagger: 0.09, delay: 0.1 });
      }
      ctx = g.context(() => {
        // Showcase grid — 3D tilt-rise cards + per-element inner reveals
        if (showcaseRef.current) {
          const cards    = showcaseRef.current.querySelectorAll('[data-showcase-card]');
          const imgs     = showcaseRef.current.querySelectorAll('[data-sc-img]');
          const subtitles= showcaseRef.current.querySelectorAll('[data-sc-subtitle]');
          const titles   = showcaseRef.current.querySelectorAll('[data-sc-title]');

          // Cards: 3D tilt-rise staggered entrance
          cards.forEach((card: Element, i: number) => {
            g.set(card, {
              y: 90,
              autoAlpha: 0,
              rotateX: 18,
              scale: 0.88,
              transformPerspective: 1000,
              transformOrigin: 'bottom center',
              filter: 'blur(6px)',
            });
          });
          g.set(imgs,      { scale: 1.16, autoAlpha: 0 });
          g.set(subtitles, { y: 22, autoAlpha: 0 });
          g.set(titles,    { y: 30, autoAlpha: 0, filter: 'blur(8px)' });

          // Cards scrub timeline
          const cardTl = g.timeline({
            scrollTrigger: {
              trigger: showcaseRef.current,
              start: 'top 90%',
              end:   'top 30%',
              scrub: 2,
            },
          });
          cards.forEach((card: Element, i: number) => {
            cardTl.to(card, {
              y: 0, autoAlpha: 1, rotateX: 0, scale: 1, filter: 'blur(0px)',
              duration: 1.4, ease: 'power3.out',
            }, i * 0.35);
          });

          // Image zoom-out, one-shot staggered
          g.to(imgs, {
            scale: 1, autoAlpha: 1,
            duration: 1.4, ease: 'power3.out', stagger: 0.2,
            scrollTrigger: { trigger: showcaseRef.current, start: 'top 88%', toggleActions: 'play none none none' },
          });

          // Subtitles slide up, one-shot
          g.to(subtitles, {
            y: 0, autoAlpha: 1,
            duration: 0.7, ease: 'power2.out', stagger: 0.2, delay: 0.25,
            scrollTrigger: { trigger: showcaseRef.current, start: 'top 82%', toggleActions: 'play none none none' },
          });

          // Titles blur-dissolve up, one-shot
          g.to(titles, {
            y: 0, autoAlpha: 1, filter: 'blur(0px)',
            duration: 0.9, ease: 'power3.out', stagger: 0.2, delay: 0.4,
            scrollTrigger: { trigger: showcaseRef.current, start: 'top 82%', toggleActions: 'play none none none' },
          });
        }
        // Services section — per-element scrub animations
        if (servicesRef.current) {
          const svcLabel   = servicesRef.current.querySelector('[data-svc-label]');
          const svcHeading = servicesRef.current.querySelector('[data-svc-heading]');
          const svcPara    = servicesRef.current.querySelector('[data-svc-para]');
          const svcSublabel= servicesRef.current.querySelector('[data-svc-sublabel]');
          const svcItems   = servicesRef.current.querySelectorAll('[data-svc-item]');
          const svcImg     = servicesRef.current.querySelector('[data-svc-right]');

          g.set(svcLabel,   { y: 35, autoAlpha: 0 });
          g.set(svcHeading, { y: 55, autoAlpha: 0, filter: 'blur(10px)' });
          g.set(svcPara,    { y: 30, autoAlpha: 0 });
          g.set(svcSublabel,{ y: 25, autoAlpha: 0 });
          g.set(svcItems,   { x: -60, autoAlpha: 0 });
          g.set(svcImg,     { scale: 0.88, autoAlpha: 0, clipPath: 'inset(100% 0% 0% 0% round 16px)' });

          // Header scrub
          const hTl = g.timeline({
            scrollTrigger: { trigger: servicesRef.current, start: 'top 88%', end: 'top 35%', scrub: 1.6 },
          });
          hTl.to(svcLabel,   { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
          hTl.to(svcHeading, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.3, ease: 'power3.out' }, 0.35);
          hTl.to(svcPara,    { y: 0, autoAlpha: 1, duration: 1.0, ease: 'power2.out' }, 0.85);

          // Service items scrub — slide in from left one by one
          const iTl = g.timeline({
            scrollTrigger: { trigger: '[data-svc-left]', start: 'top 85%', end: 'bottom 50%', scrub: 1.8 },
          });
          iTl.to(svcSublabel, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'power2.out' }, 0);
          svcItems.forEach((el: Element, i: number) => {
            iTl.to(el, { x: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' }, 0.3 + i * 0.28);
          });

          // Image — clip-path wipe up + scale reveal scrub
          const imgTl = g.timeline({
            scrollTrigger: { trigger: svcImg, start: 'top 90%', end: 'bottom 55%', scrub: 2 },
          });
          imgTl.to(svcImg, {
            scale: 1, autoAlpha: 1,
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            duration: 2, ease: 'power2.out',
          }, 0);
        }
        // Capabilities — scrub header + wave-burst tags
        if (capsRef.current) {
          const capsLabel   = capsRef.current.querySelector('[data-caps-label]');
          const capsHeading = capsRef.current.querySelector('[data-caps-heading]');
          const tags        = capsRef.current.querySelectorAll('[data-cap-tag]');

          g.set(capsLabel,   { y: 35, autoAlpha: 0 });
          g.set(capsHeading, { y: 55, autoAlpha: 0, filter: 'blur(12px)', scale: 0.95 });
          g.set(tags, {
            scale: 0.4,
            autoAlpha: 0,
            rotation: () => Math.random() * 30 - 15,
            y: () => 20 + Math.random() * 30,
          });

          // Header: scrub rise
          const capHeadTl = g.timeline({
            scrollTrigger: { trigger: capsRef.current, start: 'top 88%', end: 'top 40%', scrub: 1.6 },
          });
          capHeadTl.to(capsLabel,   { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
          capHeadTl.to(capsHeading, { y: 0, autoAlpha: 1, filter: 'blur(0px)', scale: 1, duration: 1.4, ease: 'power3.out' }, 0.35);

          // Tags: scale+rotation pop-in, wave ripple from center, one-shot
          g.to(tags, {
            scale: 1,
            autoAlpha: 1,
            rotation: 0,
            y: 0,
            duration: 0.75,
            ease: 'back.out(1.7)',
            stagger: {
              each: 0.06,
              from: 'center',
              grid: 'auto',
            },
            scrollTrigger: {
              trigger: capsRef.current,
              start: 'top 72%',
              toggleActions: 'play none none none',
            },
          });
        }
        // Process steps — stagger y
        if (processRef.current) {
          const heading = processRef.current.querySelector('[data-proc-header]');
          const steps   = processRef.current.querySelectorAll('[data-proc-step]');
          g.set([heading, ...Array.from(steps)], { autoAlpha: 0, y: 30 });
          g.timeline({ scrollTrigger: { trigger: processRef.current, start: 'top 78%', toggleActions: 'play none none none' } })
            .to([heading, ...Array.from(steps)], { autoAlpha: 1, y: 0, duration: 0.65, ease: 'expo.out', stagger: 0.1 });
        }
        // 3D Video Section — clip-path curtain wipe + scale zoom-out + parallax
        if (videoSectionRef.current) {
          const wrap  = videoSectionRef.current.querySelector('[data-video-wrap]');
          const inner = videoSectionRef.current.querySelector('[data-video-inner]');
          const badge = videoSectionRef.current.querySelector('[data-video-badge]');
          const spkr  = videoSectionRef.current.querySelector('[data-video-speaker]');

          g.set(wrap,  { clipPath: 'inset(12% 6% 12% 6% round 24px)', autoAlpha: 0 });
          g.set(inner, { scale: 1.18 });
          g.set(badge, { autoAlpha: 0, y: 20 });
          g.set(spkr,  { autoAlpha: 0, scale: 0.6 });

          const vtl = g.timeline({
            scrollTrigger: {
              trigger: videoSectionRef.current,
              start: 'top 88%',
              end:   'top 20%',
              scrub: 2,
            },
          });
          vtl.to(wrap,  { clipPath: 'inset(0% 0% 0% 0% round 0px)', autoAlpha: 1, duration: 2, ease: 'power2.inOut' }, 0);
          vtl.to(inner, { scale: 1, duration: 2, ease: 'power2.out' }, 0);
          vtl.to(badge, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, 1.2);
          vtl.to(spkr,  { autoAlpha: 1, scale: 1, duration: 0.7, ease: 'back.out(1.8)' }, 1.5);

          // Subtle parallax depth while scrolling through
          g.to(inner, {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: videoSectionRef.current,
              start: 'top bottom',
              end:   'bottom top',
              scrub: true,
            },
          });
        }
      });
    });
    return () => ctx?.revert();
  }, []);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = isMuted;
  }, [isMuted]);

  function toggleMute() {
    if (!videoRef.current) return;
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    videoRef.current.muted = newMuted;
    videoRef.current.volume = 1;
    if (!newMuted) {
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => {});
    }
  }

  function SpeakerToggle() {
    return (
      <button
        onClick={toggleMute}
        aria-pressed={!isMuted}
        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        className="w-11 h-11 rounded-full bg-white/90 flex items-center justify-center shadow-md hover:scale-105 transition-transform"
      >
        {isMuted ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-[#141414]">
            <path d="M9 9v6h4l5 5V4l-5 5H9z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
            <line x1="1" y1="1" x2="23" y2="23" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-[#141414]">
            <path d="M9 9v6h4l5 5V4l-5 5H9z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 9a4 4 0 0 1 0 6" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17.5 6.5a8 8 0 0 1 0 11" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Header forceWhiteBg={true} />

      {/* Hero */}
      <section className="relative pt-32 pb-20  text-center px-6 overflow-hidden">
        {/* Color Overlays */}
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#FECDD399] rounded-full blur-3xl opacity-90 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#FBCFE880] rounded-full blur-3xl opacity-75 animate-blob" style={{ animationDelay: '2s' }}></div>
        
        <div ref={heroRef} className="max-w-3xl mx-auto relative z-10">
          <span data-hero-item className="label-caps text-[#737373] text-[13px] font-medium mb-4 block tracking-[0.2em]">FULL PRODUCTION SERVICES</span>
          <h1 data-hero-item className="text-[#141414] mb-4 font-light text-3xl md:text-4xl lg:text-6xl leading-tight">
            Where creativity meets technology
          </h1>
          <p data-hero-item className="text-[#737373] text-sm md:text-[17px] font-normal max-w-xl mx-auto mb-4 leading-relaxed">
            From concept to execution, we create stunning 3D content and immersive visual experiences that captivate audiences worldwide.
          </p>
          <div data-hero-item className="flex items-center justify-center gap-4">
            <a
              href="/contact"
              className=" text-[#141414] px-6 md:px-8 py-2.5 md:py-3.5 border border-[#14141433] rounded-full text-xs md:text-[15px] font-normal hover:bg-[#141414] hover:text-white transition-colors"
            >
              Start a Project
            </a>
            <a
              href="/projects"
              className="border border-[#14141433] text-[#141414] px-6 md:px-8 py-2.5 md:py-3.5 rounded-full text-xs md:text-[15px] font-normal hover:bg-[#0A0A0A] hover:text-white transition-colors"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* 3D Video Section  */}
      <section ref={videoSectionRef} className="overflow-hidden">
        <div data-video-wrap className="relative w-full h-75 md:h-112.5 lg:h-150 overflow-hidden will-change-transform">
          <video
            data-video-inner
            ref={videoRef}
            id="studio-showreel"
            src="/assets/videos/Animation-Showreel.webm"
            className="absolute inset-0 w-full h-full object-cover will-change-transform"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          {/* Label badge */}
          <div data-video-badge className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
            <span className="text-white text-xs font-medium tracking-widest uppercase">3D Showreel</span>
          </div>
          {/* Speaker control (bottom-right) */}
          <div data-video-speaker className="absolute bottom-4 right-4">
            <SpeakerToggle />
          </div>
        </div>
      </section>

      {/* Showcase Grid */}
      <section className="py-10 md:py-20 px-6 md:px-12 lg:px-32">
        <div ref={showcaseRef} className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {showcaseItems.map((item) => (
              <div
                key={item.title}
                data-showcase-card
                className="group relative overflow-hidden will-change-transform"
                style={{ width: '100%', height: '400px', borderRadius: '16px' }}
                onMouseEnter={(e) => {
                  if (prefersReducedMotion()) return;
                  loadGSAP().then((g) => (g as any).to(e.currentTarget, { scale: 1.03, duration: 0.35, ease: 'power2.out', overwrite: 'auto' }));
                }}
                onMouseLeave={(e) => {
                  if (prefersReducedMotion()) return;
                  loadGSAP().then((g) => (g as any).to(e.currentTarget, { scale: 1, duration: 0.45, ease: 'power2.inOut', overwrite: 'auto' }));
                }}
              >
                <img
                  data-sc-img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span data-sc-subtitle className="text-sm text-[#737373] font-normal block mb-1">{item.subtitle}</span>
                  <p data-sc-title className="text-white text-sm md:text-xl font-medium">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Service Creative Production */}
      <section ref={servicesRef} className="py-10 md:py-24 px-6 md:px-12 lg:px-32 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div data-svc-header className="text-center mb-16">
            <span data-svc-label className="label-caps text-[#737373] font-medium text-xs md:text-[13px] mb-4 block tracking-[0.2em]">WHAT WE DO</span>
            <h2 data-svc-heading className="text-[#141414] mb-4 font-light text-xl md:text-5xl lg:text-6xl">Full-Service Creative Production</h2>
            <p data-svc-para className="text-[#737373] text-sm md:text-[17px] font-normal max-w-2xl mx-auto">
              Our in-house creative team brings your vision to life with cutting-edge technology and artistic excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Services List */}
            <div data-svc-left>
              <span data-svc-sublabel className="label-caps text-[#737373] font-medium text-[13px] mb-8 block tracking-[0.2em]">ALL SERVICES</span>
              <div className="flex flex-col">
                {services.map((service) => (
                  <button
                    key={service}
                    data-svc-item
                    className="text-left py-4 md:py-5 border-t border-[#141414]/10 text-base md:text-lg lg:text-3xl text-[#141414] hover:text-[#737373] font-light"
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>

            {/* Image */}
            <div data-svc-right className="rounded-2xl overflow-hidden">
              <img
                src={Assets.StudioService.src}
                alt="Creative production"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section ref={capsRef} className="py-10 md:py-24 px-6 md:px-12 lg:px-32 relative overflow-hidden">
        {/* Gradient overlay from left bottom */}
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 blur-xl opacity-60" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)", borderRadius: "0 100% 0 0" }}></div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <div data-caps-header>
            <span data-caps-label className="label-caps text-[#737373] text-xs md:text-[13px] font-medium mb-4 block tracking-[0.2em]">CAPABILITIES</span>
            <h2 data-caps-heading className="text-[#141414] mb-8 md:mb-16 text-2xl md:text-5xl lg:text-6xl font-light">Everything you need, in-house</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {capabilities.map((cap) => (
              <span
                key={cap}
                data-cap-tag
                className="bg-[#F5F5F5] border border-[#E6E6E6] text-[#141414] px-4 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl text-sm font-normal md:font-medium flex items-center justify-center min-w-30 md:min-w-55"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section ref={processRef} className="py-10 md:py-24 px-6 md:px-12 lg:px-32 bg-[#141414] text-white relative overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-1/3 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 rounded-tl-full animate-blob" style={{ animationDelay: '1.5s' }}></div>
        <GradientBackground />
        <div className="max-w-7xl mx-auto relative z-10">
          <div data-proc-header className="text-center mb-16">
            <span className="label-caps text-white font-medium text-xs md:text-[13px] mb-4 block tracking-widest">OUR PROCESS</span>
            <h2 className="text-white font-light text-2xl md:text-4xl lg:text-5xl mb-16">From concept to creation</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <div key={step.number} data-proc-step className="relative">
                {i > 0 && (
                  <div className="hidden md:block absolute -left-16 top-6 w-8 h-px bg-[#E6E6E6]" />
                )}
                <div className="text-2xl md:text-5xl font-light text-white/50 mb-4 tracking-tight">
                  {step.number}
                </div>
                <h4 className="text-white text-base md:text-lg font-medium mb-2">{step.title}</h4>
                <p className="text-white/50 text-xs md:text-sm font-normal leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
