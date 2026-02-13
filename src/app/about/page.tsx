"use client";

import React, { useState, useRef } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { ArrowLeft, ArrowRight } from "lucide-react";

const stats = [
  { value: "35+", label: "Years Experience" },
  { value: "300+", label: "Global Clients" },
  { value: "100+", label: "Countries" },
  { value: "500+", label: "Campaigns" },
];

const approachSteps = [
  "Strategise",
  "Design",
  "Execute",
  "Measure",
];

const locations = [
  {
    title: "Shopping Malls",
    subtitle: "High-traffic retail environments",
    image: "https://images.unsplash.com/photo-1567449303078-57ad995bd329?w=400&h=300&fit=crop",
  },
  {
    title: "Train Stations",
    subtitle: "Commuter touchpoints",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=400&h=300&fit=crop",
  },
  {
    title: "Music Events",
    subtitle: "Festival & concert activations",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=300&fit=crop",
  },
  {
    title: "Sports Arenas",
    subtitle: "High-energy fan engagement",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=400&h=300&fit=crop",
  },
];

export default function AboutPage() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 320;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Header forceWhiteBg={true} />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-[#F5F0FF] to-white text-center px-6">
        <div className="max-w-3xl mx-auto">
          <span className="label-caps text-[#71717A] mb-4 block tracking-[0.2em]">OUR STORY</span>
          <h1 className="text-[#0A0A0A] mb-6">
            We help brands create unforgettable experiences
          </h1>
          <p className="text-[#71717A] text-base md:text-lg font-light max-w-md mx-auto leading-relaxed">
            Strategise. Design. Execute.
          </p>
        </div>
      </section>

      {/* Our Story + Stats */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#0F0F0F] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Copy */}
            <div>
              <h2 className="text-white text-3xl md:text-4xl mb-8">Our Story</h2>
              <div className="space-y-5 text-white/60 text-[15px] font-light leading-relaxed">
                <p>
                  Disturbed Media Group is a sister company of Ingage Media, a full-service marketing and media agency. Combining over 35 years of experience creating the most effective, engaging, and disruptive campaigns by utilising an expansive network of outdoor, digital, and experiential solutions.
                </p>
                <p>
                  We are the go-to company for disturbing consumers in a competitive ever-changing world! We are passionate about providing brands their creative voice, where they want to be seen and heard!
                </p>
                <p>
                  From 8K Ultra-HD holographic displays to app-free AR experiences, we push the boundaries of what&apos;s possible in modern advertising and experiential marketing.
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#1A1A1A] border border-white/5 rounded-xl p-8 text-center"
                >
                  <div className="text-3xl md:text-4xl font-light text-white mb-2 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-white/50 text-sm font-light">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="label-caps text-[#71717A] mb-4 block tracking-[0.2em]">OUR APPROACH</span>
            <h2 className="text-[#0A0A0A]">How We Work</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Steps */}
            <div className="flex flex-col">
              {approachSteps.map((step) => (
                <div
                  key={step}
                  className="py-5 border-t border-black/10 text-lg text-[#0A0A0A]"
                >
                  {step}
                </div>
              ))}
            </div>

            {/* Right side content */}
            <div className="space-y-8">
              <div className="bg-[#FAFAFA] border border-black/5 rounded-xl p-8">
                <p className="text-[#0A0A0A] text-[15px] leading-relaxed font-light mb-6">
                  If the ideal creative team for building your brand does not work at Disturbed, they likely work with Disturbed. Our extended, full-house team includes 10,000+ curated creative freelancers from 100+ countries.
                </p>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 text-[#0A0A0A] text-sm font-medium hover:opacity-70 transition-opacity"
                >
                  Work with us <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=300&fit=crop"
                  alt="Team collaboration"
                  className="w-full h-[240px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where We Activate */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="label-caps text-[#71717A] mb-4 block tracking-[0.2em]">GLOBAL REACH</span>
            <h2 className="text-[#0A0A0A] mb-4">Where We Activate</h2>
            <p className="text-[#71717A] text-base font-light">
              Explore where our brand experiences connect with audiences.
            </p>
          </div>

          {/* Scrollable locations */}
          <div className="relative">
            <div
              ref={scrollRef}
              className="flex gap-5 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {locations.map((loc) => (
                <div
                  key={loc.title}
                  className="min-w-[280px] md:min-w-[300px] snap-start group relative rounded-2xl overflow-hidden aspect-[4/3] flex-shrink-0"
                >
                  <img
                    src={loc.image}
                    alt={loc.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-5 left-5">
                    <p className="text-white text-sm font-medium">{loc.title}</p>
                    <p className="text-white/60 text-xs font-light">{loc.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation arrows */}
            <button
              onClick={() => scroll("left")}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#0A0A0A]" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md hover:bg-white transition-colors"
            >
              <ArrowRight className="w-4 h-4 text-[#0A0A0A]" />
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
