"use client";

import React, { useState } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import Image from "next/image";
import Assets from "@/lib/assests";

const categories = ["All", "HyperGram", "HyperTouch", "Activations", "Campaigns"];

const projects = [
  {
    title: "WWE Live Tour",
    slug: "wwe-money-in-the-bank",
    description: "Transforming fan experiences with holographic championship displays",
    image: Assets.WWE_Live,
    tags: ["Holographic", "3D Display", "DJ Arena"],
    category: "HyperGram",
  },
  {
    title: "Heineken Stadium Experience",
    slug: "heineken-stadium-experience",
    description: "Creating wow factor with lovable plush characters in 3D",
    image: Assets.HeinekenStadium,
    tags: ["Holographic", "3D Display", "UK Retail Locations"],
    category: "HyperGram",
  },
  {
    title: "Mastercard Priceless",
    slug: "mastercard-priceless",
    description: "Industry-first HyperGram experience in London",
    image: Assets.MasterCard,
    tags: ["Holographic", "3D Display", "London"],
    category: "HyperGram",
  },
  {
    title: "VOXI by Vodafone",
    slug: "sixt-hypergram-experience",
    description: "Innovative 3D hologram experiential in London",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop",
    tags: ["Holographic", "3D Display", "London"],
    category: "HyperTouch",
  },
  {
    title: "Nescafe Experience",
    slug: "squishmallows-3d-hologram",
    description: "Promoting product with stunning 3D holographic displays",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=400&fit=crop",
    tags: ["Holographic", "3D Display", "Product Promotion"],
    category: "HyperGram",
  },
  {
    title: "Terry's Chocolate Orange",
    slug: "squishmallows-3d-hologram",
    description: "Terry's Product promotion with holographic 3D display",
    image: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=600&h=400&fit=crop",
    tags: ["Holographic", "3D Display", "London"],
    category: "Activations",
  },
  {
    title: "Peugeot Holographic Display",
    slug: "sixt-hypergram-experience",
    description: "Showcasing automotive excellence through holographic technology",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop",
    tags: ["Holographic", "3D Display", "European Showrooms"],
    category: "HyperGram",
  },
  {
    title: "UEFA Women's Euros",
    slug: "uefa-womens-euros",
    description: "Delivering immersive brand activations across 10+ stadiums, reaching over 500,000 attendees.",
    image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&h=400&fit=crop",
    tags: ["Holographic", "3D Display", "Global Events"],
    category: "Campaigns",
  },
  {
    title: "VOXI by Vodafone",
    slug: "sixt-hypergram-experience",
    description: "Innovative 3D hologram experiential activation",
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=600&h=400&fit=crop",
    tags: ["Events", "Experiential", "Zurich"],
    category: "Activations",
  },
  {
    title: "Pepsi Live Experience",
    slug: "pepsi-live-experience",
    description: "Bringing refreshment to life with 8K holographic displays",
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=600&h=400&fit=crop",
    tags: ["Holographic", "3D Display", "Multiple Global Locations"],
    category: "Campaigns",
  },
];

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-background">
      <Header forceWhiteBg={true} />

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-[#F8F6FF] to-white text-center relative overflow-hidden">
        {/* Overlay from Top Left */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at top left, rgba(233, 213, 255, 0.6) 0%, transparent 70%)'
          }}
        />
        {/* Overlay from Center Right */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center right, rgba(221, 214, 254, 0.5) 0%, transparent 70%)'
          }}
        />
        {/* Overlay from Bottom Center */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at bottom center, rgba(252, 231, 243, 0.4) 0%, transparent 70%)'
          }}
        />
        <div className="max-w-4xl mx-auto relative z-10">
          <p className="label-caps text-[#71717A]  mb-6 tracking-[0.2em]">PORTFOLIO</p>
          <h1 className="text-4xl md:text-5xl lg:text-[56px] font-normal tracking-tight text-[#0A0A0A] leading-[1.1] mb-5">
            Projects that make an impact
          </h1>
          <p className="text-[#71717A] text-base md:text-lg font-light max-w-xl mx-auto">
            Propel your brand with Disturbed Media Group, where creativity meets productivity
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 px-6 md:px-12 lg:px-24 bg-white border-b border-black/5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#0A0A0A] text-white"
                  : "bg-[#F4F4F5] text-[#71717A] hover:bg-[#E4E4E7] hover:text-[#0A0A0A]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filteredProjects.map((project, index) => (
                <a
                  key={`${project.title}-${index}`}
                  href={`/work/${project.slug}`}
                  className="group block"
                >
                {/* Image */}
                <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3] bg-[#F4F4F5]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Title */}
                <h3 className="text-base font-medium text-[#0A0A0A] mb-1 tracking-tight">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#71717A] font-light leading-relaxed mb-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-[11px] font-medium text-[#71717A] bg-[#F4F4F5] rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
