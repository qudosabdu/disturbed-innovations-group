"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Assets from '@/lib/assests';
import BrandServicesSection from './brand-services-section';
import { motion } from 'framer-motion';

const Philosophy = () => {
  const approachCards = [
    {
      icon: <Image src={Assets.ArrowOne} alt="Arrow" width={20} height={20} className="text-[#FF7E33]" />,
      title: "Top global creative talent",
      description: "Access world-class designers, technologists, and strategists.",
    },
    {
      icon: <Image src={Assets.ArrowTwo} alt="Arrow" width={20} height={20} className="text-[#FF7E33]" />,
      title: "Ultra-fast turnaround times",
      description: "Rapid execution without compromising on quality.",
    },
    {
      icon: <Image src={Assets.ArrowThree} alt="Arrow" width={20} height={20} className="text-[#FF7E33]" />,
      title: "Flexible partnership models",
      description: "Scalable solutions that adapt to your brand's needs.",
    },
  ];

  const serviceCards = [
    {
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/logo-hypergram-ZdqlpzZs-13.png",
      title: "Holographic Displays",
      description: "8K ultra-HD holographic displays that captivate audiences with stunning visual experiences.",
      link: "/hypergram",
      theme: "light",
    },
    {
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/logo-hypertouch-CjYiJt0r-14.png",
      title: "AR Experiences",
      description: "Interactive augmented reality activations that transform brand engagement.",
      link: "/hypertouch",
      theme: "light",
    },
    {
      title: "New Innovation",
      description: "Something extraordinary is in the works. A groundbreaking technology that will redefine experiential marketing.",
      isDark: true,
      badge: "STAY TUNED",
    },
  ];

  return (
    <div className="w-full">
      {/* DIG Approach Section - Dark Theme */}
      <section className="bg-[#0F0F0F] py-14 md:py-24 px-6 md:px-12 relative overflow-hidden">
        {/* Overlay from Top Left */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at top left, rgba(110, 12, 195, 0.4) 0%, transparent 40%)'
          }}
        />
        {/* Overlay from Bottom Right */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at bottom right, rgba(110, 12, 195, 0.4) 0%, transparent 40%)'
          }}
        />
        <div className="max-w-[1280px] mx-auto relative z-10">
          <motion.div 
            className="text-center mb-10"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-[13px] font-medium tracking-[1.3px] leading-[22.1px] uppercase text-[#FFFFFF99] mb-2">
              Our Philosophy
            </p>
            <h2 className="text-2xl md:text-4xl font-normal text-white tracking-[-0.01em] mb-2">
              The DIG Approach
            </h2>
            <p className="text-lg font-light text-[#FFFFFF99] leading-[28px] max-w-150 mx-auto">
              The Home of Hypergram and Hypertouch
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {approachCards.map((card, index) => (
              <motion.div 
                key={index} 
                className="bg-white/5 backdrop-blur-[12px] border border-white/10 p-10 rounded-[16px] flex flex-col items-start transition-all duration-300 hover:bg-white/10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="w-[40px] h-[40px] rounded-full bg-[#383838] flex items-center justify-center mb-8 border border-white/10">
                  {card.icon}
                </div>
                <h3 className="text-lg font-normal text-white mb-3">
                  {card.title}
                </h3>
                <p className="text-sm font-light text-[#FFFFFF99] leading-[1.6]">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

     
    </div>
  );
};

export default Philosophy;