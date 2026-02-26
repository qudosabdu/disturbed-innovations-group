"use client";

import React from 'react';
import { motion } from 'framer-motion';

const MarqueeBanner = () => {
  const marqueeItems = [
    "EXPERIENTIAL MARKETING INNOVATORS",
    "TRUSTED BY 200+ GLOBAL BRANDS",
    "HOLOGRAPHIC DISPLAY PIONEERS",
    // "AWARD-WINNING ACTIVATIONS"
  ];

  return (
    <motion.section 
      className="bg-[#0A0A0A] py-3 sm:py-4 overflow-hidden border-y border-white/10"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="marquee-scroll px-3 sm:px-4">
        {marqueeItems.map((item, index) => (
          <React.Fragment key={index}>
           
            {index < marqueeItems.length && (
              <span className="marquee-item text-[#FFFFFF] text-[12px] sm:text-[13px] md:text-[14px] font-medium tracking-[0.06em] uppercase leading-none inline-block px-1">
                ★
              </span>
            )}

             <span
              className="marquee-item text-[#FFFFFF] text-[12px] sm:text-[13px] md:text-[14px] font-medium tracking-[0.06em] uppercase leading-none inline-block px-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {item}
            </span>
          </React.Fragment>
        ))}
      </div>
      <style jsx global>{`
        .marquee-scroll {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          white-space: nowrap;
          scrollbar-width: none; /* Firefox */
        }

        .marquee-scroll::-webkit-scrollbar {
          display: none; /* Safari and Chrome */
        }

        .marquee-item {
          flex: 0 0 auto;
        }

        /* Center marquee items on wider (desktop) screens */
        @media (min-width: 768px) {
          .marquee-scroll {
            justify-content: center;
            overflow-x: visible;
          }
        }
      `}</style>
    </motion.section>
  );
};

export default MarqueeBanner;