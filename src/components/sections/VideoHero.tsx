"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, Volume2, VolumeX } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { motion } from "framer-motion";

/* ============================= */
/* Types */
/* ============================= */

type LayoutType = "glass-bottom" | "minimal";
type PlayVariant = "glass" | "floating";

interface VideoHeroProps {
  videoSrc: string;
  /** small loop used in the hero (15s) */
  heroSrc?: string;
  /** high-quality source used in the modal/full player */
  modalSrc?: string;

  layout?: LayoutType;
  playVariant?: PlayVariant;

  logoSrc?: string;
  logoAlt?: string;
  logoWidth?: number;
  logoHeight?: number;

  title?: string;
  description?: string;

  watchLabel?: string;

  autoOpenAfter?: number;
  pauseWhenOutOfView?: boolean;
  className?: string;
  showGlassCard?: boolean;
}

/* ============================= */
/* Component */
/* ============================= */

const VideoHero: React.FC<VideoHeroProps> = ({
  videoSrc,
  heroSrc,
  modalSrc,
  layout = "glass-bottom",
  playVariant = "glass",
  logoSrc,
  logoAlt = "Logo",
  logoWidth = 140,
  logoHeight = 24,
  title,
  description,
  watchLabel = "Watch Showreel",
  autoOpenAfter,
  pauseWhenOutOfView = false,
  className = "",
  showGlassCard = false,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isInView, setIsInView] = useState(true);
  const [isVideoPaused, setIsVideoPaused] = useState(true);

  /* ============================= */
  /* Intersection Observer */
  /* ============================= */

  useEffect(() => {
    // Observe hero when `pauseWhenOutOfView` is enabled
    if (!pauseWhenOutOfView) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [pauseWhenOutOfView, autoOpenAfter]);

  /* ============================= */
  /* Pause / Resume Video */
  /* ============================= */

  useEffect(() => {
    if (!pauseWhenOutOfView) return;

    if (!videoRef.current) return;

    if (!isInView) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => { });
    }
  }, [isInView, pauseWhenOutOfView]);

  /* ============================= */
  /* Auto Open Modal */
  /* ============================= */

  // Auto-open modal behavior disabled to prevent automatic modal showing.

  /* ============================= */
  /* Limit Background Playback */
  /* ============================= */

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;

    let timer: number | null = null;

    const clearTimer = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    };

    const startTimer = () => {
      clearTimer();
      timer = window.setTimeout(() => {
        v.pause();
      }, 15000);
    };

    const onSeeked = () => {
      if (v.currentTime >= 15) v.pause();
    };

    const onPlay = () => {
      setIsVideoPaused(false);
      startTimer();
    };

    const onPause = () => {
      setIsVideoPaused(true);
      clearTimer();
    };

    const onEnded = () => {
      setIsVideoPaused(true);
      clearTimer();
    };

    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("ended", onEnded);
    v.addEventListener("seeked", onSeeked);

    // set initial paused state
    setIsVideoPaused(!!v.paused);

    if (!v.paused) startTimer();

    return () => {
      clearTimer();
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("seeked", onSeeked);
    };
  }, []);

  /* ============================= */
  /* Prefetch modal source on intent */
  /* ============================= */
  const prefetchModal = () => {
    const src = modalSrc ?? videoSrc;
    if (!src) return;
    // avoid duplicating link
    if (document.querySelector(`link[rel="preload"][href="${src}"]`)) return;
    const l = document.createElement("link");
    l.rel = "preload";
    l.as = "video";
    l.href = src;
    document.head.appendChild(l);
  };

  /* ============================= */
  /* Toggle Mute */
  /* ============================= */

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  /* ============================= */
  /* Play / Pause modal video when dialog opens/closes */
  /* ============================= */
  useEffect(() => {
    if (isModalOpen && modalVideoRef.current) {
      modalVideoRef.current.play().catch(() => { /* autoplay may be blocked; user can press play */ });
    } else if (!isModalOpen && modalVideoRef.current) {
      modalVideoRef.current.pause();
      try { modalVideoRef.current.currentTime = 0; } catch (e) { /* ignore */ }
    }
  }, [isModalOpen]);

  /* ============================= */
  /* Listen for prefetch custom events from child buttons */
  /* ============================= */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const handler = () => prefetchModal();
    el.addEventListener("video-prefetch", handler as EventListener);
    return () => el.removeEventListener("video-prefetch", handler as EventListener);
  }, [heroRef.current]);

  /* ============================= */
  /* Render */
  /* ============================= */

  return (
    <section
      ref={heroRef}
      className={`relative w-full bg-black ${layout === "minimal"
        ? "sm:min-h-screen overflow-hidden"
        : "sm:h-[55vh] md:h-[70vh] lg:h-[85vh] overflow-hidden"
        } ${className}`}
      style={{ lineHeight: 0 }}
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        src={heroSrc ?? videoSrc}
        autoPlay
        muted={isMuted}
        playsInline
        className="w-full h-auto sm:absolute sm:inset-0 sm:w-full sm:h-full object-contain sm:object-cover object-center z-0"
        style={{ display: 'block', verticalAlign: 'top' }}
      />

      {/* ============================= */}
      {/* GLASS CARD LAYOUT */}
      {/* ============================= */}

      {(layout === "glass-bottom" || showGlassCard) && (
        <div className="absolute bottom-0 left-0 lg:left-30 right-0 p-0 sm:p-2 md:p-4 z-20 translate-y-0 sm:translate-y-0">
          <div className="max-w-7xl md:mx-auto px-2 sm:px-6 pb-2 sm:pb-0">
            <motion.div
              className="bg-black/35 backdrop-blur-md sm:bg-black/40 sm:backdrop-blur-lg rounded-xl sm:rounded-2xl p-2 sm:p-5 md:p-8 max-w-[280px] sm:max-w-lg md:max-w-sm ml-0 md:ml-0 border border-white/10 shadow-xl"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {logoSrc && (
                <Image
                  src={logoSrc}
                  alt={logoAlt}
                  width={logoWidth}
                  height={logoHeight}
                  className="w-20 h-auto sm:w-auto"
                />
              )}
              {title && (
                <h1 className="text-xs sm:text-base md:text-xl lg:text-2xl font-light text-white leading-tight sm:leading-[1.1] tracking-tight my-1.5 sm:my-3">
                  {title}
                </h1>
              )}

              {description && (
                <p className="text-white/70 text-[10px] sm:text-sm md:text-base leading-relaxed mb-2 sm:mb-4 font-light">
                  {description}
                </p>
              )}

              {playVariant === "glass" && (
                <GlassPlayButton
                  label={watchLabel}
                  onClick={() => setIsModalOpen(true)}
                  onPreload={prefetchModal}
                  isPaused={isVideoPaused}
                />
              )}
            </motion.div>
          </div>
        </div>
      )}

      {/* Overlay */}
      <div className="hidden sm:block absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/20 z-10" />

      {/* ============================= */}
      {/* MINIMAL LAYOUT */}
      {/* ============================= */}

      {layout === "minimal" && playVariant === "floating" && (
        <FloatingPlayButton
          label="Watch Reel"
          onClick={() => setIsModalOpen(true)}
          isPaused={isVideoPaused}
          onPreload={prefetchModal}
          className="absolute bottom-4 left-4 md:bottom-8 md:left-8 lg:bottom-12 lg:left-12"
        />
      )}

      {/* ============================= */}
      {/* Modal */}
      {/* ============================= */}

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl w-full p-0 bg-black">
          <DialogHeader className="sr-only">
            <DialogTitle>Showreel</DialogTitle>
          </DialogHeader>

          <video
            ref={modalVideoRef}
            src={modalSrc ?? videoSrc}
            controls
            className="w-full h-auto"
          />
        </DialogContent>
      </Dialog>

      {/* ============================= */}
      {/* Mute Button */}
      {/* ============================= */}

      <button
        onClick={toggleMute}
        className="absolute bottom-4 right-4 md:bottom-8 md:right-12 w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/40 flex items-center justify-center text-white/60 hover:text-white transition-all z-20"
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
    </section>
  );
};

