"use client";

import React, { useState } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import VideoHero from "@/components/sections/VideoHero";
import GradientBackground from "@/components/GradientBackground";
import Assets from "@/lib/assests";
import Image from "next/image";
import { Send } from "lucide-react";
import BrandServicesSection from "@/components/sections/brand-services-section";
import BrandGrid from "@/components/sections/brand-grid";
import LocationActivations from "@/components/sections/location-activations";
import FeaturedProjectsSlider from "@/components/sections/featured-projects-slider";

export default function PpcPage() {
  const [form, setForm] = useState({ name: "", company: "", email: "", phone: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: wire form submission and tracking (UTM/pixel)
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />

      <VideoHero
        heroSrc="/assets/videos/2026_Jan_Hy_pergram_Hero_15.webm"
        modalSrc="/assets/videos/2026_Jan_Hy_pergram _Showreel.webm"
        videoSrc="/assets/videos/Hypergram Showreel_2026_Jan.mp4"
        layout="minimal"
        playVariant="floating"
        pauseWhenOutOfView
        title="PPC Campaign — Contact Us"
        description="Submit your campaign brief and we’ll follow up with a tailored proposal."
        showGlassCard={false}
      />

      <section className="relative py-12 md:py-20 px-6 md:px-12 lg:px-32 bg-[#141414]">
        <GradientBackground />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Form */}
            <form onSubmit={handleSubmit} className="space-y-6 relative z-20">
              <h2 className="text-3xl md:text-4xl font-light text-white">
                Let’s Create
              </h2>
              {/* <p className="text-white/70">
                Share a brief overview, budget and timeline — we&apos;ll respond with a tailored plan.
              </p> */}

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs md:text-sm font-medium text-white mb-2">
                    Your Name <span className="text-white">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Smith"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-[4px] border border-[#E6E6E680] bg-white text-[#141414] text-sm placeholder:text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#141414]/10 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs md:text-sm font-medium text-white mb-2">
                    Company <span className="text-white">*</span>
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Your Company"
                    value={form.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-[4px] border border-[#E6E6E680] bg-white text-[#141414] text-sm placeholder:text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#141414]/10 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs md:text-sm font-medium text-white mb-2">
                    Email Address <span className="text-white">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-[4px] border border-[#E6E6E680] bg-white text-[#141414] text-sm placeholder:text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#141414]/10 focus:border-transparent transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs md:text-sm font-medium text-white mb-2">
                    Phone Number <span className="text-white">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+44 123 456 7890"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-[4px] border border-[#E6E6E680] bg-white text-[#141414] text-sm placeholder:text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#141414]/10 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs md:text-sm font-medium text-white mb-2">
                  Campaign Brief, Goals & Budget <span className="text-white">*</span>
                </label>
                <textarea
                  name="message"
                  placeholder="Tell us about your campaign, goals, channels, budget, and timeline..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3.5 rounded-xl border border-[#E6E6E680] bg-white text-[#141414] text-sm placeholder:text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#141414]/10 focus:border-transparent transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-white border border-[#141414]/10 md:text-base text-[#141414] px-8 py-3.5 rounded-full text-sm font-medium hover:bg-[#141414] hover:text-white transition-colors shadow-sm"
              >
                <Send className="w-3 md:w-4 h-3 md:h-4" />
                Send Brief
              </button>
            </form>

            {/* Right: Image */}
            <div className="w-full flex items-center justify-center">
              <div className="w-full max-w-xl rounded-2xl overflow-hidden shadow-lg">
                <Image src={Assets.StudioService.src} alt="Creative Studio" width={1200} height={800} className="w-full h-auto object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <BrandGrid  />
      <BrandServicesSection />
      <LocationActivations />
      <FeaturedProjectsSlider /> 

      <Footer />
    </main>
  );
}
