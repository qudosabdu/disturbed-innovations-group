"use client";

import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Assets from '@/lib/assests';
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';

const BrandServicesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    loadGSAP().then((gsap) => {
      if (!sectionRef.current) return;
      const g = gsap as any;

      // ── Left col elements ──
      const bsLabel = sectionRef.current.querySelector('[data-bs-label]');
      const bsHeading = sectionRef.current.querySelector('[data-bs-heading]');
      const bsPara = sectionRef.current.querySelector('[data-bs-para]');
      g.set(bsLabel, { y: 32, autoAlpha: 0 });
      g.set(bsHeading, { y: 65, autoAlpha: 0, filter: 'blur(12px)' });
      g.set(bsPara, { x: -55, autoAlpha: 0 });

      // ── Right cards ──
      // Right-side cards are intentionally left static; no GSAP entrance/tilt animations.

      ctx = g.context(() => {
        // Left col: heading blur-rise scrub
        const leftTl = g.timeline({
          scrollTrigger: { trigger: leftRef.current, start: 'top 88%', end: 'top 40%', scrub: 1.8 },
        });
        leftTl.to(bsLabel, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
        leftTl.to(bsHeading, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }, 0.28);

        // Paragraph: scrub slide from left
        const paraTl = g.timeline({
          scrollTrigger: { trigger: '[data-bs-para]', start: 'top 88%', end: 'bottom 55%', scrub: 1.8 },
        });
        paraTl.to(bsPara, { x: 0, autoAlpha: 1, duration: 1.0, ease: 'power3.out' }, 0);

        // Right-side cards: animations removed — they remain static.
      }, sectionRef.current);
    });
    return () => ctx?.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-white py-12 md:py-24 px-6 md:px-12 lg:px-32 overflow-hidden relative">
      {/* Overlay from Top Right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top right, rgba(110, 12, 195, 0.2) 0%, transparent 40%)' }}
      />
      {/* Overlay from Bottom Left */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom left, rgba(110, 12, 195, 0.2) 0%, transparent 40%)' }}
      />

      <div className="max-w-[1280px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-24">

          {/* ── Left Content ── */}
          <div ref={leftRef} className="w-full lg:w-1/2 will-change-transform">
            <p data-bs-label className="text-[13px] font-light text-[#737373] leading-[28px] mt-2">
              Experiential Innovation Built for Real World Impact
            </p>
            <h2 data-bs-heading className="text-2xl sm:text-3xl md:text-4xl font-normal leading-tight text-[#141414CC] tracking-[-0.02em] mb-6 md:mb-8">
              Technology driven experiences designed to be seen, felt, filmed, and remembered.
            </h2>
            <p data-bs-para className="text-[15px] md:text-[17px] font-light text-[#737373] leading-[1.6] mb-8 md:mb-10 max-w-[500px]">
              We create bold experiential moments across retail, live events, public spaces, music, sampling activations, and bespoke brand experiences. Using a wide range of immersive technologies alongside our own proprietary innovations currently in development, we design experiences that capture attention, spark conversation, and create lasting impact. From concept and creative through production, fabrication, installation, logistics, staffing, content capture, social amplification, and live delivery, our team manages every detail from start to finish.
            </p>
          </div>

          {/* ── Right Cards ── */}
          <div ref={rightRef} className="w-full lg:w-1/2">
            <div className="flex flex-col gap-4">

              {/* Top row — two equal cards */}
              <div className="grid grid-cols-2 gap-4">

                {/* Hypergram Card */}
                <div
                  data-svc-card
                  className="group relative rounded-[10px] overflow-hidden cursor-pointer will-change-transform"
                  style={{
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    aspectRatio: '1 / 1',
                  }}
                >
                  <div data-svc-card-img className="absolute inset-0 will-change-transform" style={{ backgroundImage: `url(${Assets.Spaceman.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  <div
                    className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                    style={{ background: 'linear-gradient(180deg, rgba(20, 20, 20, 0) 3.11%, #141414 88.76%)' }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: 'linear-gradient(180deg, rgba(10, 10, 10, 0.55) 0%, #0d0d0d 100%)' }}
                  />
                  <div className="relative z-10 flex flex-col justify-end h-full p-4 md:p-6">
                    <div data-svc-card-logo className="mb-2">
                      <Image
                        src={Assets.HyperGram}
                        alt="Hypergram"
                        width={140}
                        height={28}
                        className="object-contain w-[90px] md:w-[140px]"
                      />
                    </div>
                    <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-[80px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
                      <p className="text-[11px] md:text-[13px] font-light text-white/80 leading-[1.5] mb-2">
                        8K ultra-HD holographic displays that captivate audiences with stunning visual experiences.
                      </p>
                    </div>
                    <a data-svc-card-link href="/hypergram" className="text-[11px] md:text-[13px] font-normal text-white flex items-center gap-1 hover:underline">
                      Learn more <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Hypertouch Card */}
                <div
                  data-svc-card
                  className="group transform translated relative rounded-[10px] overflow-hidden cursor-pointer will-change-transform"
                  style={{
                    backgroundSize: 'contain',
                    backgroundPosition: 'center',
                    aspectRatio: '1 / 1',
                    
                  }}
                >
                  <div data-svc-card-img className="absolute inset-0 will-change-transform" style={{ backgroundImage: `url(${Assets.Hyper2.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  <div
                    className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                    style={{ background: ' linear-gradient(180deg, rgba(20, 20, 20, 0) 3.11%, #141414 88.76%)' }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: 'linear-gradient(180deg, rgba(10, 10, 10, 0.55) 0%, #0d0d0d 100%)' }}
                  />
                  <div className="relative z-10 flex flex-col justify-end h-full p-4 md:p-6">
                    <div data-svc-card-logo className="mb-2">
                      <Image
                        src={Assets.HyperTouch}
                        alt="Hypertouch"
                        width={140}
                        height={28}
                        className="object-cover w-[90px] md:w-[140px]"
                      />
                    </div>
                    <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-[80px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
                      <p className="text-[11px] md:text-[13px] font-light text-white/80 leading-[1.5] mb-2">
                        Interactive augmented reality activations that transform brand engagement.
                      </p>
                    </div>
                    <a data-svc-card-link href="/hypertouch" className="text-[11px] md:text-[13px] font-normal text-white flex items-center gap-1 hover:underline">
                      Learn more <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom full-width card */}
              <div
                data-svc-card
                className="group relative rounded-[10px] overflow-hidden cursor-pointer w-full pt-12 will-change-transform"
                style={{ minHeight: '170px' }}
              >
                <div data-svc-card-img className="absolute inset-0 will-change-transform" style={{ backgroundImage: `url(${Assets.Hyper3.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div
                  className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                  style={{ background: 'linear-gradient(180deg, rgba(20, 20, 20, 0) 3.11%, #141414 88.76%)' }}
                />
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: 'linear-gradient(180deg, rgba(10, 10, 10, 0.55) 0%, #0d0d0d 100%)' }}
                />
                <div className="relative z-10 flex flex-col justify-end min-h-[130px] p-4 md:p-6">
                  <p data-svc-card-logo className="text-[10px] font-medium tracking-[0.15em] uppercase text-white/70 mb-1">
                    New Innovation
                  </p>
                  <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-[60px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
                    <p className="text-[11px] md:text-[13px] font-light text-white/80 leading-[1.5] mb-2">
                      Exciting new Innovation coming soon
                    </p>
                  </div>
                  <div data-svc-card-link className="text-[11px] md:text-[13px] font-normal text-white flex items-center gap-1">
                    Stay Tuned <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BrandServicesSection;