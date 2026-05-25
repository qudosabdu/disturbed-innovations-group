"use client";

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Assets from '@/lib/assests';
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';

interface LocationCardProps {
  title: string;
  description: string;
  image: string;
}

const locations: LocationCardProps[] = [
  {
    title: "Shopping Malls",
    description: "High-traffic retail environments",
    image: Assets.ShoppingMall.src,
  },
  {
    title: "Train Stations",
    description: "Commuter touchpoints",
    image: Assets.TrainStation.src,
  },
  {
    title: "Music Events",
    description: "Festival & concert activations",
    image: Assets.MusicEvents.src,
  },
  {
    title: "Sports Arenas",
    description: "High-energy fan engagement",
    image: Assets.SportArena.src,
  },
  {
    title: "Corporate Events",
    description: "B2B brand experiences",
    image: Assets.CoorporateEvents.src,
  },
  {
    title: "Outdoor Spaces",
    description: "Public space activations",
    image: Assets.OutdoorSpaces,
  },
];

const LocationActivationsAbout = () => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - 400 : scrollLeft + 400;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then(gsap => {
      const g = gsap as any;
      ctx = g.context(() => {
        if (!sectionRef.current) return;
        // Heading stagger
        g.fromTo('[data-la-header]', { autoAlpha: 0, y: 8 }, {
          autoAlpha: 1, y: 0, duration: 0.6, ease: 'expo.out', stagger: 0.06,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', toggleActions: 'play none none none' }
        });
        // Cards stagger
        g.fromTo('[data-la-card]', { autoAlpha: 0, y: 30 }, {
          autoAlpha: 1, y: 0, duration: 0.55, ease: 'expo.out', stagger: 0.08,
          scrollTrigger: { trigger: '[data-la-cards]', start: 'top 80%', toggleActions: 'play none none none' }
        });
      });
    });
    return () => ctx?.revert();
  }, []);

  return (
    <section className="bg-white px-6 md:px-10 lg:px-32 py-12 md:py-24 overflow-hidden text-white relative">
      {/* Overlay from Top Right */}
      <div
        className="absolute inset-0"

      />
      {/* Overlay from Bottom Left */}
      <div
        className="absolute inset-0"
      />
      <div className="container px-0 lg:px-12 relative z-10" ref={sectionRef}>
        <div
          className="text-center mb-12"
        >
          <p data-la-header className="label-caps mb-2 text-[#737373] tracking-[0.2em] text-[13px] uppercase font-medium">
            Global Reach
          </p>
          <h2 data-la-header className="text-2xl md:text-5xl  text-[#141414] font-light leading-[1.2] tracking-[-0.01em] mb-4">
            Where We Activate
          </h2>
          <p data-la-header className="text-[#737373] text-sm md:text-lg font-normal max-w-2xl mx-auto ">
            Explore where our brand experiences connect with audiences.
          </p>
        </div>

        <div className="relative px-0 md:px-8">

          {/* Left Button */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-2 md:left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full border border-[#737373] bg-[#141414] backdrop-blur-sm text-white hover:bg-white hover:text-[#737373] transition-all duration-300"
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          {/* Right Button */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-2 md:right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full border border-[#737373] bg-[#141414] backdrop-blur-sm text-white hover:bg-white hover:text-[#737373] transition-all duration-300"
            aria-label="Scroll right"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>

          {/* Dark container */}
          <div className="bg-[#141414] rounded-[12px] p-3 md:p-5 overflow-hidden" data-la-cards>
            <div
              ref={scrollRef}
              className="flex gap-3 overflow-x-auto overflow-y-hidden snap-x snap-mandatory no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {locations.map((item, index) => (
                <div
                  key={index}
                  data-la-card
                  className="shrink-0 snap-start h-80 relative rounded-sm overflow-hidden group/card cursor-pointer w-[calc(100vw-48px)] md:w-[calc((100%-36px)/3)] lg:w-[calc((100%-36px)/4)]"
                >
                  {/* Background Image */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover/card:scale-105"
                    sizes="25vw"
                  />

                  {/* Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                  {/* Hover tint */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />

                  {/* Content — fixed height, top-aligned so all cards start text at same Y */}
                  <div
                    className="absolute left-0 right-0 bottom-0 p-5 flex flex-col justify-start"
                    style={{ height: '110px' }}
                  >
                    <h3 className="text-[17px] md:text-[19px] font-normal leading-[1.3] text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-[13px] font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        /* Default: four cards visible (desktop) */
        .location-card {
          width: calc((100% - 36px) / 4);
        }

        /* Mobile: show one card per view */
        @media (max-width: 767px) {
          .location-card {
            width: 100%;
            min-width: 100%;
          }
        }
      `}</style>
    </section>
  );
};

export default LocationActivationsAbout;