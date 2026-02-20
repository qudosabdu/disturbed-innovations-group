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

  layout?: LayoutType;
  playVariant?: PlayVariant;

  logoSrc?: string;
  logoAlt?: string;

  title?: string;
  description?: string;

  watchLabel?: string;

  autoOpenAfter?: number;
  pauseWhenOutOfView?: boolean;

  className?: string;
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
  title,
  description,
  watchLabel = "Watch Showreel",
  autoOpenAfter,
  pauseWhenOutOfView = false,
  className = "",
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isInView, setIsInView] = useState(true);

  /* ============================= */
  /* Intersection Observer */
  /* ============================= */

  useEffect(() => {
    // Observe hero when either pauseWhenOutOfView or autoOpenAfter is enabled
    if (!pauseWhenOutOfView && !autoOpenAfter) return;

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
      videoRef.current.play().catch(() => {});
    }
  }, [isInView, pauseWhenOutOfView]);

  /* ============================= */
  /* Auto Open Modal */
  /* ============================= */

  useEffect(() => {
    if (!autoOpenAfter || !isInView) return;

    const timer = setTimeout(() => {
      videoRef.current?.pause();
      setIsModalOpen(true);
    }, autoOpenAfter);

    return () => clearTimeout(timer);
  }, [autoOpenAfter, isInView]);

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
      className={`relative w-full overflow-hidden bg-black ${
        layout === "minimal" ? "min-h-screen" : "h-[85vh] min-h-[600px]"
      } ${className}`}
    >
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
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

      {/* ============================= */}
      {/* GLASS CARD LAYOUT */}
      {/* ============================= */}

      {layout === "glass-bottom" && (
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="bg-black/40 backdrop-blur-lg rounded-2xl p-8 md:p-10 max-w-xl border border-white/10"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              {logoSrc && (
                <Image
                  src={logoSrc}
                  alt={logoAlt}
                  width={188}
                  height={32}
                />
              )}

              {title && (
                <h1 className="text-xl md:text-2xl font-light text-white leading-[1.15] tracking-tight my-3">
                  {title}
                </h1>
              )}

              {description && (
                <p className="text-white/70 text-sm leading-relaxed mb-4 max-w-md font-light">
                  {description}
                </p>
              )}

              {playVariant === "glass" && (
                <GlassPlayButton
                  label={watchLabel}
                  onClick={() => setIsModalOpen(true)}
                />
              )}
            </motion.div>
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
          className="absolute bottom-8 left-8 md:bottom-12 md:left-12"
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
        className="absolute bottom-8 right-8 md:right-12 w-12 h-12 rounded-full border border-white/40 flex items-center justify-center text-white/60 hover:text-white transition-all z-20"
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
}: {
  label: string;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className="inline-flex items-center gap-2 border border-white/20 bg-white/20 backdrop-blur-sm text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors hover:bg-white/10"
  >
    <Play size={14} fill="white" />
    {label}
  </button>
);

/* ============================= */
/* Floating Button */
/* ============================= */

const FloatingPlayButton = ({
  label,
  onClick,
  className = "",
}: {
  label: string;
  onClick: () => void;
  className?: string;
}) => (
  <motion.button
    onClick={onClick}
    className={`flex items-center gap-4 text-white group cursor-pointer ${className}`}
    initial={{ opacity: 0, x: -50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, delay: 1 }}
  >
    <div className="w-12 h-12 rounded-full border border-white/40 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 ease-out transform group-hover:scale-105">
      <Play size={16} fill="currentColor" strokeWidth={0} className="ml-0.5" />
    </div>

    <span className="text-sm font-medium opacity-70 group-hover:opacity-100 transition-opacity duration-300">
      {label}
    </span>
  </motion.button>
);