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
      className="bg-[#0A0A0A] py-4 overflow-hidden border-y border-white/10"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="flex justify-center whitespace-nowrap items-center gap-8">
        {marqueeItems.map((item, index) => (
          <React.Fragment key={index}>
            <span 
              className="text-[#FFFFFF] text-[14px] font-medium tracking-[0.15em] uppercase leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {item}
            </span>
            {index < marqueeItems.length - 1 && (
              <span className="text-[#FFFFFF] text-[14px] font-medium tracking-[0.15em] uppercase leading-none">
                ★
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </motion.section>
  );
};

export default MarqueeBanner;