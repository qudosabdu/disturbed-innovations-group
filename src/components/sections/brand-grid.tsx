"use client";

import React from 'react';
import Image from 'next/image';
import Assets from '@/lib/assests';
import { motion } from 'framer-motion';

const brands = [
  { name: 'WWE', logo: Assets.WWE },
  { name: 'Red Bull', logo: Assets.RedBull },
  { name: 'Samsung', logo: Assets.Samsung },
  { name: 'Vodafone', logo: Assets.Vodafone },
  { name: 'Hot Wheels', logo: Assets.HotWheels },
  { name: 'Burger King', logo: Assets.BurgerKing },
  { name: 'Bayer', logo: Assets.Bayer },
  { name: 'Emporio Armani', logo: Assets.EmporioArmani },
  { name: 'Unilever', logo: Assets.Unilever },
  { name: 'Google', logo: Assets.Google },
  { name: 'Pepsi', logo: Assets.Pepsi },
  { name: 'Visa', logo: Assets.Visa },
  { name: 'Colgate', logo: Assets.Colgate },
  { name: 'Nestle', logo: Assets.Nestle },
  { name: 'PSG', logo: Assets.PSG },
  { name: 'Audi', logo: Assets.Audi },
  { name: 'Disney', logo: Assets.Disney },
  { name: 'Universal Music Group', logo: Assets.UniversalMusicGroup },
];

const BrandGrid = () => {
  return (
    <section 
      className="py-12 md:py-16 px-6 md:px-32 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #FFFFFF 0%, #D9CDDF 30%, #D9D4E2 50%, #D9E3E8 80%, #DEEDE8 100%), linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 58%)'
      }}
    >
      <div className="max-w-[1280px] mx-auto relative z-10">
        <motion.div 
          className="mb-8 md:mb-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2
            className="text-[#141414] font-light text-2xl md:text-4xl tracking-[-0.01em]"
            style={{
              // fontSize: 'clamp(32px, 4vw, 44px)',
              lineHeight: '1.2'
            }}
          >
            We work with <span className="font-bold">200+ brands</span> across the world, including:
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-6 md:gap-y-16 items-center justify-items-center">
          {brands.map((brand, index) => (
            <motion.div
              key={`${brand.name}-${index}`}
              className="group relative flex items-center justify-center w-full h-16 md:h-20 transition-all duration-500 ease-in-out"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <div className="relative w-full h-full flex items-center justify-center p-2">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={140}
                  height={60}
                  className="w-auto max-w-[100px] md:max-w-[120px] max-h-[40px] md:max-h-[50px] object-contain transition-all duration-500"
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8 md:mt-12">
          <a
            href="/clients"
            className="group inline-flex items-center gap-2 text-sm font-normal text-[#14141499]/60 hover:text-black transition-all duration-300 link-animated"
          >
            Our clients
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default BrandGrid;