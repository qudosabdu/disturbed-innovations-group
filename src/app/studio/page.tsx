"use client";

import React, { useState } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { ArrowRight, ArrowLeft } from "lucide-react";
import Assets from "@/lib/assests";
import { sub } from "date-fns";

const showcaseItems = [
  {
    title: "Holographic Product Launch",
    subtitle:"3D / Motion",
    image: Assets.Studio1.src,
  },
  {
    title: "Interactive Brand Experience",
    subtitle:"Immersive",
    image: Assets.Studio2.src,
  },
  {
    title: "Event Visual Design",
    subtitle:"Creative Direction",
    image: Assets.Studio3.src,
  },
];

const services = [
  "3D Content Creation",
  "Motion Design",
  "Creative Concepting",
  "Immersive Experiences",
];

const capabilities = [
  "Brand Identity",
  "VFX & CGI",
  "Multi-platform Content",
  "Photography",
];

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description: "We learn about your brand, goals, and vision.",
  },
  {
    number: "02",
    title: "Concept",
    description: "Our team develops creative concepts and strategies.",
  },
  {
    number: "03",
    title: "Production",
    description: "We bring concepts to life with cutting-edge tech.",
  },
  {
    number: "04",
    title: "Delivery",
    description: "Final assets optimised for all platforms.",
  },
];

export default function StudioPage() {
  const [activeService, setActiveService] = useState(0);

  return (
    <main className="min-h-screen bg-white">
      <Header forceWhiteBg={true} />

      {/* Hero */}
      <section className="relative pt-32 pb-20  text-center px-6 overflow-hidden">
        {/* Color Overlays */}
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#FECDD399] rounded-full blur-3xl opacity-90"></div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-[#FAE8FF66] rounded-full blur-3xl opacity-85"></div>
        <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-1/2 h-1/2 bg-[#FBCFE880] rounded-full blur-3xl opacity-75"></div>
        
        <div className="max-w-3xl mx-auto relative z-10">
          <span className="label-caps text-[#737373] text-[13px] font-medium mb-4 block tracking-[0.2em]">FULL PRODUCTION SERVICES</span>
          <h1 className="text-[#141414] mb-4 font-light text-3xl md:text-4xl lg:text-6xl leading-tight">
            Where creativity meets technology
          </h1>
          <p className="text-[#737373] text-sm md:text-[17px] font-normal max-w-xl mx-auto mb-4 leading-relaxed">
            From concept to execution, we create stunning 3D content and immersive visual experiences that captivate audiences worldwide.
          </p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="/contact"
              className=" text-[#141414] px-8 py-3.5 border border-[#14141433] rounded-full text-[15px] font-normal hover:bg-[#0A0A0A] hover:text-white transition-colors"
            >
              Start a Project
            </a>
            <a
              href="/work"
              className="border border-[#14141433] text-[#141414] px-8 py-3.5 rounded-full text-[15px] font-normal hover:bg-[#0A0A0A] hover:text-white transition-colors"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* Showcase Grid */}
      <section className="py-20 px-6 md:px-12 lg:px-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {showcaseItems.map((item) => (
              <div key={item.title} className="group relative overflow-hidden" style={{ width: '100%', height: '400px', borderRadius: '16px' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <span className="text-sm text-[#737373] font-normal block mb-1">{item.subtitle}</span>
                  <p className="text-white text-xl font-medium">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Service Creative Production */}
      <section className="py-24 px-6 md:px-12 lg:px-32 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="label-caps text-[#737373] font-medium text-[13px] mb-4 block tracking-[0.2em]">WHAT WE DO</span>
            <h2 className="text-[#141414] mb-4 font-light text-6xl">Full-Service Creative Production</h2>
            <p className="text-[#737373] text-[17px] font-normal max-w-2xl mx-auto">
              Our in-house creative team brings your vision to life with cutting-edge technology and artistic excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Services List */}
            <div>
              <span className="label-caps text-[#737373] font-medium text-[13px] mb-8 block tracking-[0.2em]">ALL SERVICES</span>
              <div className="flex flex-col">
                {services.map((service, i) => (
                  <button
                    key={service}
                    onClick={() => setActiveService(i)}
                    className={`text-left py-5 border-t border-[#141414]/10 text-3xl transition-colors ${
                      activeService === i
                        ? "text-[#141414] font-normal"
                        : "text-[#737373] hover:text-[#141414] font-light"
                    }`}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="rounded-2xl overflow-hidden">
              <img
                src={Assets.StudioService.src}
                alt="Creative production"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 px-6 md:px-12 lg:px-32 relative overflow-hidden">
        {/* Gradient overlay from left bottom */}
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 blur-xl opacity-60" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)", borderRadius: "0 100% 0 0" }}></div>
        
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="label-caps text-[#737373] text-[13px] font-medium mb-4 block tracking-[0.2em]">CAPABILITIES</span>
          <h2 className="text-[#141414] mb-16 text-6xl font-light">Everything you need, in-house</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {capabilities.map((cap) => (
              <span
                key={cap}
                className="bg-[#F5F5F5] border border-[#E6E6E6] text-[#141414] px-6 py-3 rounded-2xl text-sm font-medium flex items-center justify-center min-w-[220px]"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6 md:px-12 lg:px-32 bg-[#141414] text-white relative overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-1/3 h-full bg-[#6E0CC366] blur-3xl opacity-70"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 rounded-tl-full"></div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <span className="label-caps text-white font-medium text-[13px] mb-4 block tracking-[0.2em]">OUR PROCESS</span>
            <h2 className="text-white font-light text-6xl mb-16">From concept to creation</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <div key={step.number} className="relative">
                {i > 0 && (
                  <div className="hidden md:block absolute -left-16 top-6 w-8 h-px bg-[#E6E6E6]" />
                )}
                <div className="text-4xl md:text-5xl font-light text-white/50 mb-4 tracking-tight">
                  {step.number}
                </div>
                <h4 className="text-white text-lg font-medium mb-2">{step.title}</h4>
                <p className="text-white/50 text-sm font-normal leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
