"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, ArrowUpRight, Play, Check, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import Assets from "@/lib/assests";
import Image from "next/image";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";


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
  "Retail Displays",
];

export default function HyperGramPage() {
  const [activeApp, setActiveApp] = useState(0);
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
    <main className="bg-white text-[#0A0A0A]">
      <Header />

      {/* Hero Section */}
      <section ref={heroRef} className="relative w-full h-[85vh] min-h-[600px] overflow-hidden">
        <video
          ref={videoRef}
          src="/assets/videos/Hypergram Showreel_2026_Jan.mp4"
          autoPlay
          muted={isMuted}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-2 md:p-4 lg:p-6">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              className="glass-card bg-black/40 backdrop-blur-lg rounded-2xl p-8 md:p-10 max-w-xl border border-white/10"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Image src={Assets.HyperGram} alt="HyperGram Logo" width={188} height={32} /> 
              <h1 className="text-xl md:text-2xl font-light text-white leading-[1.15] tracking-tight my-3">
                The future of holographic technology
              </h1>
              <p className="text-white/70 text-sm font-normal  leading-relaxed mb-3 max-w-md font-light">
                Revolutionary 3D experiences with holographic content — no screens required.
              </p>
              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogTrigger asChild>
                  <button className="inline-flex items-center gap-2 border border-white/20 bg-white/20 backdrop-blur-sm text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors hover:bg-white/10">
                    <Play size={14} fill="white" />
                    Watch Showreel
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl w-full p-0 bg-black">
                  <DialogHeader className="sr-only">
                    <DialogTitle>HyperGram Showreel</DialogTitle>
                  </DialogHeader>
                  <video
                    ref={modalVideoRef}
                    src="/assets/videos/Hypergram Showreel_2026_Jan.mp4"
                    controls
                    className="w-full h-auto rounded-lg"
                  />
                </DialogContent>
              </Dialog>
            </motion.div>
          </div>
        </div>
        {/* speaker mute icon */}
        <button onClick={toggleMute} className="absolute bottom-6 right-6 md:bottom-12 md:right-12 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all">
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </section>

      {/* Technology Section */}
      <section className="p-24 md:p-32 " style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>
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
              <span className="label-caps text-[13px] font-medium tracking-[0.2em] text-[#737373] mb-4 block">
                TECHNOLOGY
              </span>
              <h2 className="text-2xl text-[#141414] md:text-5xl font-light leading-[1.15] tracking-tight mb-4">
                8K Ultra-HD<br />
                Holographic<br />
                Displays
              </h2>
              <p className="text-[#737373] text-lg leading-relaxed font-normal mb-4 max-w-md">
                HyperGram is a full 360° experience, utilizing the latest
                evolvement in holographic technology. Our experiences use
                ultra-HD 8K picture quality holographic projections that work
                in any light format and can be scaled up and down to any size
                required.
              </p>

              {/* Feature Grid */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 mb-10">
                {features.map((f, i) => (
                    <div key={i} className="flex items-center gap-3 rounded-full ">
                    <Check size={14} className="flex-shrink-0 rounded-full p-1 bg-[#141414]/10 text-[#141414]" strokeWidth={2} />
                    <span className="text-sm text-[#737373] font-normal">{f.text}</span>
                    </div>
                ))}
              </div>

              <a
                href="/contact"
                className="btn-primary font-normal text-[15px] bg-[#FFFFFF]/80 text-[#141414] hover:bg-white hover:shadow-lg px-6 py-3 rounded-full font-medium transition-all border-[#1414141A]/10 border-2"
              >
                Contact Us
              </a>
            </motion.div>

            {/* Hologram Visual */}
            <motion.div 
              className="rounded-lg overflow-hidden flex items-center justify-center min-h-[500px]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <video
                src="/assets/videos/Signify_Transperancy.mp4"
                autoPlay
                loop
                muted
                className="w-full h-full object-cover rounded-lg"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden py-5 md:py-10 px-6 md:px-12 lg:px-32 bg-[#141414]">
        <div className="absolute top-0 left-0 w-1/2 h-1/2" style={{ background: "radial-gradient(circle at 0% 0%, #6E0CC3 0%, #141414 50%)", filter: "blur(150px)" }}></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2" style={{ background: "radial-gradient(circle at 100% 100%, #6E0CC3 0%, #141414 50%)", filter: "blur(150px)" }}></div>
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="label-caps text-[13px] font-medium tracking-[0.2em] text-[#FFFFFF] mb-4 block">
              APPLICATIONS
            </span>
            <h2 className="text-3xl text-white md:text-5xl font-medium leading-[1.15] tracking-tight mb-4">
              Unlimited possibilities
            </h2>
            <p className="text-[#737373] text-[17px] font-normal max-w-lg mx-auto leading-relaxed">
              With no boundaries and unlimited potential for 3D projects, we will transport you
              into new worlds of creative exploration.
            </p>
          </motion.div>

          {/* Applications List + Image */}
          <motion.div 
            className="grid lg:grid-cols-2 gap-12 items-start"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="label-caps text-[13px] font-medium tracking-[0.2em] text-[#FFFFFF] mb-5 block">
                ALL APPLICATIONS
              </span>
              <div className="flex flex-col">
                {applications.map((app, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveApp(i)}
                    className={`text-left py-5 border-b border-[#E6E6E6] transition-all duration-300 ${
                      activeApp === i
                        ? "text-[#FFFFFF] font-medium"
                        : "text-[#71717A] hover:text-[#FFFFFF]"
                    }`}
                  >
                    <span className="text-lg">{app}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div 
              className="rounded-2xl overflow-hidden"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <img
                src={assets.applications[activeApp]}
                alt={applications[activeApp]}
                className="w-full aspect-[4/3] object-cover transition-all duration-500"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="relative py-24 md:py-32 px-6 md:px-12 lg:px-24">
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #FAF5FF 0%, #F5F3FF 50%, #F3E8FF 100%)", zIndex: 0 }}></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="label-caps text-[13px] font-medium tracking-[0.2em] text-[#737373] mb-2 block">
              GALLERY
            </span>
            <h2 className="text-3xl md:text-5xl font-light text-[#141414] leading-[1.15] tracking-tight mb-2">
              Our Work in Action
            </h2>
            <p className="text-[#737373] text-lg font-normal max-w-2xl mx-auto leading-relaxed">
              Explore our portfolio of breathtaking holographic installations and experiences.
            </p>
          </motion.div>

          {/* Gallery Grid */}
          <motion.div 
            className="relative"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.6,
                  delay: 0.2,
                  staggerChildren: 0.1
                }
              }
            }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Array.from({ length: 3 }, (_, i) => assets.gallery[(galleryIndex + i) % assets.gallery.length]).map((img, i) => (
                <motion.div 
                  key={i} 
                  className="rounded-2xl overflow-hidden aspect-[4/3]"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                  }}
                >
                  <img
                    src={img}
                    alt={`Gallery ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </motion.div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => setGalleryIndex((galleryIndex - 1 + assets.gallery.length) % assets.gallery.length)}
              className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-black/5 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all z-10"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => setGalleryIndex((galleryIndex + 1) % assets.gallery.length)}
              className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-black/5 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all z-10"
            >
              <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* From In-House to Full House Section */}
      <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#141414]">
        <div className="absolute top-0 left-0 w-1/2 h-1/2" style={{ background: "radial-gradient(circle at 0% 0%, rgba(110,12,195,0.4) 0%, transparent 100%)", filter: "blur(150px)", zIndex: 1 }}></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2" style={{ background: "radial-gradient(circle at 100% 100%, rgba(110,12,195,0.4) 0%, transparent 100%)", filter: "blur(150px)", zIndex: 1 }}></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            className="grid lg:grid-cols-2 gap-16 items-start mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <h2 className="text-3xl md:text-5xl text-white font-light leading-[1.15] tracking-tight mb-8">
                From in-house<br />
                to full house
              </h2>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-white hover:opacity-70 transition-opacity"
              >
                Work with us
                <ArrowRight size={14} />
              </a>
            </motion.div>

            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="text-[#71717A] text-[15px] leading-relaxed font-light">
                If the ideal creative team for building your brand does not work
                at Disturbed, they likely work with Disturbed. Our extended, full-house
                team includes 10,000+ curated creative freelancers from 100+ countries.
              </p>
              <p className="text-[#71717A] text-[15px] leading-relaxed font-light">
                So when your brief requires very specific creative skills,
                knowledge of a rare language, or niche industry expertise, you
                still get the full package through Disturbed and don&apos;t need to
                shop around.
              </p>
            </motion.div>
          </motion.div>

          {/* Brand Logos */}
          <motion.div 
            className="flex items-center justify-center gap-12 flex-wrap opacity-60"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: {
                  duration: 0.6,
                  delay: 0.6,
                  staggerChildren: 0.05
                }
              }
            }}
          >
            {assets.brands.map((logo, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
                }}
              >
                <Image
                  src={logo}
                  alt="Brand logo"
                  width={32}
                  height={32}
                  className="h-6 md:h-8 w-auto object-contain grayscale"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
