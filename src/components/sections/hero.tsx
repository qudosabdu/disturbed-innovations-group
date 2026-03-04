"use client";
import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Mail, Play, Volume2, VolumeX } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';

const HeroSection: React.FC = () => {
  const videoSrc = "/assets/videos/Hypertouch_2022.webm";

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const watchBtnRef = useRef<HTMLButtonElement>(null);
  const muteBtnRef = useRef<HTMLButtonElement>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 } // Trigger when 10% of the hero is visible
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
    };
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const video = videoRef.current;
    if (video && isInView) {
      video.play().catch(() => {}); // Ignore play errors
      timer = setTimeout(() => {
        video.pause();
        setIsModalOpen(true);
      }, 15000);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isInView]);

  useEffect(() => {
    if (!isInView && isModalOpen) {
      setIsModalOpen(false);
    }
  }, [isInView, isModalOpen]);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then(gsap => {
      const g = gsap as any;
      ctx = g.context(() => {
        g.fromTo(watchBtnRef.current, { autoAlpha: 0, x: -50 }, { autoAlpha: 1, x: 0, duration: 0.8, ease: 'expo.out', delay: 1 });
        g.fromTo(muteBtnRef.current, { autoAlpha: 0, x: 50 }, { autoAlpha: 1, x: 0, duration: 0.8, ease: 'expo.out', delay: 1.2 });
      });
    });
    return () => ctx?.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted={isMuted}
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoSrc} type="video/webm" />
      </video>

      {/* Dark Overlay for contrast */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>


      {/* Bottom Left Watch Reel Button */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogTrigger asChild>
          <button
            ref={watchBtnRef}
            type="button"
            className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-20 flex items-center gap-4 text-white group cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 ease-out transform group-hover:scale-105">
              <Play size={16} fill="currentColor" strokeWidth={0} className="ml-0.5" />
            </div>
            <span className="text-sm font-medium opacity-70 group-hover:opacity-100 transition-opacity duration-300">
              Watch Reel
            </span>
          </button>
        </DialogTrigger>
        <DialogContent className="max-w-4xl w-full p-0 bg-black">
          <DialogHeader className="sr-only">
            <DialogTitle>Showreel</DialogTitle>
          </DialogHeader>
          <video
            ref={modalVideoRef}
            src="/assets/videos/Hypertouch_2022.webm"
            controls
            className="w-full h-auto"
          />
        </DialogContent>
      </Dialog>

      {/* Bottom Right Speaker Button */}
      <button
        ref={muteBtnRef}
        onClick={toggleMute}
        className="absolute bottom-8 right-8 md:bottom-12 md:right-12 w-12 h-12 rounded-full border border-white/40 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all z-20"
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>

    </section>
  );
};

export default HeroSection;