"use client";

import React, { useState, useRef } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Assets from "@/lib/assests";
import LocationActivationsAbout from "@/components/sections/LocationActivationsAbout";

const stats = [
  { value: "35+", label: "Years Experience" },
  { value: "300+", label: "Global Clients" },
  { value: "100+", label: "Countries" },
  { value: "500+", label: "Campaigns" },
];

const approachSteps = [
  {
    title: "Strategise",
    description:
      "We develop comprehensive strategies that align with your brand goals and market position.",
  },
  {
    title: "Design",
    description:
      "Our creative team designs innovative experiences that captivate and engage your audience.",
  },
  {
    title: "Execute",
    description:
      "From concept to completion, we deliver flawless execution of every campaign.",
  },
  {
    title: "Measure",
    description:
      "We track and analyze results to optimize performance and demonstrate ROI.",
  },
];

const locations = [
  {
    title: "Shopping Malls",
    subtitle: "High-traffic retail environments",
    image: Assets.ShopingMall.src,
  },
  {
    title: "Train Stations",
    subtitle: "Commuter touchpoints",
    image: Assets.TrainStation.src,
  },
  {
    title: "Music Events",
    subtitle: "Festival & concert activations",
    image: Assets.MusicEvents.src,
  },
  {
    title: "Sports Arenas",
    subtitle: "High-energy fan engagement",
    image: Assets.SportArena.src,
  },
];

export default function AboutPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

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
          <span className="label-caps text-[#737373] mb-4 block tracking-[0.2em]">OUR STORY</span>
          <h1 className="text-[#141414] mb-6">
            We help brands create unforgettable experiences
          </h1>
          <p className="text-[#737373] text-base md:text-lg font-light max-w-md mx-auto leading-relaxed">
            Strategise. Design. Execute.
          </p>
        </div>
      </section>

      {/* Our Story + Stats */}
      <section className="relative py-24 px-6 md:px-12 lg:px-32 bg-[#0F0F0F] text-white overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-1/3 h-full bg-[#6E0CC366] blur-3xl opacity-70"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 rounded-tl-full"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Copy */}
            <div>
              <h2 className="text-white font-light text-3xl md:text-6xl mb-6">Our Story</h2>
              <div className="space-y-5 text-white font-normal text-base leading-relaxed">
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
                  className="bg-[#F5F5F5] border border-[#E6E6E6] rounded-xl p-8 text-center"
                >
                  <div className="text-3xl md:text-4xl font-light text-[#141414] mb-2 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-[#141414] text-sm font-normal">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-24 px-6 md:px-12 lg:px-32" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="label-caps text-[#737373] font-medium text-[13px] mb-4 block tracking-[0.2em]">OUR APPROACH</span>
            <h2 className="text-[#141414] font-light text-6xl">How We Work</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Steps */}
            <div className="flex flex-col relative">
              {approachSteps.map((step) => (
                <div
                  key={step.title}
                  onMouseEnter={() => setHoveredStep(step.title)}
                  onMouseLeave={() => setHoveredStep(null)}
                  onFocus={() => setHoveredStep(step.title)}
                  onBlur={() => setHoveredStep(null)}
                  tabIndex={0}
                  className="pb-8 pt-6 border-b border-[#141414]/10 text-3xl text-[#141414] relative"
                >
                  {step.title}

                  <div
                    className={`mt-4 text-[#141414] text-sm font-light overflow-hidden transition-all duration-300 ease-out ${
                      hoveredStep === step.title
                        ? "max-h-40 opacity-100 translate-y-0"
                        : "max-h-0 opacity-0 -translate-y-2"
                    }`}
                    style={{ willChange: "max-height, opacity, transform" }}
                  >
                    <div className="py-1">{step.description}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right side content */}
            <div className="space-y-8">
              <div className="bg-[#ffffff]/50 border border-white/20 rounded-xl p-8">
                <p className="text-[#141414] text-[15px] leading-relaxed font-light mb-6">
                  If the ideal creative team for building your brand does not work at Disturbed, they likely work with Disturbed. Our extended, full-house team includes 10,000+ curated creative freelancers from 100+ countries.
                </p>
                <a
                  href="/contact"
                  className="inline-flex border border-[#141414]/10 rounded-full px-4 py-2 items-center gap-2 text-[#141414] text-[15px] font-normal hover:opacity-70 transition-opacity"
                >
                  Work with us <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="rounded-2xl overflow-hidden">
                <img
                  src={Assets.OurApproach.src}
                  alt="Team collaboration"
                  className="w-full h-[240px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Where We Activate */}
    <LocationActivationsAbout />
      <Footer />
    </main>
  );
}
