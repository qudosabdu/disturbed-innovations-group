"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
  {
    title: "Drive Brand Awareness",
    description: "Disturbed Innovations Group, Also Know Worldwide As Disturbed Media Group, Are A Full Service Marketing And Media Agency. Combining Over 35 Years Of Experience In Creating The Most Effective, Engaging & Disruptive Campaigns By Utilizing An Expansive Network Of Outdoor, Digital And Experiential Solutions. We Are The Go-To Guys When It Comes To Disturbing Consumers In A Competitive Ever-Changing World!"
  },
  {
    title: "Boost Engagement",
    description: "Create deep, lasting connections with your audience through interactive moments. We design experiences that invite participation, turning passive observers into active brand advocates who feel personally invested in your story."
  },
  {
    title: "Unforgettable Moments",
    description: "Deliver experiences that remain in memory long after the event is over. Our holographic displays and cutting-edge technology create those 'wow' moments that people talk about, share, and remember for years to come."
  },
  {
    title: "Disrupt Advertising",
    description: "Break through the noise with innovative technology that commands attention. In a world of banner blindness and ad fatigue, our experiential approach creates genuine curiosity and stops people in their tracks."
  }
];

const IPhoneMockup = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <div className={`relative flex-shrink-0 ${className}`}>
    <div className="relative rounded-[40px]  bg-[#2a2a2c]/10 shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_20px_50px_rgba(0,0,0,0.1)]">
      <div className="bg-black rounded-[38px] p-2">
        <div className="relative rounded-[32px] overflow-hidden bg-black w-[130px] h-[280px] sm:w-[160px] sm:h-[340px] md:w-[200px] md:h-[420px] lg:w-[224px] lg:h-[480px]">
          {/* Dynamic Island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-30">
            <div className="w-16 h-[20px] bg-black rounded-full" />
          </div>

          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            priority
          />

          {/* Glass Finish */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 to-transparent" />

          {/* Home Indicator */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-16 h-[4px] bg-white/40 rounded-full" />
        </div>
      </div>
    </div>
  </div>
);

export default function KeyBenefits() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % benefits.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + benefits.length) % benefits.length);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        left: activeIndex * containerRef.current.offsetWidth,
        behavior: 'smooth'
      });
    }
  }, [activeIndex]);

  return (
    <section className="pt-4 pb-4 md:pt-6 md:pb-6 px-4 md:px-8 lg:px-12 bg-background overflow-hidden">
      
      <div className="max-w-7xl mx-auto rounded-2xl bg-[#EBEBEB] relative overflow-hidden shadow-sm">

        <div className="px-5 sm:px-8 md:px-10 pt-6 sm:pt-8 md:pt-8 relative z-10">

          {/* Header */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-xs uppercase tracking-[0.2em] font-medium mb-1 text-[#737373]">
              Key Benefits
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-[44px] leading-[1.2] font-normal text-[#141414]">
              Why Brands Choose Us
            </h2>
          </motion.div>

          {/* Body */}
          <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-8 items-end">

            {/* ── Phones ── */}
            <motion.div
              className="relative flex justify-center items-end w-full"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {/*
                On mobile/tablet: fixed height container so phones never
                bleed into the text below. On desktop (lg+): auto height
                so the original bleed-off-bottom effect is preserved.
              */}
              <div className="h-[300px] sm:h-[380px] lg:h-auto w-full flex justify-center items-end overflow-hidden lg:overflow-visible">
                <div className="relative flex items-end">
                  {/* Back phone */}
                  <div className="relative z-10 translate-y-8 sm:translate-y-12 md:translate-y-16 lg:translate-y-24">
                    <IPhoneMockup
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/event-santa-stand-C5s6VnBA-5.jpg"
                      alt="Santa hologram activation at Kings Cross"
                    />
                  </div>
                  {/* Front phone */}
                  <div className="relative z-20 -ml-10 sm:-ml-14 md:-ml-18 lg:-ml-20 transition-transform duration-300 translate-y-20 sm:translate-y-24 md:translate-y-28 lg:translate-y-36">
                    <IPhoneMockup
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/event-luxe-watch-BrGmnyPJ-6.jpg"
                      alt="Luxury watch hologram display"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ── Text carousel ── */}
            <motion.div
              className="w-full pb-4 sm:pb-6 md:pb-8 lg:pb-12 pt-2 lg:pt-0"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="relative flex flex-col w-full max-w-lg mx-auto lg:mx-0">
                {/* Slides */}
                <div
                  ref={containerRef}
                  className="overflow-hidden flex w-full snap-x snap-mandatory"
                  style={{ scrollbarWidth: 'none' }}
                >
                  {benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex-shrink-0 w-full snap-center flex flex-col items-start transition-opacity duration-500 pb-1"
                      style={{ opacity: activeIndex === index ? 1 : 0.3 }}
                    >
                      <h3 className="text-lg sm:text-xl font-normal text-[#141414] mb-2">
                        {benefit.title}
                      </h3>
                      <p className="text-[14px] sm:text-[16px] leading-[1.6] text-[#14141480] font-light">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Controls */}
                <div className="flex items-center justify-between mt-6 sm:mt-8">
                  {/* Dots */}
                  <div className="flex items-center gap-2">
                    {benefits.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={`h-[5px] rounded-full transition-all duration-300 ${
                          activeIndex === index
                            ? "bg-[#0A0A0A] w-5"
                            : "bg-[#0A0A0A]/20 w-[5px]"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>

                  {/* Arrows */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    <button
                      onClick={prevSlide}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#14141426] flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all duration-300 text-[#0A0A0A]/60"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      onClick={nextSlide}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#0A0A0A]/10 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all duration-300 text-[#0A0A0A]/60"
                      aria-label="Next slide"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}