export default VideoHero;

/* ============================= */
/* Glass Button */
/* ============================= */

const GlassPlayButton = ({
  label,
  onClick,
  onPreload,
  isPaused = false,
}: {
  label: string;
  onClick: () => void;
  onPreload?: () => void;
  isPaused?: boolean;
}) => (
  <button
    onClick={onClick}
    onPointerEnter={(e) => {
      // dispatch event for parent listener
      (e.currentTarget as HTMLElement).dispatchEvent(new CustomEvent('video-prefetch'));
      if (onPreload) onPreload();
    }}
    onTouchStart={(e) => {
      (e.currentTarget as HTMLElement).dispatchEvent(new CustomEvent('video-prefetch'));
      if (onPreload) onPreload();
    }}
    className="inline-flex items-center gap-1 sm:gap-2 border border-white/20 bg-white/20 backdrop-blur-sm text-white px-2 py-1.5 rounded-full text-[10px] sm:text-sm font-medium transition-colors hover:bg-white/10 sm:px-5 sm:py-2.5"
  >
    <div className="relative flex items-center">
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-full bg-white/20"
        animate={
          isPaused
            ? { scale: [0.8, 1.8, 2.6], opacity: [0.5, 0.15, 0] }
            : { scale: 1, opacity: 0 }
        }
        transition={isPaused ? { repeat: Infinity, duration: 1.2, ease: "easeOut" } : { duration: 0.2 }}
      />

      <motion.span className="sm:hidden" animate={{ scale: isPaused ? 1.05 : 1 }} transition={{ duration: 0.3 }}>
        <Play size={10} fill="white" />
      </motion.span>

      <motion.span className="hidden sm:inline" animate={{ scale: isPaused ? 1.05 : 1 }} transition={{ duration: 0.3 }}>
        <Play size={14} fill="white" />
      </motion.span>
    </div>

    {label}
  </button>
);

