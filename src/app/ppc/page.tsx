"use client";

import React, { useState } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import VideoHero from "@/components/sections/VideoHero";
import GradientBackground from "@/components/GradientBackground";
import Assets from "@/lib/assests";
import Image from "next/image";
import { Send } from "lucide-react";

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
      <Header forceWhiteBg={true} />

      <VideoHero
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
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-light text-white">Tell us about your campaign</h2>
              <p className="text-white/70">Share a brief overview, budget and timeline — we&apos;ll respond with a tailored plan.</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" className="px-4 py-3 rounded-[6px] w-full text-[#141414]" />
                <input name="company" value={form.company} onChange={handleChange} required placeholder="Company" className="px-4 py-3 rounded-[6px] w-full text-[#141414]" />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input name="email" value={form.email} onChange={handleChange} required type="email" placeholder="Email" className="px-4 py-3 rounded-[6px] w-full text-[#141414]" />
                <input name="phone" value={form.phone} onChange={handleChange} required placeholder="Phone" className="px-4 py-3 rounded-[6px] w-full text-[#141414]" />
              </div>

              <textarea name="message" value={form.message} onChange={handleChange} required rows={6} placeholder="Campaign brief, goals, channels, budget..." className="w-full px-4 py-3 rounded-xl text-[#141414]" />

              <button type="submit" className="inline-flex items-center gap-2 bg-white text-[#141414] px-6 py-3 rounded-full">
                <Send />
                Send brief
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

      <Footer />
    </main>
  );
}
