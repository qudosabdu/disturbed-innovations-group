"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Assets from "@/lib/assests";
import { sub } from "date-fns";
import VideoHero from "@/components/sections/VideoHero";
import GradientBackground from "@/components/GradientBackground";
import { showcaseItems, services, capabilities, processSteps } from '@/lib/data';

const heroVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { when: "beforeChildren", staggerChildren: 0.08 },
  },
};

const heroChild = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

const showcaseVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { when: "beforeChildren", staggerChildren: 0.12 } },
};

const showcaseItem = {
  hidden: { opacity: 0, y: 80 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: "easeOut" } },
};

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { when: "beforeChildren", staggerChildren: 0.08, duration: 0.7 },
  },
};

const sectionChild = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const sectionGridVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { when: "beforeChildren", staggerChildren: 0.08 } },
};

const sectionGridChildLeft = {
  hidden: { opacity: 0, x: -40, y: 10 },
  visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const sectionGridChildRight = {
  hidden: { opacity: 0, x: 40, y: 10 },
  visible: { opacity: 1, x: 0, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const capabilitiesVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { when: "beforeChildren", staggerChildren: 0.08, duration: 0.7 } },
};

const capabilityItem = {
  hidden: { opacity: 0, y: 12, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

const processSection = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { when: "beforeChildren", staggerChildren: 0.12, duration: 0.7 } },
};

const processHeading = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const processGrid = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { when: "beforeChildren", staggerChildren: 0.12 } },
};

