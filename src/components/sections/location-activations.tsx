"use client";

import React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface LocationCardProps {
  title: string;
  description: string;
  image: string;
}

const locations: LocationCardProps[] = [
  {
    title: "Shopping Malls",
    description: "High-traffic retail environments",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/activate-shopping-Bf5Ks7Hv-15.png",
  },
  {
    title: "Train Stations",
    description: "Commuter touchpoints",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/activate-train-DGFM43_R-16.png",
  },
  {
    title: "Music Events",
    description: "Festival & concert activations",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/activate-music-CLUXN5Md-17.png",
  },
  {
    title: "Sports Arenas",
    description: "High-energy fan engagement",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/activate-sports-Dv17CkrP-18.png",
  },
  {
    title: "Corporate Events",
    description: "B2B brand experiences",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/activate-corporate-DWNRdA8R-19.png",
  },
  {
    title: "Outdoor Spaces",
    description: "Public space activations",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/activate-outdoor-rdUAzOZx-20.png",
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
    <section className="bg-dark-section py-[100px] md:py-[140px] overflow-hidden text-white">
      <div className="container px-6 md:px-12">
        <div className="text-center mb-16">
          <p className="label-caps mb-4 opacity-70 tracking-[0.2em] text-[12px] uppercase font-medium">
            Global Reach
          </p>
          <h2 className="text-[36px] md:text-[44px] font-normal leading-[1.2] tracking-[-0.01em] mb-4">
            Where We Activate
          </h2>
          <p className="text-muted-foreground text-[16px] font-light max-w-2xl mx-auto opacity-70">
            Explore where our brand experiences connect with audiences.
          </p>
        </div>

        <div className="relative group">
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
            className="flex gap-5 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide no-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {locations.map((item, index) => (
              <div 
                key={index}
                className="flex-shrink-0 w-[280px] md:w-[320px] h-[450px] md:h-[500px] relative rounded-lg overflow-hidden snap-start group/card"
              >
                {/* Background Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover/card:scale-110"
                  sizes="(max-width: 768px) 280px, 320px"
                />
                
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <h3 className="text-[20px] md:text-[24px] font-normal mb-2 leading-[1.3]">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-[14px] md:text-[15px] font-light leading-relaxed transform translate-y-2 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-300">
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