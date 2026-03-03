"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { loadGSAP, prefersReducedMotion } from "@/lib/animation"

interface GallerySectionProps {
  label?: string
  title: string
  description: string
  images: (string | { src: string })[]
  headingSize?: string
}

export default function GallerySection({
  label = "GALLERY",
  title,
  description,
  images,
  headingSize = "text-2xl md:text-5xl",
}: GallerySectionProps) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then(gsap => {
      const g = gsap as any;
      if (!sectionRef.current) return;

      const labelEl  = sectionRef.current.querySelector('[data-gal-label]');
      const headingEl= sectionRef.current.querySelector('[data-gal-heading]');
      const paraEl   = sectionRef.current.querySelector('[data-gal-para]');
      const imgs     = sectionRef.current.querySelectorAll('[data-gallery-img]');
      const navBtns  = sectionRef.current.querySelectorAll('[data-gal-nav]');

      // Initial states
      g.set(labelEl,  { y: 40, autoAlpha: 0 });
      g.set(headingEl,{ y: 55, autoAlpha: 0 });
      g.set(paraEl,   { y: 35, autoAlpha: 0 });
      // Removed per-image GSAP initial states to keep gallery images static
      g.set(navBtns, { autoAlpha: 0, y: 15 });

      ctx = g.context(() => {
        // ── Header: scrub reveal
        const headTl = g.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 88%',
            end:   'top 35%',
            scrub: 1.6,
          },
        });
        headTl.to(labelEl,  { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
        headTl.to(headingEl,{ y: 0, autoAlpha: 1, duration: 1.2, ease: 'power2.out' }, 0.4);
        headTl.to(paraEl,   { y: 0, autoAlpha: 1, duration: 1.0, ease: 'power2.out' }, 0.9);

        // Per-image entrance animation removed; images render statically

        // ── Nav buttons: drift up + fade after images
        g.to(navBtns, {
          autoAlpha: 1,
          y: 0,
          duration: 0.7,
          ease: 'power2.out',
          stagger: 0.15,
          delay: 0.5,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }, sectionRef.current);
    });
    return () => ctx?.revert();
  }, []);

  const normalizedImages = images.map((img) =>
    typeof img === "string" ? img : img.src
  )

  // Scroll selected gallery item into view
  useEffect(() => {
    const container = gridRef.current as HTMLElement | null;
    const items = container?.querySelectorAll('[data-gallery-img]') ?? [];
    const el = items[galleryIndex] as HTMLElement | undefined;
    if (container && el) {
      const containerRect = container.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const offset = (el.offsetLeft) - (container.clientWidth / 2) + (el.clientWidth / 2);
      container.scrollTo({ left: offset, behavior: 'smooth' });
    }
  }, [galleryIndex]);

  return (
    <section className="relative py-10 md:py-32 px-6 md:px-12 lg:px-32">
      
      {/* Gradient Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #FAF5FF 0%, #F5F3FF 50%, #F3E8FF 100%)",
          zIndex: 0,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10" ref={sectionRef}>

        {/* Header */}
        <div className="text-center mb-12">
          <span data-gal-label className="label-caps text-xs md:text-[13px] font-medium tracking-[0.2em] text-[#737373] mb-2 block">
            {label}
          </span>

          <h2
            data-gal-heading
            className={`${headingSize} font-light text-[#141414] leading-[1.15] tracking-tight mb-2`}
          >
            {title}
          </h2>

          <p data-gal-para className="text-[#737373] text-sm md:text-lg font-normal max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="relative">
          <div className="relative">
            <div
              ref={gridRef}
              className="flex gap-4 overflow-x-auto pb-4 -mx-2 px-2 snap-x snap-mandatory touch-pan-x no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {normalizedImages.map((img, i) => (
                <div
                  key={i}
                  data-gallery-img
                  className={`shrink-0 rounded-2xl overflow-hidden aspect-[4/3] snap-center w-full sm:w-1/2 md:w-1/3`}
                >
                  <img
                    src={img}
                    alt={`Gallery ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <button
            data-gal-nav
            onClick={() =>
              setGalleryIndex((prev) => (prev - 1 + normalizedImages.length) % normalizedImages.length)
            }
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-black/5 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all z-10"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            data-gal-nav
            onClick={() => setGalleryIndex((prev) => (prev + 1) % normalizedImages.length)}
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-black/5 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all z-10"
          >
            <ChevronRight size={18} />
          </button>
        </div>

      </div>
    </section>
  )
}