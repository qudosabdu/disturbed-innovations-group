"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Assets from '@/lib/assests';
import { motion } from 'framer-motion';
import GradientBackground from '../GradientBackground';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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

const LocationActivations = () => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      // Scroll by one card width: full container on mobile, quarter on desktop
      const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 767.98px)').matches;
      const cardWidth = isMobile ? clientWidth : clientWidth / 4;
      const scrollTo = direction === 'left' ? scrollLeft - cardWidth : scrollLeft + cardWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  // GSAP ScrollTrigger animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Global Reach - from top
      gsap.from(titleRef.current, {
        y: -30,
        opacity: 0,
        duration: 0.6,
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      });

      // Where We Activate - from left
      gsap.from(headingRef.current, {
        x: -30,
        opacity: 0,
        duration: 0.6,
        delay: 0.1,
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      });

      // Description - from bottom
      gsap.from(descriptionRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.6,
        delay: 0.2,
        scrollTrigger: {
          trigger: descriptionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="bg-dark-section py-12 md:py-24 lg:px-12 overflow-hidden text-white relative">
      <GradientBackground />
      {/* Overlay from Top Right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top right, rgba(110, 12, 195, 0.4) 0%, transparent 40%)' }}
      />
      {/* Overlay from Bottom Left */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom left, rgba(110, 12, 195, 0.4) 0%, transparent 40%)' }}
      />

      <div className="container px-6 md:px-12 mx-auto relative z-10">

        {/* Header */}
        <div className="text-center mb-12">
          {/* Global Reach - appears from top */}
          <p
            ref={titleRef}
            className="mb-2 text-white/60 tracking-[0.2em] text-[13px] uppercase font-medium"
          >
            Global Reach
          </p>

          {/* Where We Activate - appears from left */}
          <h2
            ref={headingRef}
            className="text-2xl md:text-4xl font-normal leading-[1.2] tracking-[-0.01em] mb-4"
          >
            Where We Activate
          </h2>

          {/* Description - appears from bottom */}
          <p
            ref={descriptionRef}
            className="text-white/60 text-lg font-light max-w-2xl mx-auto"
          >
            Explore where our brand experiences connect with audiences.
          </p>
        </div>

        {/* Slider wrapper */}
        <div className="relative px-8">

          {/* Left Button */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-black transition-all duration-300"
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </button>

          {/* Right Button */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-black transition-all duration-300"
            aria-label="Scroll right"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </button>

          {/* Dark container */}
          <div className="bg-[#141414] rounded-[12px] p-5 overflow-hidden">
            <div
              ref={scrollRef}
              className="flex gap-3 overflow-x-auto overflow-y-hidden snap-x snap-mandatory no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {locations.map((item, index) => (
                <motion.div
                  key={index}
                  className="shrink-0 snap-start h-80 relative rounded-sm overflow-hidden group/card cursor-pointer w-full md:md:w-[calc((100%-36px)/3)] lg:md:w-[calc((100%-36px)/4)]"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  viewport={{ once: true }}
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
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default LocationActivations;