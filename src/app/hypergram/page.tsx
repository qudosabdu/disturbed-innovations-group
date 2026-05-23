"use client";

import React, { useState, useRef, useEffect } from "react";
import { ArrowRight, ArrowUpRight, Play, Check, ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { loadGSAP, prefersReducedMotion } from "@/lib/animation";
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
    Assets.HypergramAmazon.src,
    Assets.HypergramDSC00755.src,
    Assets.HypergramFrame508.src,
    Assets.PepsiCo.src,
    Assets.UEFA.src,
    Assets.Spaceman.src
  ],
  applications: [
    Assets.Spaceman.src,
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
  { icon: "✓", text: " True floating 3D visual experiences" },
  { icon: "✓", text: "360° audience visibility" },
  { icon: "✓", text: "Works across indoor and outdoor environments" },
  { icon: "✓", text: "Performs perfectly in varied lighting conditions" },
  { icon: "✓", text: " Fully scalable to suit different spaces" },
  { icon: "✓", text: "Bespoke creative content development" },
  { icon: "✓", text: "Designed for short term activations and live experiences" },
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
  const techSectionRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    loadGSAP().then((gsap) => {
      if (!techSectionRef.current) return;
      const g = gsap as any;
      const label = techSectionRef.current.querySelector('[data-tech-label]');
      const heading = techSectionRef.current.querySelector('[data-tech-heading]');
      const para = techSectionRef.current.querySelector('[data-tech-para]');
      const feats = techSectionRef.current.querySelectorAll('[data-tech-feature]');
      const cta = techSectionRef.current.querySelector('[data-tech-cta]');
      const right = techSectionRef.current.querySelector('[data-tech-right]');

      g.set(label, { y: 30, autoAlpha: 0 });
      g.set(heading, { y: 45, autoAlpha: 0 });
      g.set(para, { y: 35, autoAlpha: 0 });
      g.set(feats, { y: 25, autoAlpha: 0 });
      g.set(cta, { y: 20, autoAlpha: 0 });
      g.set(right, { x: 60, autoAlpha: 0 });

      ctx = g.context(() => {
        const tl = g.timeline({
          scrollTrigger: {
            trigger: techSectionRef.current,
            start: 'top 85%',
            end: 'bottom 60%',
            scrub: 1.8,
          },
        });
        tl.to(label, { y: 0, autoAlpha: 1, duration: 1, ease: 'power2.out' }, 0);
        tl.to(heading, { y: 0, autoAlpha: 1, duration: 1.4, ease: 'power2.out' }, 0.3);
        tl.to(para, { y: 0, autoAlpha: 1, duration: 1.2, ease: 'power2.out' }, 0.7);
        tl.to(feats, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out', stagger: 0.15 }, 1.1);
        tl.to(cta, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 2.5);
        tl.to(right, { x: 0, autoAlpha: 1, duration: 1.6, ease: 'power2.out' }, 0.2);
      }, techSectionRef.current);
    });
    return () => ctx?.revert();
  }, []);

  return (
    <main className="bg-white text-[#141414]">
      <Header />

      {/* Hero Section */}

      <VideoHero
        heroSrc="/assets/videos/2026_Jan_Hy_pergram_Hero_15.webm"
        modalSrc="/assets/videos/2026_Jan_Hy_pergram _Showreel.webm"
        videoSrc="/assets/videos/Hypergram Showreel_2026_Jan.mp4"
        layout="minimal"
        playVariant="glass"
        pauseWhenOutOfView
        showGlassCard
        autoOpenAfter={15000}
        logoSrc={Assets.HyperGram}
        logoWidth={180}
        logoHeight={30}
        title="The future of holographic experiences"
        description="HyperGram’s experiences delivers immersive floating 3D moments that captivate audiences, transform spaces, and create moments people cannot ignore."
      />
      {/* Technology Section */}
      <section className=" lg:p-32 " style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>

        <div ref={techSectionRef} className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-13 items-start">
            <div className="p-10">
              {/* <span data-tech-label className="label-caps text-xs md:text-[13px] font-medium tracking-[0.2em] text-[#737373] mb-4 block">
                HyperGram delivers
              </span> */}
              <h2 data-tech-heading className="text-2xl text-[#141414] md:text-6xl font-light leading-[1.15] tracking-tight mb-4">
                HyperGram delivers  <br className="hidden lg:block" />
                immersive 360° <br className="hidden lg:block" />
                {/* Displays */}
                Holographic experiences
              </h2>

              <p data-tech-para className="text-[#737373] text-sm md:text-lg leading-relaxed font-normal mb-8 max-w-md">
                designed to stop audiences in their tracks. Using advanced floating 3D visual technology, HyperGram creates high impact real world moments that appear to exist in mid air, without the need for screens, glass, or headsets.
              </p>

              <p data-tech-para className="text-[#737373] text-sm md:text-lg leading-relaxed font-normal mb-8 max-w-md">
                Built for flexibility, HyperGram can be adapted for a wide range of environments, from retail and public spaces to live events, music experiences, and bespoke brand activations. <br />

              </p>

              <span data-tech-label className="label-caps text-xs md:text-sm font-semibold text-[#141414] mb-4 block capitalize">
                Feature points
              </span>

              {/* Feature Grid */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 mb-10">
                {features.map((f, i) => (
                  <div key={i} data-tech-feature className="flex items-center gap-1 md:gap-3 rounded-full ">
                    <Check size={14} className="flex-shrink-0 rounded-full p-1 bg-[#141414]/10 text-[#141414]" strokeWidth={2} />
                    <span className="text-xs md:text-sm text-[#737373] font-normal">{f.text}</span>
                  </div>
                ))}
              </div>

              <a
                data-tech-cta
                href="/contact"
                className="font-normal text-[15px] bg-[#FFFFFF]/80 text-[#141414] hover:bg-white hover:shadow-lg px-6 py-3 rounded-full transition-all"
              >
                Contact Us
              </a>
            </div>

            {/* Hologram Visual */}
            <div
              data-tech-right
              className="w-full rounded-lg overflow-hidden flex items-center justify-center md:min-h-[500px]"
            >
              <video
                src="/assets/videos/Signify-transperancy.webm"
                autoPlay
                loop
                muted
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
          </div>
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
            From in-house
            <br className="hidden md:block" />
            to full house!
          </>
        }
        paragraphs={[
          "World class creativity, without limitations.",
          "Our in house creative and innovation team develops bold concepts designed to capture attention and deliver real world impact.",
          "When a brief demands highly specialised technical execution, advanced visual effects, immersive engineering, or niche expertise, we collaborate with a trusted network of globally recognised specialist studios responsible for some of the world’s most iconic experiential and visual campaigns.",
          "This means every project gets the right minds behind it, whether developed entirely in house or powered by our extended innovation network, all delivered seamlessly through Disturbed Innovations Group."
        ]}
        brands={assets.brands}
        gapClass="gap-16"
      />


      <Footer />
    </main>
  );
}
