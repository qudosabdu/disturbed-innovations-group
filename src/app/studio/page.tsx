"use client";

import React, { useState } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { ArrowRight, ArrowLeft } from "lucide-react";

const showcaseItems = [
  {
    title: "Holographic Product Launch",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop",
  },
  {
    title: "Interactive Brand Experience",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
  },
  {
    title: "Event Visual Design",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop",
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
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-[#F5F0FF] to-white text-center px-6">
        <div className="max-w-3xl mx-auto">
          <span className="label-caps text-[#71717A] mb-4 block tracking-[0.2em]">FULL PRODUCTION SERVICES</span>
          <h1 className="text-[#0A0A0A] mb-6">
            Where creativity meets technology
          </h1>
          <p className="text-[#71717A] text-base md:text-lg font-light max-w-xl mx-auto mb-10 leading-relaxed">
            From concept to execution, we create stunning 3D content and immersive visual experiences that captivate audiences worldwide.
          </p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="/contact"
              className="bg-[#0A0A0A] text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-[#222] transition-colors"
            >
              Start a Project
            </a>
            <a
              href="/work"
              className="border border-[#0A0A0A] text-[#0A0A0A] px-8 py-3.5 rounded-full text-sm font-medium hover:bg-[#0A0A0A] hover:text-white transition-colors"
            >
              View Portfolio
            </a>
          </div>
        </div>
      </section>

      {/* Showcase Grid */}
      <section className="py-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {showcaseItems.map((item) => (
              <div key={item.title} className="group relative rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <p className="text-white text-sm font-medium">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Service Creative Production */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="label-caps text-[#71717A] mb-4 block tracking-[0.2em]">WHAT WE DO</span>
            <h2 className="text-[#0A0A0A] mb-4">Full-Service Creative Production</h2>
            <p className="text-[#71717A] text-base font-light max-w-lg mx-auto">
              Our in-house creative team brings your vision to life with cutting-edge technology and artistic excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Services List */}
            <div>
              <span className="label-caps text-[#71717A] mb-8 block tracking-[0.2em]">ALL SERVICES</span>
              <div className="flex flex-col">
                {services.map((service, i) => (
                  <button
                    key={service}
                    onClick={() => setActiveService(i)}
                    className={`text-left py-5 border-t border-black/10 text-lg transition-colors ${
                      activeService === i
                        ? "text-[#0A0A0A] font-medium"
                        : "text-[#71717A] hover:text-[#0A0A0A]"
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
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700&h=500&fit=crop"
                alt="Creative production"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto text-center">
          <span className="label-caps text-[#71717A] mb-4 block tracking-[0.2em]">CAPABILITIES</span>
          <h2 className="text-[#0A0A0A] mb-12">Everything you need, in-house</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {capabilities.map((cap) => (
              <span
                key={cap}
                className="bg-white border border-black/10 text-[#0A0A0A] px-8 py-4 rounded-full text-sm font-medium"
              >
                {cap}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#0F0F0F] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="label-caps text-white/50 mb-4 block tracking-[0.2em]">OUR PROCESS</span>
            <h2 className="text-white">From concept to creation</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <div key={step.number} className="relative">
                {i > 0 && (
                  <div className="hidden md:block absolute -left-4 top-6 w-8 h-px bg-white/20" />
                )}
                <div className="text-4xl md:text-5xl font-light text-[#FF7E33] mb-4 tracking-tight">
                  {step.number}
                </div>
                <h4 className="text-white text-base font-medium mb-2">{step.title}</h4>
                <p className="text-white/50 text-sm font-light leading-relaxed">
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
