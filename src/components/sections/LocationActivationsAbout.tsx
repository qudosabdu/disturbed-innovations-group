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

const headingVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const headingItem = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22,1,0.36,1] } },
};

const cardsContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const cardItem = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22,1,0.36,1] } },
};

const btnItem = {
  hidden: { opacity: 0, y: 6 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const LocationActivationsAbout = () => {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - 400 : scrollLeft + 400;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-white md:px-32 py-12 md:py-24 overflow-hidden text-white relative">
      {/* Overlay from Top Right */}
      <div 
        className="absolute inset-0"

      />
      {/* Overlay from Bottom Left */}
      <div 
        className="absolute inset-0"
      />
      <div className="container px-6 md:px-12 relative z-10">
        <motion.div
          className="text-center mb-12"
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.p variants={headingItem} className="label-caps mb-2 text-[#737373] tracking-[0.2em] text-[13px] uppercase font-medium">
            Global Reach
          </motion.p>
          <motion.h2 variants={headingItem} className="text-2xl md:text-6xl  text-[#141414] font-normal leading-[1.2] tracking-[-0.01em] mb-4">
            Where We Activate
          </motion.h2>
          <motion.p variants={headingItem} className="text-[#737373] text-lg font-light max-w-2xl mx-auto ">
            Explore where our brand experiences connect with audiences.
          </motion.p>
        </motion.div>

        <div className="relative px-8">

          {/* Left Button — always visible */}
          <motion.button
            variants={btnItem}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full border border-white/20 hover:border-[#141414] bg-[#141414] backdrop-blur-sm text-white hover:bg-white hover:text-black transition-all duration-300"
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} strokeWidth={1.5} />
          </motion.button>

          {/* Right Button — always visible */}
          <motion.button
            variants={btnItem}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center rounded-full border border-white/20 hover:border-[#141414] bg-[#141414] backdrop-blur-sm text-white hover:bg-white hover:text-black transition-all duration-300"
            aria-label="Scroll right"
          >
            <ChevronRight size={18} strokeWidth={1.5} />
          </motion.button>

          {/* Dark container */}
          <div className="bg-[#141414] rounded-[12px] p-5 overflow-hidden">
            <motion.div
              ref={scrollRef}
              className="flex gap-3 overflow-x-auto overflow-y-hidden snap-x snap-mandatory no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              variants={cardsContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              {locations.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex-shrink-0 snap-start w-[200px] md:w-[240px] h-[320px] relative rounded-[8px] overflow-hidden group/card cursor-pointer"
                  variants={cardItem}
                >
                  {/* Background Image */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover/card:scale-105"
                    sizes="(max-width: 768px) 200px, 240px"
                  />

                  {/* Gradient — always present so text is readable */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Hover tint */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300" />

                  {/* Content — always visible */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-[17px] md:text-[19px] font-normal leading-[1.3] text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-[13px] font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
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

export default LocationActivationsAbout;