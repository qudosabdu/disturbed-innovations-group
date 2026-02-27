"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Assets from '@/lib/assests';
import { motion } from 'framer-motion';

const BrandServicesSection = () => {
  return (
    <section className="bg-white py-12 md:py-24 px-6 md:px-12 lg:px-32 overflow-hidden relative">
      {/* Overlay from Top Right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top right, rgba(110, 12, 195, 0.2) 0%, transparent 40%)' }}
      />
      {/* Overlay from Bottom Left */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom left, rgba(110, 12, 195, 0.2) 0%, transparent 40%)' }}
      />

      <div className="max-w-[1280px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-start gap-10 lg:gap-24">

          {/* ── Left Content ── */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-[13px] font-light text-[#737373] leading-[28px] mt-2">
              The Home of Hypergram and Hypertouch
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal leading-tight text-[#141414CC] tracking-[-0.02em] mb-6 md:mb-8">
              We design brands that utilize holographic displays, augmented reality experiences, and experiential marketing.
            </h2>
            <p className="text-[15px] md:text-[17px] font-light text-[#737373] leading-[1.6] mb-8 md:mb-10 max-w-[500px]">
              We design and deliver end-to-end brand experiences by aligning strategy, creativity, and technology into one cohesive system. By combining deep audience insight, clear brand positioning, and cutting-edge digital solutions, we create experiences that are not only visually compelling but strategically effective. Every touchpoint is thoughtfully crafted to engage, resonate, and leave a lasting impression turning interactions into meaningful, memorable moments that drive long-term brand value.
            </p>
          </motion.div>

          {/* ── Right Cards ── */}
          <motion.div
            className="w-full lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col gap-4">

              {/* Top row — two equal cards */}
              <div className="grid grid-cols-2 gap-4">

                {/* Hypergram Card */}
                <motion.div
                  className="group relative rounded-[10px] overflow-hidden cursor-pointer"
                  style={{
                    backgroundImage: `url(${Assets.Hyper1.src})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    aspectRatio: '1 / 1',
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <div
                    className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                    style={{ background: 'linear-gradient(180deg, rgba(20, 20, 20, 0) 3.11%, #141414 88.76%)' }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: 'linear-gradient(180deg, rgba(10, 10, 10, 0.55) 0%, #0d0d0d 100%)' }}
                  />
                  <div className="relative z-10 flex flex-col justify-end h-full p-4 md:p-6">
                    <div className="mb-2">
                      <Image
                        src={Assets.HyperGram}
                        alt="Hypergram"
                        width={140}
                        height={28}
                        className="object-contain w-[90px] md:w-[140px]"
                      />
                    </div>
                    <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-[80px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
                      <p className="text-[11px] md:text-[13px] font-light text-white/80 leading-[1.5] mb-2">
                        8K ultra-HD holographic displays that captivate audiences with stunning visual experiences.
                      </p>
                    </div>
                    <a href="/hypergram" className="text-[11px] md:text-[13px] font-normal text-white flex items-center gap-1 hover:underline">
                      Learn more <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </motion.div>

                {/* Hypertouch Card */}
                <motion.div
                  className="group relative rounded-[10px] overflow-hidden cursor-pointer"
                  style={{
                    backgroundImage: `url(${Assets.Hyper2.src})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    aspectRatio: '1 / 1',
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.45 }}
                  viewport={{ once: true }}
                >
                  <div
                    className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                    style={{ background: 'linear-gradient(180deg, rgba(20, 20, 20, 0) 3.11%, #141414 88.76%)' }}
                  />
                  <div
                    className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: 'linear-gradient(180deg, rgba(10, 10, 10, 0.55) 0%, #0d0d0d 100%)' }}
                  />
                  <div className="relative z-10 flex flex-col justify-end h-full p-4 md:p-6">
                    <div className="mb-2">
                      <Image
                        src={Assets.HyperTouch}
                        alt="Hypertouch"
                        width={140}
                        height={28}
                        className="object-contain w-[90px] md:w-[140px]"
                      />
                    </div>
                    <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-[80px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
                      <p className="text-[11px] md:text-[13px] font-light text-white/80 leading-[1.5] mb-2">
                        Interactive augmented reality activations that transform brand engagement.
                      </p>
                    </div>
                    <a href="/hypertouch" className="text-[11px] md:text-[13px] font-normal text-white flex items-center gap-1 hover:underline">
                      Learn more <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </motion.div>
              </div>

              {/* Bottom full-width card */}
              <motion.div
                className="group relative rounded-[10px] overflow-hidden cursor-pointer w-full pt-12"
                style={{
                  backgroundImage: `url(${Assets.Hyper3.src})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  minHeight: '170px',
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                <div
                  className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0"
                  style={{ background: 'linear-gradient(180deg, rgba(20, 20, 20, 0) 3.11%, #141414 88.76%)' }}
                />
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: 'linear-gradient(180deg, rgba(10, 10, 10, 0.55) 0%, #0d0d0d 100%)' }}
                />
                <div className="relative z-10 flex flex-col justify-end min-h-[130px] p-4 md:p-6">
                  <p className="text-[10px] font-medium tracking-[0.15em] uppercase text-white/70 mb-1">
                    New Innovation
                  </p>
                  <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-[60px] group-hover:opacity-100 transition-all duration-500 ease-in-out">
                    <p className="text-[11px] md:text-[13px] font-light text-white/80 leading-[1.5] mb-2">
                      Exciting new Innovation coming soon
                    </p>
                  </div>
                  <div className="text-[11px] md:text-[13px] font-normal text-white flex items-center gap-1">
                    Stay Tuned <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BrandServicesSection;