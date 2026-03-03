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
import { loadGSAP, prefersReducedMotion } from "@/lib/animation";

/* ============================= */
/* Types */
/* ============================= */

type LayoutType = "glass-bottom" | "minimal";
type PlayVariant = "glass" | "floating";

interface VideoHeroProps {
  videoSrc: string;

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
  const glassCardRef = useRef<HTMLDivElement>(null);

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
  /* Glass Card Entrance Animation */
  /* ============================= */

  useEffect(() => {
    if (!(layout === 'glass-bottom' || showGlassCard) || prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then(gsap => {
      const g = gsap as any;
      ctx = g.context(() => {
        if (glassCardRef.current) {
          g.fromTo(glassCardRef.current, { autoAlpha: 0, y: 40 }, {
            autoAlpha: 1, y: 0, duration: 0.7, ease: 'expo.out', delay: 0.3
          });
        }
      });
    });
    return () => ctx?.revert();
  }, [layout, showGlassCard]);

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
  /* Toggle Mute */
  /* ============================= */

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  /* ============================= */
  /* Render */
  /* ============================= */

  return (
    <section
      ref={heroRef}
      className={`relative w-full overflow-hidden bg-black ${layout === "minimal"
        ? "min-h-screen"
        : "h-[50vh] sm:h-[55vh] md:h-[70vh] lg:h-[85vh] min-h-80 sm:min-h-90 md:min-h-120 lg:min-h-150"
        } ${className}`}
    >
      <VhStyles />
      {/* Background Video */}
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        muted={isMuted}
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/20" />

      {/* ============================= */}
      {/* GLASS CARD LAYOUT */}
      {/* ============================= */}

      {(layout === "glass-bottom" || showGlassCard) && (
        <div className="absolute bottom-0 left-0 lg:left-30 right-0 p-1 sm:p-2 md:p-4">
          <div className="max-w-7xl md:mx-auto px-4 sm:px-6">
            <div
              ref={glassCardRef}
              className="bg-black/40 backdrop-blur-lg rounded-2xl p-3 sm:p-5 md:p-8 max-w-3xs sm:max-w-lg md:max-w-sm ml-1 md:ml-0 border border-white/10"
            >
              {logoSrc && (
                <Image
                  src={logoSrc}
                  alt={logoAlt}
                  width={logoWidth}
                  height={logoHeight}
                />
              )}
              {title && (
                <h1 className="text-sm sm:text-base md:text-xl lg:text-2xl font-light text-white leading-[1.1] tracking-tight my-2 sm:my-3">
                  {title}
                </h1>
              )}

              {description && (
                <p className="text-white/70 text-[12px] sm:text-sm md:text-base leading-relaxed mb-3 sm:mb-4 font-light">
                  {description}
                </p>
              )}

              {playVariant === "glass" && (
                <GlassPlayButton
                  label={watchLabel}
                  onClick={() => setIsModalOpen(true)}
                  isPaused={isVideoPaused}
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============================= */}
      {/* MINIMAL LAYOUT */}
      {/* ============================= */}

      {layout === "minimal" && playVariant === "floating" && (
        <FloatingPlayButton
          label="Watch Reel"
          onClick={() => setIsModalOpen(true)}
          isPaused={isVideoPaused}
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
            src={videoSrc}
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
  isPaused = false,
}: {
  label: string;
  onClick: () => void;
  isPaused?: boolean;
}) => (
  <button
    onClick={onClick}
    className="inline-flex items-center gap-1 sm:gap-2 border border-white/20 bg-white/20 backdrop-blur-sm text-white px-3 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors hover:bg-white/10 sm:px-5 sm:py-2.5"
  >
    <div className="relative flex items-center">
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-white/20"
        style={{
          animation: isPaused ? 'vh-ripple 1.2s ease-out infinite' : 'none',
          opacity: isPaused ? undefined : 0,
        }}
      />

      <span
        className="sm:hidden"
        style={{ transform: isPaused ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.3s' }}
      >
        <Play size={12} fill="white" />
      </span>

      <span
        className="hidden sm:inline"
        style={{ transform: isPaused ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.3s' }}
      >
        <Play size={14} fill="white" />
      </span>
    </div>

    {label}
  </button>
);

/* ============================= */
/* Floating Button */
/* ============================= */

function FloatingPlayButton({
  label,
  onClick,
  className = "",
  isPaused = false,
}: {
  label: string;
  onClick: () => void;
  className?: string;
  isPaused?: boolean;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then(gsap => {
      const g = gsap as any;
      ctx = g.context(() => {
        if (btnRef.current) {
          g.fromTo(btnRef.current, { autoAlpha: 0, x: -50 }, {
            autoAlpha: 1, x: 0, duration: 0.8, ease: 'expo.out', delay: 1
          });
        }
      });
    });
    return () => ctx?.revert();
  }, []);

  return (
    <button
      ref={btnRef}
      onClick={onClick}
      className={`flex items-center gap-4 text-white group cursor-pointer ${className}`}
    >
      <div
        className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 ease-out transform group-hover:scale-105 relative"
        style={{ animation: isPaused ? 'vh-pulse 1.2s ease-out infinite' : 'none' }}
      >
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-white/20"
          style={{
            animation: isPaused ? 'vh-ripple 1.2s ease-out infinite' : 'none',
            opacity: isPaused ? undefined : 0,
          }}
        />

        <Play size={16} fill="currentColor" strokeWidth={0} className="ml-0.5 relative z-10" />
      </div>

      <span className="text-sm font-medium opacity-70 group-hover:opacity-100 transition-opacity duration-300">
        {label}
      </span>
    </button>
  );
}

/* ============================= */
/* CSS Keyframes (injected once) */
/* ============================= */

const VhStyles = () => (
  <style>{`
    @keyframes vh-ripple {
      0% { transform: scale(0.8); opacity: 0.5; }
      100% { transform: scale(2.6); opacity: 0; }
    }
    @keyframes vh-pulse {
      0%, 100% { transform: scale(1); box-shadow: 0 0 0 rgba(255,255,255,0); }
      50% { transform: scale(1.06); box-shadow: 0 0 12px rgba(255,255,255,0.06); }
    }
  `}</style>
);