import React from 'react';
import { MapPin, Mail, Play } from 'lucide-react';

/**
 * Hero Section Component
 * 
 * Clones the full-screen cinematic hero section with:
 * - Full viewport height video background
 * - Centered bold white headline with high-impact typography
 * - Global contact info (location + email) below the title
 * - "Watch Reel" play button in the bottom right corner
 * - Animated mouse scroll indicator at the bottom center
 */
const HeroSection: React.FC = () => {
  // Using the specific asset URL provided in the assets list
  const videoSrc = "https://disrubedmedia3.lovable.app/assets/showreel-C91xvaLi.mp4";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      {/* Dark Overlay for contrast */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* Hero Content Container */}
      <div className="relative z-10 text-center max-w-[1024px] mx-auto px-6 mt-[-40px]">
        {/* Main Headline */}
        <h1 className="text-white mb-8 mx-auto text-balance tracking-[-0.02em] font-normal leading-[1.1]" style={{ fontSize: 'clamp(32px, 6vw, 56px)' }}>
          Breakthrough traditional advertising with cutting-edge 8K Ultra-HD 3D technology, our exclusive Hypergram experiential campaigns
        </h1>

        {/* Global Contact Info Bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
          <div className="flex items-center gap-2 text-white/70 text-sm tracking-wide">
            <MapPin size={14} className="text-white/80" />
            <span className="font-light">Global</span>
          </div>
          
          <a 
            href="mailto:info@disturbedmediagroup.com" 
            className="flex items-center gap-2 text-white/70 text-sm hover:text-white transition-colors duration-300 tracking-wide group"
          >
            <Mail size={14} className="text-white/80 group-hover:text-white transition-colors" />
            <span className="font-light">info@disturbedmediagroup.com</span>
          </a>
        </div>
      </div>

      {/* Bottom Right Watch Reel Button */}
      <button 
        type="button"
        className="absolute bottom-8 right-8 md:bottom-12 md:right-12 z-20 flex items-center gap-4 text-white group cursor-pointer"
      >
        <span className="text-sm font-medium opacity-70 group-hover:opacity-100 transition-opacity duration-300">
          Watch Reel
        </span>
        <div className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 ease-out transform group-hover:scale-105">
          <Play size={16} fill="currentColor" strokeWidth={0} className="ml-0.5" />
        </div>
      </button>

      {/* Center Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="w-[20px] h-[34px] border border-white/30 rounded-full flex items-start justify-center p-2">
          {/* Animated Scroll Dot */}
          <div className="w-1 h-1.5 bg-white/80 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;