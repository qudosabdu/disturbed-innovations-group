"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, ArrowUpRight, Play, Check, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import Assets from "@/lib/assests";
import Image from "next/image";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import VideoHero from "@/components/sections/VideoHero";
import GradientBackground from "@/components/GradientBackground";
import ApplicationsSection from "@/components/sections/ApplicationsSection";
import FullHouseSection from "@/components/sections/FullHouseSection";
import GallerySection from "@/components/sections/GallerySection";


const assets = {
  hero: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80",
  hologram: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
  gallery: [
    Assets.HyperTouch1.src,
    Assets.HyperTouch2.src,
    Assets.HyperTouch3.src,
    Assets.HyperTouchTechnology.src,
  ],
  applications: [
    Assets.Mobile1.src,
    Assets.Hyper1.src,
    Assets.Hyper2.src,
    Assets.Mobile2.src,
  ],
  brands: [
    Assets.PepsiW,
    Assets.WWEW,
    Assets.SamsungW,
    Assets.VodafoneW,
    Assets.NestleW,
    Assets.UniversalW,
    Assets.RedBullW,
  ],
};

const features = [
  { icon: "✓", text: "No screens or glass required" },
  { icon: "✓", text: "Works in any lighting condition" },
  { icon: "✓", text: "True 3D floating displays" },
  { icon: "✓", text: "Indoor & outdoor compatible" },
  { icon: "✓", text: "Ultra-HD 8K picture quality" },
  { icon: "✓", text: "Scalable to any size" },
  { icon: "✓", text: "360° viewing experience" },
  { icon: "✓", text: "Custom content creation" },
];

const applications = [
  "Product Launches",
  "Brand Activations",
  "Event Experiences",
  "Retail Activations",
];

export default function HyperGramPage() {

  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play();
      timerRef.current = setTimeout(() => {
        if (isHeroVisible) {
          video.pause();
          setIsModalOpen(true);
        }
      }, 15000);
    }
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [isHeroVisible]);

  useEffect(() => {
    if (isModalOpen && modalVideoRef.current) {
      modalVideoRef.current.play();
    } else if (!isModalOpen && modalVideoRef.current) {
      modalVideoRef.current.pause();
      modalVideoRef.current.currentTime = 0;
    }
  }, [isModalOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsHeroVisible(entry.isIntersecting);
          if (videoRef.current) {
            if (entry.isIntersecting) {
              videoRef.current.play();
            } else {
              videoRef.current.pause();
            }
          }
        });
      },
      { threshold: 0.1 }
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

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <main className="bg-white text-[#141414]">
      <Header />

      {/* Hero Section */}

      <VideoHero
        videoSrc="/assets/videos/Hypergram Showreel_2026_Jan.mp4"
        layout="minimal"
        playVariant="glass"
        pauseWhenOutOfView
        showGlassCard
        autoOpenAfter={15000}
        logoSrc={Assets.HyperGram}
        logoWidth={180}
        logoHeight={30}
        title="The future of holographic technology"
        description="Revolutionary 3D experiences with holographic content — no screens required."
      />
      {/* Technology Section */}
      <section className="p-10 lg:p-32 " style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>

        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid lg:grid-cols-2 gap-13 items-start"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="label-caps text-xs md:text-[13px] font-medium tracking-[0.2em] text-[#737373] mb-4 block">
                TECHNOLOGY
              </span>
              <h2 className="text-2xl text-[#141414] md:text-5xl font-light leading-[1.15] tracking-tight mb-4">
                8K Ultra-HD <br className="hidden lg:block" />
                Holographic <br className="hidden lg:block" />
                Displays
              </h2>
              <p className="text-[#737373] text-sm md:text-lg leading-relaxed font-normal mb-4 max-w-md">
                HyperGram is a full 360° experience, utilizing the latest
                evolvement in holographic technology. Our experiences use
                ultra-HD 8K picture quality holographic projections that work
                in any light format and can be scaled up and down to any size
                required.
              </p>

              {/* Feature Grid */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 mb-10">
                {features.map((f, i) => (
                  <div key={i} className="flex items-center gap-1 md:gap-3 rounded-full ">
                    <Check size={14} className="flex-shrink-0 rounded-full p-1 bg-[#141414]/10 text-[#141414]" strokeWidth={2} />
                    <span className="text-xs md:text-sm text-[#737373] font-normal">{f.text}</span>
                  </div>
                ))}
              </div>

              <a
                href="/contact"
                className="font-normal text-[15px] bg-[#FFFFFF]/80 text-[#141414] hover:bg-white hover:shadow-lg px-6 py-3 rounded-full transition-all"
              >
                Contact Us
              </a>
            </motion.div>

            {/* Hologram Visual */}
            <motion.div
              className="w-full rounded-lg overflow-hidden flex items-center justify-center md:min-h-[500px]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <video
                src="/assets/videos/Signify-transperancy.webm"
                autoPlay
                loop
                muted
                className="w-full h-auto object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <ApplicationsSection
        paddingY="py-5 md:py-10"
        title="Unlimited possibilities"
        description="With no boundaries and unlimited potential for 3D projects, we will transport you into new worlds of creative exploration."
        applications={applications}
        imageSrc={assets.applications[0]}
      />

      {/* Gallery Section */}
      <GallerySection
        title="Our Work in Action"
        description="Explore our portfolio of breathtaking holographic installations and experiences."
        images={assets.gallery}
        headingSize="text-3xl md:text-5xl"
      />

      {/* From In-House to Full House Section */}
      <FullHouseSection
        title={
          <>
            From in-house <br className="hidden md:block" />
            to full house
          </>
        }
        paragraphs={[
          "If the ideal creative team for building your brand does not work at Disturbed, they likely work with Disturbed. Our extended, full-house team includes 10,000+ curated creative freelancers from 100+ countries.",
          "So when your brief requires very specific creative skills, knowledge of a rare language, or niche industry expertise, you still get the full package through Disturbed and don't need to shop around."
        ]}
        brands={assets.brands}
        gapClass="gap-16"
      />


      <Footer />
    </main>
  );
}
