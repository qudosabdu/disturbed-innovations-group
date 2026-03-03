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
      g.set(imgs, {
        y: 70,
        autoAlpha: 0,
        rotateX: 22,
        transformPerspective: 900,
        transformOrigin: 'top center',
        filter: 'blur(10px)',
      });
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

        // ── Images: 3D fold-up on enter — one-shot, staggered
        g.to(imgs, {
          y: 0,
          autoAlpha: 1,
          rotateX: 0,
          filter: 'blur(0px)',
          duration: 1.1,
          ease: 'power3.out',
          stagger: 0.18,
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        });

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
        <div
          ref={gridRef}
          className="relative"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Array.from({ length: 3 }, (_, i) =>
              normalizedImages[
                (galleryIndex + i) % normalizedImages.length
              ]
            ).map((img, i) => (
              <div
                key={i}
                data-gallery-img
                className={`rounded-2xl overflow-hidden aspect-[4/3] ${
                  i > 0 ? "hidden sm:block" : ""
                }`}
              >
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>

          {/* Navigation */}
          <button
            data-gal-nav
            onClick={() =>
              setGalleryIndex(
                (galleryIndex - 1 + normalizedImages.length) %
                  normalizedImages.length
              )
            }
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-black/5 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all z-10"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            data-gal-nav
            onClick={() =>
              setGalleryIndex(
                (galleryIndex + 1) % normalizedImages.length
              )
            }
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-black/5 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all z-10"
          >
            <ChevronRight size={18} />
          </button>
        </div>

      </div>
    </section>
  )
}