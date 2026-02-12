"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Play, Check, ChevronLeft, ChevronRight } from "lucide-react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";

const assets = {
  hero: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80",
  hologram: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
  gallery: [
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    "https://images.unsplash.com/photo-1559223607-a43c990c692c?w=600&q=80",
  ],
  applications: [
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80",
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    "https://images.unsplash.com/photo-1559223607-a43c990c692c?w=600&q=80",
  ],
  brands: [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/pepsi-logo-CEP2Hyya-1.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/wwe-logo-D2xp0pSH-1.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/samsung-logo-C-pLwWt0-1.png",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/qualcomm-logo-C2fXM2-M-1.png",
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

  return (
    <main className="bg-white text-[#0A0A0A]">
      <Header />

      {/* Hero Section */}
      <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden">
        <img
          src={assets.hero}
          alt="HyperGram holographic display"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-24">
          <div className="max-w-7xl mx-auto">
            <div className="glass-card bg-black/40 backdrop-blur-lg rounded-2xl p-8 md:p-10 max-w-xl border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-purple-500" />
                <span className="text-[11px] uppercase tracking-[0.15em] text-white/70 font-medium">
                  HYPERGRAM
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl font-normal text-white leading-[1.15] tracking-tight mb-3">
                The future of holographic technology
              </h1>
              <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-md font-light">
                Revolutionary 3D experiences with holographic content — no screens required.
              </p>
              <a
                href="#showreel"
                className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors"
              >
                <Play size={14} fill="white" />
                Watch Showreel
              </a>
            </div>
          </div>
        </div>
        {/* Expand Icon */}
        <button className="absolute bottom-6 right-6 md:bottom-12 md:right-12 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/40 transition-all">
          <ArrowUpRight size={16} />
        </button>
      </section>

      {/* Technology Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="label-caps text-[11px] tracking-[0.2em] text-[#71717A] mb-5 block">
                TECHNOLOGY
              </span>
              <h2 className="text-3xl md:text-[42px] font-normal leading-[1.15] tracking-tight mb-6">
                8K Ultra-HD<br />
                Holographic<br />
                Displays
              </h2>
              <p className="text-[#71717A] text-[15px] leading-relaxed font-light mb-8 max-w-md">
                HyperGram is a full 360° experience, utilizing the latest
                evolvement in holographic technology. Our experiences use
                ultra-HD 8K picture quality holographic projections that work
                in any light format and can be scaled up and down to any size
                required.
              </p>

              {/* Feature Grid */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-3 mb-10">
                {features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <Check size={14} className="text-[#0A0A0A] flex-shrink-0" strokeWidth={2} />
                    <span className="text-[13px] text-[#0A0A0A] font-light">{f.text}</span>
                  </div>
                ))}
              </div>

              <a
                href="/contact"
                className="btn-primary text-sm border-[#0A0A0A] text-[#0A0A0A]"
              >
                Contact Us
              </a>
            </div>

            {/* Hologram Visual */}
            <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
              <div className="w-full h-full bg-gradient-to-br from-[#1A1A1A] via-[#2A1A3A] to-[#1A1A1A] flex items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-purple-600/20 blur-3xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#F7F7F8]">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="label-caps text-[11px] tracking-[0.2em] text-[#71717A] mb-4 block">
              APPLICATIONS
            </span>
            <h2 className="text-3xl md:text-[42px] font-normal leading-[1.15] tracking-tight mb-4">
              Unlimited possibilities
            </h2>
            <p className="text-[#71717A] text-[15px] font-light max-w-lg mx-auto leading-relaxed">
              With no boundaries and unlimited potential for 3D projects, we will transport you
              into new worlds of creative exploration.
            </p>
          </div>

          {/* Applications List + Image */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="label-caps text-[11px] tracking-[0.2em] text-[#71717A] mb-6 block">
                ALL APPLICATIONS
              </span>
              <div className="flex flex-col">
                {applications.map((app, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveApp(i)}
                    className={`text-left py-5 border-b border-black/10 transition-all duration-300 ${
                      activeApp === i
                        ? "text-[#0A0A0A] font-medium"
                        : "text-[#71717A] hover:text-[#0A0A0A]"
                    }`}
                  >
                    <span className="text-lg">{app}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden">
              <img
                src={assets.applications[activeApp]}
                alt={applications[activeApp]}
                className="w-full aspect-[4/3] object-cover transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-caps text-[11px] tracking-[0.2em] text-[#71717A] mb-4 block">
              GALLERY
            </span>
            <h2 className="text-3xl md:text-[42px] font-normal leading-[1.15] tracking-tight mb-4">
              Our Work in Action
            </h2>
            <p className="text-[#71717A] text-[15px] font-light max-w-lg mx-auto leading-relaxed">
              Explore our portfolio of breathtaking holographic installations and experiences.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {assets.gallery.slice(galleryIndex, galleryIndex + 3).map((img, i) => (
                <div key={i} className="rounded-2xl overflow-hidden aspect-[4/3]">
                  <img
                    src={img}
                    alt={`Gallery ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            {/* Navigation Arrow */}
            <button
              onClick={() => setGalleryIndex((galleryIndex + 1) % assets.gallery.length)}
              className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-black/5 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all z-10"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* From In-House to Full House Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 lg:px-24 bg-[#F7F7F8]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
            <div>
              <h2 className="text-3xl md:text-[42px] font-normal leading-[1.15] tracking-tight mb-8">
                From in-house<br />
                to full house
              </h2>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#0A0A0A] hover:opacity-70 transition-opacity"
              >
                Work with us
                <ArrowRight size={14} />
              </a>
            </div>

            <div className="space-y-6">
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
            </div>
          </div>

          {/* Brand Logos */}
          <div className="flex items-center justify-start gap-12 flex-wrap opacity-60">
            {assets.brands.map((logo, i) => (
              <img
                key={i}
                src={logo}
                alt="Brand logo"
                className="h-6 md:h-8 w-auto object-contain grayscale"
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