/* ============================= */
/* Floating Button */
/* ============================= */

const FloatingPlayButton = ({
  label,
  onClick,
  onPreload,
  className = "",
  isPaused = false,
}: {
  label: string;
  onClick: () => void;
  onPreload?: () => void;
  className?: string;
  isPaused?: boolean;
}) => (
  <motion.button
    onClick={onClick}
    onPointerEnter={(e) => {
      (e.currentTarget as HTMLElement).dispatchEvent(new CustomEvent('video-prefetch'));
      if (onPreload) onPreload();
    }}
    onTouchStart={(e) => {
      (e.currentTarget as HTMLElement).dispatchEvent(new CustomEvent('video-prefetch'));
      if (onPreload) onPreload();
    }}
    className={`flex items-center gap-4 text-white group cursor-pointer z-20 ${className}`}
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, delay: 1 }}
  >
    <motion.div
      className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 ease-out transform group-hover:scale-105"
      animate={isPaused ? { scale: [1, 1.06, 1], boxShadow: ["0 0 0 rgba(255,255,255,0.0)", "0 0 12px rgba(255,255,255,0.06)", "0 0 0 rgba(255,255,255,0.0)"] } : { scale: 1 }}
      transition={isPaused ? { repeat: Infinity, duration: 1.2, ease: "easeOut" } : { duration: 0.2 }}
    >
      <motion.span aria-hidden className="absolute inset-0 rounded-full bg-white/20"
        animate={isPaused ? { scale: [0.9, 1.6, 2.4], opacity: [0.5, 0.12, 0] } : { scale: 1, opacity: 0 }}
        transition={isPaused ? { repeat: Infinity, duration: 1.2, ease: "easeOut" } : { duration: 0.2 }}
      />

      <Play size={16} fill="currentColor" strokeWidth={0} className="ml-0.5" />
    </motion.div>

    <span className="text-sm font-medium opacity-70 group-hover:opacity-100 transition-opacity duration-300">
      {label}
    </span>
  </motion.button>
);