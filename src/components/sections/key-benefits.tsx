"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
  {
    title: "Drive Brand Awareness",
    description: "Captivate audiences with unforgettable experiences that leave lasting impressions. Our immersive activations generate organic social sharing and word-of-mouth buzz, amplifying your brand's reach far beyond the event itself."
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
    <div className="relative rounded-[44px] p-[2.5px] bg-[#2a2a2c]/10 shadow-[0_0_0_1px_rgba(0,0,0,0.05),0_20px_50px_rgba(0,0,0,0.1)]">
      <div className="bg-black rounded-[42px] p-[8px]">
        <div className="relative rounded-[34px] overflow-hidden bg-black aspect-[9/19.5] w-56 h-[480px]">
          {/* Status Bar / Dynamic Island Area */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-30">
            <div className="w-20 h-[24px] bg-black rounded-full flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-[#1a1a1c] ring-1 ring-[#2a2a2c] mr-4 opacity-40">
                <div className="w-1 h-1 rounded-full bg-[#0a3d62] m-[2px]"></div>
              </div>
            </div>
          </div>
          
          <Image 
            src={src} 
            alt={alt} 
            width={224} 
            height={480} 
            className="w-full h-full object-cover"
            priority
          />
          
          {/* Glass Finish Overlay */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/5 to-transparent"></div>
          
          {/* Home Indicator */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-24 h-[4px] bg-white/40 rounded-full"></div>
        </div>
      </div>
    </div>
  </div>
);

export default function KeyBenefits() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % benefits.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + benefits.length) % benefits.length);
  };

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        left: activeIndex * containerRef.current.offsetWidth,
        behavior: 'smooth'
      });
    }
  }, [activeIndex]);

  return (
    <section className="pt-6 pb-6 md:pt-10 md:pb-10 px-4 md:px-8 lg:px-12 bg-background font-display overflow-hidden">
      <div className="max-w-7xl mx-auto rounded-[32px] bg-[#F4F4F5] relative overflow-hidden px-6 md:px-8 lg:px-10 pt-12 md:pt-16 lg:pt-20 pb-0 shadow-sm">
        <div className="relative z-10">
          <motion.div 
            className="text-center mb-4 md:mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-[12px] uppercase tracking-[0.2em] font-medium mb-4 text-[#71717A]">
              Key Benefits
            </p>
            <h2 className="text-[36px] md:text-[44px] leading-[1.2] font-normal text-[#0A0A0A]">
              Why Brands Choose Us
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Column: Overlapping iPhones */}
            <motion.div 
              className="relative flex justify-center lg:justify-start items-end h-[360px] md:h-[450px] lg:h-[500px]"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative flex items-end translate-y-24 md:translate-y-28 lg:translate-y-32">
                {/* Back Phone */}
                <div className="relative z-10 -translate-y-8 md:-translate-y-10 lg:-translate-y-12 transition-transform duration-700 hover:-translate-y-14">
                  <IPhoneMockup 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/event-santa-stand-C5s6VnBA-5.jpg"
                    alt="Santa hologram activation at Kings Cross"
                  />
                </div>
                
                {/* Front Phone */}
                <div className="relative z-20 -ml-16 md:-ml-20 transition-transform duration-700 hover:-translate-y-4">
                  <IPhoneMockup 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/event-luxe-watch-BrGmnyPJ-6.jpg" 
                    alt="Luxury watch hologram display"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Column: Carousel Text */}
            <motion.div 
              className="pb-16 md:pb-20 lg:pb-32 flex items-center lg:h-full"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="relative flex flex-col justify-center w-full max-w-lg mx-auto lg:mx-0">
                <div 
                  ref={containerRef}
                  className="overflow-hidden flex w-full snap-x snap-mandatory scrollbar-none"
                >
                  {benefits.map((benefit, index) => (
                    <div 
                      key={index} 
                      className="flex-shrink-0 w-full snap-center pt-10 md:pt-12 pb-2 flex flex-col items-start transition-opacity duration-500"
                      style={{ opacity: activeIndex === index ? 1 : 0.3 }}
                    >
                      <h3 className="text-[24px] font-normal text-[#0A0A0A] mb-4">
                        {benefit.title}
                      </h3>
                      <p className="text-[16px] leading-[1.6] text-[#71717A] font-light">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-8">
                  {/* Indicator Dots */}
                  <div className="flex items-center gap-2">
                    {benefits.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={`h-[6px] rounded-full transition-all duration-300 ${
                          activeIndex === index 
                            ? "bg-[#0A0A0A] w-6" 
                            : "bg-[#0A0A0A]/20 w-[6px]"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>

                  {/* Navigation Arrows */}
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={prevSlide}
                      className="w-10 h-10 rounded-full border border-[#0A0A0A]/10 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all duration-300 text-[#0A0A0A]/60"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button 
                      onClick={nextSlide}
                      className="w-10 h-10 rounded-full border border-[#0A0A0A]/10 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all duration-300 text-[#0A0A0A]/60"
                      aria-label="Next slide"
                    >
                      <ChevronRight size={18} />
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