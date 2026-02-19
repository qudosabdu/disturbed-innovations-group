"use client";

import React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Assets from '@/lib/assests';
import { motion } from 'framer-motion';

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

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - 400 : scrollLeft + 400;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-dark-section md:px-32 py-12 md:py-24 overflow-hidden text-white relative">
      {/* Overlay from Top Right */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at top right, rgba(110, 12, 195, 0.4) 0%, transparent 40%)'
        }}
      />
      {/* Overlay from Bottom Left */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at bottom left, rgba(110, 12, 195, 0.4) 0%, transparent 40%)'
        }}
      />
      <div className="container px-6 md:px-12 relative z-10">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="label-caps mb-2 text-white/60 tracking-[0.2em] text-[13px] uppercase font-medium">
            Global Reach
          </p>
          <h2 className="text-2xl md:text-4xl font-normal leading-[1.2] tracking-[-0.01em] mb-4">
            Where We Activate
          </h2>
          <p className="text-white/60 text-lg font-light max-w-2xl mx-auto ">
            Explore where our brand experiences connect with audiences.
          </p>
        </motion.div>

        <div className="relative group p-[40px] bg-[#141414] rounded-lg">
          {/* Navigation Arrows */}
          <button 
            onClick={() => scroll('left')}
            className="absolute left-[-20px] md:left-[-40px] top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-white/10 glass-card text-white hover:bg-white hover:text-black transition-all duration-300 opacity-0 group-hover:opacity-100"
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </button>
          
          <button 
            onClick={() => scroll('right')}
            className="absolute right-[-20px] md:right-[-40px] top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border border-white/10 glass-card text-white hover:bg-white hover:text-black transition-all duration-300 opacity-0 group-hover:opacity-100"
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </button>

          {/* Scrolling Container */}
          <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {locations.map((item, index) => (
              <div 
                key={index}
                className="flex-shrink-0 w-[200px] md:w-[240px] h-[339px] relative rounded-[8px] overflow-hidden snap-start group/card"
              >
                {/* Background Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover/card:scale-110"
                  sizes="(max-width: 768px) 200px, 240px"
                />
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 p-8 w-full h-20 flex flex-col justify-end">
                  <h3 className="text-[20px] md:text-[24px] font-normal leading-[1.3]">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-[14px] md:text-[15px] font-light leading-relaxed opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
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