const processItem = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function StudioPage() {

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = isMuted;
  }, [isMuted]);

  function toggleMute() {
    if (!videoRef.current) return;
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    videoRef.current.muted = newMuted;
    videoRef.current.volume = 1;
    if (!newMuted) {
      const playPromise = videoRef.current.play();
      if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(() => {});
    }
  }

  function SpeakerToggle() {
    return (
      <button
        onClick={toggleMute}
        aria-pressed={!isMuted}
        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        className="w-11 h-11 rounded-full bg-white/90 flex items-center justify-center shadow-md hover:scale-105 transition-transform"
      >
        {isMuted ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-[#141414]">
            <path d="M9 9v6h4l5 5V4l-5 5H9z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
            <line x1="1" y1="1" x2="23" y2="23" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5 text-[#141414]">
            <path d="M9 9v6h4l5 5V4l-5 5H9z" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 9a4 4 0 0 1 0 6" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17.5 6.5a8 8 0 0 1 0 11" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Header forceWhiteBg={true} />

      {/* Hero */}
      <section className="relative pt-32 pb-20  text-center px-6 overflow-hidden">
        {/* Color Overlays */}
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#FECDD399] rounded-full blur-3xl opacity-90 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#FBCFE880] rounded-full blur-3xl opacity-75 animate-blob" style={{ animationDelay: '2s' }}></div>
        
        <motion.div
          className="max-w-3xl mx-auto relative z-10"
          variants={heroVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span variants={heroChild} className="label-caps text-[#737373] text-[13px] font-medium mb-4 block tracking-[0.2em]">FULL PRODUCTION SERVICES</motion.span>
          <motion.h1 variants={heroChild} className="text-[#141414] mb-4 font-light text-3xl md:text-4xl lg:text-6xl leading-tight">
            Where creativity meets technology
          </motion.h1>
          <motion.p variants={heroChild} className="text-[#737373] text-sm md:text-[17px] font-normal max-w-xl mx-auto mb-4 leading-relaxed">
            From concept to execution, we create stunning 3D content and immersive visual experiences that captivate audiences worldwide.
          </motion.p>
          <motion.div variants={heroChild} className="flex items-center justify-center gap-4">
            <motion.a
              variants={heroChild}
              href="/contact"
              className=" text-[#141414] px-6 md:px-8 py-2.5 md:py-3.5 border border-[#14141433] rounded-full text-xs md:text-[15px] font-normal hover:bg-[#141414] hover:text-white transition-colors"
            >
              Start a Project
            </motion.a>
            <motion.a
              variants={heroChild}
              href="/projects"
              className="border border-[#14141433] text-[#141414] px-6 md:px-8 py-2.5 md:py-3.5 rounded-full text-xs md:text-[15px] font-normal hover:bg-[#0A0A0A] hover:text-white transition-colors"
            >
              View Portfolio
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* 3D Video Section  */}
      <section className="">
        <div className="">
          <div className="relative w-full h-75 md:h-112.5 lg:h-150">
            <video
              ref={videoRef}
              id="studio-showreel"
              src="/assets/videos/Animation-Showreel.webm"
              className="absolute inset-0 w-full h-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            {/* Speaker control (bottom-right) */}
            <div className="absolute bottom-4 right-4">
              <SpeakerToggle />
            </div>
          </div>
        </div>
      </section>

      {/* Showcase Grid */}
      <section className="py-10 md:py-20 px-6 md:px-12 lg:px-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid md:grid-cols-3 gap-6"
            variants={showcaseVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {showcaseItems.map((item) => (
              <motion.div
                key={item.title}
                variants={showcaseItem}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 120, damping: 16 }}
                className="group relative overflow-hidden"
                style={{ width: '100%', height: '400px', borderRadius: '16px' }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="text-sm text-[#737373] font-normal block mb-1">{item.subtitle}</span>
                  <p className="text-white text-sm md:text-xl font-medium">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Full-Service Creative Production */}
      <section className="py-10 md:py-24 px-6 md:px-12 lg:px-32 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.span variants={sectionChild} className="label-caps text-[#737373] font-medium text-xs md:text-[13px] mb-4 block tracking-[0.2em]">WHAT WE DO</motion.span>
            <motion.h2 variants={sectionChild} className="text-[#141414] mb-4 font-light text-xl md:text-5xl lg:text-6xl">Full-Service Creative Production</motion.h2>
            <motion.p variants={sectionChild} className="text-[#737373] text-sm md:text-[17px] font-normal max-w-2xl mx-auto">
              Our in-house creative team brings your vision to life with cutting-edge technology and artistic excellence.
            </motion.p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 gap-12 items-start"
            variants={sectionGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Services List */}
            <motion.div variants={sectionGridChildLeft}>
              <span className="label-caps text-[#737373] font-medium text-[13px] mb-8 block tracking-[0.2em]">ALL SERVICES</span>
              <div className="flex flex-col">
                {services.map((service) => (
                  <button
                    key={service}
                    className="text-left py-4 md:py-5 border-t border-[#141414]/10 text-base md:text-lg lg:text-3xl text-[#141414] hover:text-[#737373] font-light"
                  >
                    {service}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Image */}
            <motion.div variants={sectionGridChildRight} className="rounded-2xl overflow-hidden">
              <img
                src={Assets.StudioService.src}
                alt="Creative production"
                className="w-full h-[400px] object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-10 md:py-24 px-6 md:px-12 lg:px-32 relative overflow-hidden">
        {/* Gradient overlay from left bottom */}
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 blur-xl opacity-60" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)", borderRadius: "0 100% 0 0" }}></div>
        
        <motion.div
          className="max-w-7xl mx-auto relative z-10 text-center"
          variants={capabilitiesVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.span variants={capabilityItem} className="label-caps text-[#737373] text-xs md:text-[13px] font-medium mb-4 block tracking-[0.2em]">CAPABILITIES</motion.span>
          <motion.h2 variants={capabilityItem} className="text-[#141414] mb-8 md:mb-16 text-2xl md:text-5xl lg:text-6xl font-light">Everything you need, in-house</motion.h2>
          <div className="flex flex-wrap justify-center gap-4">
            {capabilities.map((cap) => (
              <motion.span
                key={cap}
                variants={capabilityItem}
                className="bg-[#F5F5F5] border border-[#E6E6E6] text-[#141414] px-4 md:px-6 py-2 md:py-3 rounded-xl md:rounded-2xl text-sm font-normal md:font-medium flex items-center justify-center min-w-30 md:min-w-55"
              >
                {cap}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Process */}
      <section className="py-10 md:py-24 px-6 md:px-12 lg:px-32 bg-[#141414] text-white relative overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-1/3 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 rounded-tl-full animate-blob" style={{ animationDelay: '1.5s' }}></div>
        <GradientBackground />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div className="text-center mb-16" variants={processSection} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <motion.span variants={processHeading} className="label-caps text-white font-medium text-xs md:text-[13px] mb-4 block tracking-widest">OUR PROCESS</motion.span>
            <motion.h2 variants={processHeading} className="text-white font-light text-2xl md:text-4xl lg:text-5xl mb-16">From concept to creation</motion.h2>
          </motion.div>

          <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-8" variants={processGrid} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }}>
            {processSteps.map((step, i) => (
              <motion.div key={step.number} variants={processItem} className="relative">
                {i > 0 && (
                  <div className="hidden md:block absolute -left-16 top-6 w-8 h-px bg-[#E6E6E6]" />
                )}
                <div className="text-2xl md:text-5xl font-light text-white/50 mb-4 tracking-tight">
                  {step.number}
                </div>
                <h4 className="text-white text-base md:text-lg font-medium mb-2">{step.title}</h4>
                <p className="text-white/50 text-xs md:text-sm font-normal leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
