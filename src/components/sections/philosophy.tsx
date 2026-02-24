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
      <section 
        className="bg-[#0F0F0F] py-14 md:py-24 px-6 md:px-12 relative overflow-hidden" 
        style={{ perspective: '300px' }}
      >
        {/* Spotlight 1 - Cyan */}
        <div
          className="absolute w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #00D9FF 0%, #00A8CC 35%, transparent 70%)',
            filter: 'blur(40px)',
            zIndex: 0,
            animation: 'moveSpotlight1 45s ease-in-out infinite'
          }}
        />

        {/* Spotlight 2 - Cyan/Purple mix */}
        <div
          className="absolute w-[450px] h-[450px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, #00D9FF99 0%, #6E0CC366 40%, transparent 75%)',
            filter: 'blur(50px)',
            zIndex: 0,
            animation: 'moveSpotlight2 50s ease-in-out infinite'
          }}
        />

        <style>{`
          @keyframes moveSpotlight1 {
            0% {
              left: 5%;
              top: 10%;
              opacity: 0.3;
              border-radius: 65% 35% 40% 60% / 60% 45% 55% 40%;
              transform: scale(0.6);
            }
            12% {
              left: 15%;
              top: 35%;
              opacity: 0.45;
              border-radius: 30% 70% 70% 30% / 65% 30% 70% 35%;
              transform: scale(0.75);
            }
            25% {
              left: 35%;
              top: 28%;
              opacity: 0.6;
              border-radius: 50% 50% 65% 35% / 35% 65% 50% 50%;
              transform: scale(0.85);
            }
            38% {
              left: 50%;
              top: 45%;
              opacity: 0.95;
              border-radius: 40% 60% 50% 50% / 55% 40% 60% 45%;
              transform: scale(1.2);
            }
            50% {
              left: 65%;
              top: 55%;
              opacity: 0.98;
              border-radius: 60% 40% 40% 60% / 45% 55% 45% 55%;
              transform: scale(1.25);
            }
            62% {
              left: 75%;
              top: 72%;
              opacity: 0.75;
              border-radius: 70% 30% 50% 50% / 50% 50% 30% 70%;
              transform: scale(0.9);
            }
            75% {
              left: 45%;
              top: 80%;
              opacity: 0.55;
              border-radius: 35% 65% 65% 35% / 70% 35% 65% 30%;
              transform: scale(0.8);
            }
            88% {
              left: 20%;
              top: 45%;
              opacity: 0.4;
              border-radius: 55% 45% 30% 70% / 30% 70% 35% 65%;
              transform: scale(0.7);
            }
            100% {
              left: 5%;
              top: 10%;
              opacity: 0.3;
              border-radius: 65% 35% 40% 60% / 60% 45% 55% 40%;
              transform: scale(0.6);
            }
          }
          
          @keyframes moveSpotlight2 {
            0% {
              right: 8%;
              top: 75%;
              opacity: 0.25;
              border-radius: 50% 50% 50% 50% / 50% 50% 50% 50%;
              transform: scale(0.65);
            }
            11% {
              right: 25%;
              top: 60%;
              opacity: 0.5;
              border-radius: 65% 35% 30% 70% / 30% 70% 65% 35%;
              transform: scale(0.8);
            }
            22% {
              right: 45%;
              top: 35%;
              opacity: 0.75;
              border-radius: 40% 60% 60% 40% / 60% 40% 60% 40%;
              transform: scale(0.95);
            }
            33% {
              right: 58%;
              top: 48%;
              opacity: 0.92;
              border-radius: 55% 45% 50% 50% / 50% 50% 45% 55%;
              transform: scale(1.15);
            }
            44% {
              right: 40%;
              top: 40%;
              opacity: 0.96;
              border-radius: 45% 55% 55% 45% / 55% 45% 55% 45%;
              transform: scale(1.2);
            }
            55% {
              right: 55%;
              top: 65%;
              opacity: 0.8;
              border-radius: 70% 30% 40% 60% / 60% 50% 50% 40%;
              transform: scale(0.92);
            }
            66% {
              right: 72%;
              top: 30%;
              opacity: 0.58;
              border-radius: 30% 70% 70% 30% / 40% 60% 40% 60%;
              transform: scale(0.78);
            }
            77% {
              right: 20%;
              top: 70%;
              opacity: 0.42;
              border-radius: 60% 40% 35% 65% / 65% 35% 60% 40%;
              transform: scale(0.72);
            }
            88% {
              right: 35%;
              top: 50%;
              opacity: 0.35;
              border-radius: 50% 50% 60% 40% / 40% 60% 50% 50%;
              transform: scale(0.68);
            }
            100% {
              right: 8%;
              top: 75%;
              opacity: 0.25;
              border-radius: 50% 50% 50% 50% / 50% 50% 50% 50%;
              transform: scale(0.65);
            }
          }
        `}</style>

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