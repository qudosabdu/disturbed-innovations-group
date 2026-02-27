"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface GallerySectionProps {
  label?: string
  title: string
  description: string
  images: (string | { src: string })[]
  headingSize?: string
}

export default function GallerySection({
  label = "GALLERY",
  title,
  description,
  images,
  headingSize = "text-2xl md:text-5xl",
}: GallerySectionProps) {
  const [galleryIndex, setGalleryIndex] = useState(0)

  const normalizedImages = images.map((img) =>
    typeof img === "string" ? img : img.src
  )

  return (
    <section className="relative py-10 md:py-32 px-6 md:px-12 lg:px-32">
      
      {/* Gradient Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #FAF5FF 0%, #F5F3FF 50%, #F3E8FF 100%)",
          zIndex: 0,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="label-caps text-xs md:text-[13px] font-medium tracking-[0.2em] text-[#737373] mb-2 block">
            {label}
          </span>

          <h2
            className={`${headingSize} font-light text-[#141414] leading-[1.15] tracking-tight mb-2`}
          >
            {title}
          </h2>

          <p className="text-[#737373] text-sm md:text-lg font-normal max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          className="relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0, y: 25 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.6,
                delay: 0.2,
                staggerChildren: 0.1,
              },
            },
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Array.from({ length: 3 }, (_, i) =>
              normalizedImages[
                (galleryIndex + i) % normalizedImages.length
              ]
            ).map((img, i) => (
              <motion.div
                key={i}
                className={`rounded-2xl overflow-hidden aspect-[4/3] ${
                  i > 0 ? "hidden sm:block" : ""
                }`}
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5 },
                  },
                }}
              >
                <img
                  src={img}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>

          {/* Navigation */}
          <button
            onClick={() =>
              setGalleryIndex(
                (galleryIndex - 1 + normalizedImages.length) %
                  normalizedImages.length
              )
            }
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-black/5 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all z-10"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() =>
              setGalleryIndex(
                (galleryIndex + 1) % normalizedImages.length
              )
            }
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg border border-black/5 flex items-center justify-center hover:bg-[#0A0A0A] hover:text-white transition-all z-10"
          >
            <ChevronRight size={18} />
          </button>
        </motion.div>

      </div>
    </section>
  )
}