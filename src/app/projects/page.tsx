"use client";

import React, { useState } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import Image from "next/image";
import Assets from "@/lib/assests";
import { motion } from "framer-motion";

const categories = ["All", "HyperGram", "HyperTouch", "Bespoke Creations"];

const projects = [
  {
    title: "WWE 02 Arena",
    slug: "wwe-money-in-the-bank",
    description: "Transforming fan experiences with holographic championship displays",
    image: Assets.WWE_Live,
    tags: ["Holographic", "3D Display", "O2 Arena"],
    category: "HyperGram",
  },
  {
    title: "UEFA Women's Euros",
    slug: "uefa-womens-euros",
    description: "Delivering immersive brand activations across 10+ stadiums, reaching over 500,000 attendees.",
    image: Assets.UefaHypergram,
    tags: ["Holographic", "3D Display", "Global Events"],
    category: "HyperGram",
  },
  {
    title: "Bahamas Tourism Board",
    slug: "bahamas-tourism-board",
    description: "Industry-first HyperGram experience in London",
    image: Assets.BahamasHypergram,
    tags: ["Holographic", "3D Display", "London"],
    category: "HyperGram",
  },
  {
    title: "Cristiano Ronaldo",
    // slug: "cristiano-ronaldo-hologram",
    description: "We created a HyperTouch campaign for Unilever,directly in collaboration with Cristiano Ronaldo.",
    image: Assets.RonaldoHypertouch,
    tags: ["Sports", "Holographic", "Events",],
    category: "HyperTouch",
  },
  {
    title: "Mattel",
    //  slug: "mattel-hypertouch",
    description: "The experience delivered for Mattel, in Europe, was for the iconic ‘Barbie’ brand and their ‘Dreamhouse’ playset.",
    image: Assets.MattelHypertouch,
    tags: ["Retail", "AR", "Europe",],
    category: "HyperTouch",
  },
  {
    title: "Xiaomi",
    // slug: "xiaomi-hypertouch",
    description: "We worked with Xiaomi for their European launch of their new ‘Redmi Note 10’ 5G smartphone.",
    image: Assets.XiaomiHypertouch,
    tags: ["Technology", "Events", "Product Launch"],
    category: "HyperTouch",
  },
  {
    title: "Nescafe Experience",
    // slug: "squishmallows-3d-hologram",
    description: "Promoting product with stunning 3D holographic displays",
    image: Assets.NescafeExperience,
    tags: ["Holographic", "3D Display", "Product Promotion"],
    category: "HyperGram",
  },
  {
    title: "Terry's Chocolate Orange",
    // slug: "squishmallows-3d-hologram",
    description: "Terry's Product promotion with holographic 3D display",
    image: Assets.TerryChocolateOrange,
    tags: ["Holographic", "3D Display", "London"],
    category: "HyperGram",
  },
  {
    title: "Mastercard Priceless",
    // slug: "mastercard-priceless",
    description: "Industry-first HyperGram experience in London",
    image: Assets.MasterCard,
    tags: ["Holographic", "3D Display", "London"],
    category: "HyperGram",
  },
  {
    title: "Peugeot Holographic Display",
    // slug: "sixt-hypergram-experience",
    description: "Showcasing automotive excellence through holographic technology",
    image: Assets.DancingRobot,
    tags: ["Holographic", "3D Display", "European Showrooms"],
    category: "HyperGram",
  },

  {
    title: "VOXI by Vodafone",
    // slug: "sixt-hypergram-experience",
    description: "Innovative 3D hologram experiential in London",
    image: Assets.VOXIByVodafone,
    tags: ["Events", "Experiential", "Zurich"],
    category: "HyperGram",
  },

  {
    title: "Pepsi Live Experience",
    // slug: "pepsi-live-experience",
    description: "Bringing refreshment to life with 8K holographic displays",
    image: Assets.PepsiLiveExperience,
    tags: ["Holographic", "3D Display", "Multiple Global Locations"],
    category: "HyperGram",
  },

  {
    title: "Fulfil Protein Bars",
    //  slug: "fulfil-protein-bars-hypertouch",
    description: "Innovative 3D hologram experiential in London",
    image: Assets.FulfilProteinBars,
    tags: ["Holographic", "3D Display", "London",],
    category: "Bespoke Creations",
  },
  {
    title: "United Airlines",
    //  slug: "united-airlines-hypertouch",
    description: "Innovative 3D hologram experiential in London",
    image: Assets.UnitedAirlines,
    tags: ["Holographic", "3D Display", "London",],
    category: "Bespoke Creations",
  },
  {
    title: "Loreal",
    //  slug: "loreal-hypertouch",
    description: "Innovative 3D hologram experiential in London",
    image: Assets.Loreal,
    tags: ["Holographic", "3D Display", "London",],
    category: "Bespoke Creations",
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
      <section className="pt-40 pb-20 px-6 md:px-12 lg:px-32 bg-gradient-to-b from-[#F8F6FF] to-white text-center relative overflow-hidden">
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
          <motion.p
            className="label-caps text-[#737373] mb-4 tracking-[0.1em] text-xs lg:text-sm font-normal"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            PORTFOLIO
          </motion.p>
          <motion.h1
            className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight text-[#141414] leading-[1.1] mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Projects that make an impact
          </motion.h1>
          <motion.p
            className="text-[#737373] text-xs md:text-base lg:text-[17px] font-normal max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Propel your brand with Disturbed Media Group, where creativity meets productivity
          </motion.p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 px-6 md:px-12 lg:px-24 bg-white border-b border-black/5">
        <div
          className="max-w-7xl mx-auto flex flex-nowrap items-center md:justify-center gap-3 overflow-x-auto touch-pan-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {categories.map((cat, index) => (
            <motion.button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 whitespace-nowrap px-3 py-1.5 text-xs sm:px-6 sm:py-2 sm:text-sm rounded-full font-normal transition-all duration-300 ${activeCategory === cat
                  ? "bg-[#141414] text-white"
                  : "bg-[#F4F4F5] text-[#737373] hover:bg-[#E4E4E7] hover:text-[#0A0A0A]"
                }`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 px-6 md:px-12 lg:px-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {filteredProjects.map((project, index) => (
              project.slug ? (
                <motion.a
                  key={`${project.title}-${index}`}
                  href={`/projects/${project.slug}`}
                  className="group block"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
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
                  <p className="text-sm text-[#737373] font-light leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-normal text-[#141414]/70  rounded-full border border-[#E6E6E6]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.a>
              ) : (
                <motion.div
                  key={`${project.title}-${index}`}
                  className="block"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {/* Image */}
                  <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3] bg-[#F4F4F5]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-medium text-[#141414] mb-1 tracking-tight">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-[#737373] font-light leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs font-normal text-[#737373]/60  bg-[#F4F4F5] rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
