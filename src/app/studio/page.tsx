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
import ProductionGallery from "@/components/Productiongallery";
import RecentWorkCarousel from "@/components/RecentWorkCarousel";
import Image from "next/image";



export default function StudioPage() {

  const rows = [
    capabilities.slice(0, 4),   // Row 1 → 5
    capabilities.slice(4, 8),   // Row 2 → 5
    capabilities.slice(8, 12),  // Row 3 → 4
  ];

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoSectionRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLElement>(null);
  const capsRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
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
        // Showcase grid — animations removed; retain simple CSS hover effects
        // Hover interactions are handled via CSS `group-hover` on image elements.
        // Services section — per-element scrub animations

        // Showcase section text animation
        if (showcaseRef.current) {
          const showcaseLabel = showcaseRef.current.querySelector(
            '[data-svc-label]'
          );

          const showcaseHeading = showcaseRef.current.querySelector(
            '[data-svc-heading]'
          );

          const showcaseParas = showcaseRef.current.querySelectorAll(
            '[data-svc-para]'
          );

          g.set(showcaseLabel, {
            y: 35,
            autoAlpha: 0,
          });

          g.set(showcaseHeading, {
            y: 55,
            autoAlpha: 0,
            filter: 'blur(10px)',
          });

          g.set(showcaseParas, {
            y: 30,
            autoAlpha: 0,
          });

          const showcaseTl = g.timeline({
            scrollTrigger: {
              trigger: showcaseRef.current,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          });

          showcaseTl.to(
            showcaseLabel,
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              ease: 'power2.out',
            },
            0
          );

          showcaseTl.to(
            showcaseHeading,
            {
              y: 0,
              autoAlpha: 1,
              filter: 'blur(0px)',
              duration: 1,
              ease: 'power3.out',
            },
            0.15
          );

          showcaseTl.to(
            showcaseParas,
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.8,
              stagger: 0.18,
              ease: 'power2.out',
            },
            0.35
          );
        }
        if (servicesRef.current) {
          const svcLabel = servicesRef.current.querySelector('[data-svc-label]');
          const svcHeading = servicesRef.current.querySelector('[data-svc-heading]');
          const svcPara = servicesRef.current.querySelector('[data-svc-para]');
          const svcSublabel = servicesRef.current.querySelector('[data-svc-sublabel]');
          const svcItems = servicesRef.current.querySelectorAll('[data-svc-item]');

          g.set(svcLabel, { y: 35, autoAlpha: 0 });
          g.set(svcHeading, { y: 55, autoAlpha: 0, filter: 'blur(10px)' });
          g.set(svcPara, { y: 30, autoAlpha: 0 });
          g.set(svcSublabel, { y: 25, autoAlpha: 0 });
          g.set(svcItems, { x: -60, autoAlpha: 0 });

          // Header scrub
          const hTl = g.timeline({
            scrollTrigger: { trigger: servicesRef.current, start: 'top 88%', end: 'top 35%', scrub: 1.6 },
          });
          hTl.to(svcLabel, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
          hTl.to(svcHeading, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.3, ease: 'power3.out' }, 0.35);
          hTl.to(svcPara, { y: 0, autoAlpha: 1, duration: 1.0, ease: 'power2.out' }, 0.85);

          // Service items scrub — slide in from left one by one
          const iTl = g.timeline({
            scrollTrigger: { trigger: '[data-svc-left]', start: 'top 85%', end: 'bottom 50%', scrub: 1.8 },
          });
          iTl.to(svcSublabel, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'power2.out' }, 0);
          svcItems.forEach((el: Element, i: number) => {
            iTl.to(el, { x: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out' }, 0.3 + i * 0.28);
          });

          // Image — clip-path wipe up + scale reveal scrub
          // Services right image animation removed — image now renders statically
        }
        // Capabilities — scrub header + wave-burst tags
        if (capsRef.current) {
          const capsLabel = capsRef.current.querySelector('[data-caps-label]');
          const capsHeading = capsRef.current.querySelector('[data-caps-heading]');
          const tags = capsRef.current.querySelectorAll('[data-cap-tag]');

          g.set(capsLabel, { y: 35, autoAlpha: 0 });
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
          capHeadTl.to(capsLabel, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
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
        // Process steps — animate header then reveal each step in sequence
        if (processRef.current) {
          const headerLabel = processRef.current.querySelector(
            '[data-proc-header] .label-caps'
          );

          const headerTitle = processRef.current.querySelector(
            '[data-proc-header] h2'
          );

          const steps = Array.from(
            processRef.current.querySelectorAll('[data-proc-step]')
          ) as Element[];

          const nums = steps.map((s) =>
            s.querySelector('[data-proc-num]')
          );

          const titles = steps.map((s) =>
            s.querySelector('[data-proc-title]')
          );

          const descs = steps.map((s) =>
            s.querySelector('[data-proc-desc]')
          );

          const images = steps.map((s) =>
            s.querySelector('[data-proc-image]')
          );

          // INITIAL STATES
          g.set(
            [headerLabel, headerTitle, ...nums, ...titles, ...descs],
            {
              autoAlpha: 0,
              y: 24,
            }
          );

          g.set(headerTitle, {
            filter: 'blur(8px)',
            scale: 0.98,
          });

          // IMAGE INITIAL STATE
          g.set(images, {
            autoAlpha: 0,
            x: -80,
            scale: 0.95,
          });

          const procTl = g.timeline({
            scrollTrigger: {
              trigger: processRef.current,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          });

          // HEADER
          procTl.to(
            headerLabel,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.5,
              ease: 'power2.out',
            },
            0
          );

          procTl.to(
            headerTitle,
            {
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              scale: 1,
              duration: 0.8,
              ease: 'power3.out',
            },
            0.05
          );

          // NUMBERS
          procTl.to(
            nums,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.45,
              stagger: 0.5,
              ease: 'power2.out',
            },
            0.4
          );

          // TITLES
          procTl.to(
            titles,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.5,
              ease: 'power3.out',
            },
            0.5
          );

          // DESCRIPTIONS
          procTl.to(
            descs,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.5,
              ease: 'power2.out',
            },
            0.65
          );

          procTl.to(
            images,
            {
              autoAlpha: 1,
              x: 0,
              scale: 1,
              duration: 0.8,
              stagger: 0.25,
              ease: 'power3.out',
            },
            0.9
          );
        }
        // Video section animations removed — video renders statically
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
      if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => { });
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
          <span data-hero-item className="label-caps text-[#737373] text-[13px] font-medium mb-4 block tracking-[0.2em] opacity-0">DIG STUDIO</span>
          <h1 data-hero-item className="text-[#141414] mb-4 font-light text-3xl md:text-4xl lg:text-6xl leading-tight">
            Creative Studio
          </h1>
          <p data-hero-item className="text-[#737373] text-sm md:text-lg font-normal max-w-[620px] mx-auto mb-4 leading-relaxed">
            We concept, design and produce immersive brand experiences across < br className="hidden md:block" /> modern digital media environments — from HyperGram and anamorphic DOOH to AR, projection mapping, interactive installations, social-first content and large-format digital displays.
          </p>
          <div data-hero-item className="flex items-center justify-center gap-4 opacity-0">
            <a
              href="/contact"
              className=" text-[#141414] px-6 md:px-8 py-2.5 md:py-3.5 border border-[#14141433] rounded-full text-xs md:text-[15px] font-normal hover:bg-[#141414] hover:text-white transition-colors"
            >
              Start A Project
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
      <section className="py-10 md:py-16 px-6 md:px-12 lg:px-32">
        <div ref={showcaseRef} className="text-center mb-12 md:mb-16">

          {/* ── HEADER ── */}
          <div
            data-svc-header
            className="text-center mb-16 max-w-[1400px] mx-auto"
          >
            <span
              data-svc-label
              className="label-caps text-[#737373] font-medium text-xs md:text-[13px] mb-2 block tracking-[0.2em]"
            >
              CREATIVE PRODUCTION
            </span>
            <h2
              data-svc-heading
              className="text-[#141414] mb-4 font-light text-2xl md:text-5xl lg:text-5xl max-w-4xl mx-auto leading-tight"
            >
              Built For Every Screen. And Beyond Them.
            </h2>
            <p
              data-svc-para
              className="text-[#737373] text-sm md:text-lg leading-relaxed font-normal max-w-4xl mx-auto mb-4"
            >
              DIG Studio develops creative that is purpose-built for the environment it lives in. Whether the <br className="hidden md:block" />
              campaign appears in a shopping mall, train station, retail space, live event, public activation, digital 
              billboard or social feed, we create immersive content designed to stop audiences in their tracks.
            </p>
            <p
              data-svc-para
              className="text-[#737373] text-sm md:text-lg font-normal leading-relaxed mx-auto mb-4 max-w-4xl "
            >
              We are format-agnostic, production-led and engineered for real-world impact — combining creative 
              direction, 3D production, motion design and technical delivery into one end-to-end studio workflow.
            </p>
          </div>

          {/* ── CARDS GRID ── */}
          <div className="max-w-[1100px] mx-auto">
            <div
              className="grid gap-4"
              style={{
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              }}
            >
              {showcaseItems.map((item) => (
                <div
                  key={item.title}
                  className="group relative overflow-hidden rounded-2xl"
                  style={{ aspectRatio: "16 / 9" }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                  <div className="absolute bottom-4 left-4">
                    <span className="text-xs text-[#a0a0a0] font-normal block mb-1 text-start tracking-wide uppercase">
                      {item.subtitle}
                    </span>
                    <p className="text-white text-sm md:text-base font-normal leading-snug">
                      {item.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Full-Service Creative Production */}
      <section ref={servicesRef} className="py-10 md:py-24 px-6 md:px-12 lg:px-32 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div data-svc-header className="text-center mb-8">
            <span data-svc-label className="label-caps text-[#737373] font-medium text-xs md:text-[13px] mb-2 block tracking-[0.2em]">STUDIO WORKFLOW</span>
            <h2 data-svc-heading className="text-[#141414] mb-4 font-light text-2xl md:text-4xl lg:text-5xl leading-tight">Creative & Technical Production</h2>
            <p data-svc-para className="text-[#737373] text-sm md:text-lg leading-relaxed font-normal max-w-3xl mx-auto mb-16">
              Our studio combines creative direction with advanced cinematic and real-time production <br /> workflows to develop deployment-ready content for modern digital environments.
            </p>
            <span data-svc-label className="label-caps text-[#737373] font-medium text-xs md:text-[13px] block tracking-[0.2em]">PRODUCTION CAPABILITIES</span>
          </div>

          <ProductionGallery />


        </div>
      </section>

      {/* FORMATS WE CREATE FOR */}
      <section ref={capsRef} className="py-10 md:py-24 px-6 md:px-12 lg:px-32 relative overflow-hidden">
        {/* Gradient overlay from left bottom */}
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 blur-xl opacity-60" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)", borderRadius: "0 100% 0 0" }}></div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <div data-caps-header>
            <span data-caps-label className="label-caps text-[#737373] text-xs md:text-[13px] font-medium mb-4 block ">FORMATS WE CREATE FOR</span>
            <h2 data-caps-heading className="text-[#141414] mb-4 font-light text-2xl md:text-4xl lg:text-5xl leading-tight max-auto nowrap">Format-Agnostic Creative Production</h2>
            <span data-caps-label className="text-[#737373] text-sm md:text-lg font-normal max-w-2xl mx-auto">We create immersive content for:</span>
          </div>
          <div className="text-[#737373] text-sm md:text-[15px] font-light mt-8 md:mt-12 mb-2 text-center flex flex-col gap-2 md:gap-4">

            {rows.map((group, index) => (
              <div
                key={index}
                className="flex justify-center gap-1.5 md:gap-2 flex-wrap"
              >
                {group.map((cap) => (
                  <span
                    key={cap}
                    data-cap-tag
                    className="bg-[#F5F5F5] border border-[#E6E6E6] text-[#141414]
            w-[calc(50%-3px)] md:w-auto
            px-2.5 py-1 md:px-4 md:py-3 rounded-sm md:rounded-2xl
            text-xs md:text-sm font-light md:font-normal
            whitespace-nowrap overflow-hidden text-ellipsis
            text-center"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            ))}

          </div>
        </div>

        <RecentWorkCarousel />
      </section>

      {/* Process */}
      <section ref={processRef} className="py-10 md:py-24 px-6 md:px-12 lg:px-32 bg-[#141414] text-white relative overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-1/3 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 rounded-tl-full animate-blob" style={{ animationDelay: '1.5s' }}></div>
        <GradientBackground />
        <div className="max-w-7xl mx-auto relative z-10">
          <div data-proc-header className="text-center mb-16">
            <span className="label-caps text-white font-medium text-xs md:text-[13px] mb-2 block tracking-widest">REAL-WORLD ENGINEERING</span>
            <h2 className="text-white  mb-4 font-light text-2xl md:text-4xl lg:text-5xl leading-tight max-w-2xl mx-auto">Engineered For Real-World Environments</h2>
            <div className="mb-16">
              <p data-svc-para className="text-white/70 text-sm md:text-lg font-normal max-w-[900px] mx-auto mb-4">
                Immersive digital content requires more than great visuals. It must be designed around how people actually experience it — viewing distance, audience movement, dwell time, scale, lighting, screen architecture and the physical environment around it.
              </p>
              <p data-svc-para className="text-white/70 text-sm md:text-[17px] font-normal max-w-[800px] mx-auto">
                Every piece of content we create is built with the final display environment in mind, ensuring it feels native to the space and delivers maximum impact.
              </p>
            </div>


          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-start">
            {processSteps.map((step, i) => (
              <div key={step.number} data-proc-step className="relative flex flex-col">
                {i > 0 && (
                  <div className="hidden md:block absolute -left-16 top-6 w-8 h-px bg-[#E6E6E6]" />
                )}

                <div
                  data-proc-num
                  className="text-2xl md:text-5xl font-normal text-white/50 mb-2 tracking-tight"
                >
                  {step.number}
                </div>

                <h4
                  data-proc-title
                  className="text-white text-base md:text-lg font-medium mb-2"
                >
                  {step.title}
                </h4>

                <div className="min-h-22.5 md:min-h-15">
                  <p
                    data-proc-desc
                    className="text-white/50 text-xs md:text-sm font-normal leading-relaxed"
                  >
                    {step.description}
                  </p>
                </div>

                {/* IMAGE */}
                <div
                  data-proc-image
                  className="relative w-full h-32 md:h-40 overflow-hidden rounded-sm mt-1"
                >
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    quality={85}
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer
        ctaHeading="If You Can Imagine It, We Can Build It."
        ctaPara="Whether you have a campaign brief, a media placement, a launch moment or simply an ambition to create something impossible to ignore, DIG Studio can help shape the idea, visualise the experience and produce the final creative from concept to deployment."
        ctaBtnText="Start A Project"
      />
    </main>
  );
}
