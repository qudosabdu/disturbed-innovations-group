"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import GradientBackground from "../GradientBackground"
import { ArrowRight } from "lucide-react"

interface FullHouseSectionProps {
  title: React.ReactNode
  paragraphs: string[]
  brands: string[]
  buttonText?: string
  buttonHref?: string
  gapClass?: string
}

export default function FullHouseSection({
  title,
  paragraphs,
  brands,
  buttonText = "Work with us",
  buttonHref = "/contact",
  gapClass = "gap-16",
}: FullHouseSectionProps) {
  return (
    <section className="relative overflow-hidden py-10 md:py-32 px-6 md:px-12 lg:px-32 bg-[#141414]">
      
      {/* Background Glow */}
      <GradientBackground />

      <div
        className="absolute top-0 left-0 w-1/2 h-1/2"
        style={{
          background:
            "radial-gradient(circle at 0% 0%, rgba(110,12,195,0.4) 0%, transparent 100%)",
          filter: "blur(150px)",
          zIndex: 1,
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-1/2 h-1/2"
        style={{
          background:
            "radial-gradient(circle at 100% 100%, rgba(110,12,195,0.4) 0%, transparent 100%)",
          filter: "blur(150px)",
          zIndex: 1,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Top Grid */}
        <motion.div
          className={`grid lg:grid-cols-2 ${gapClass} items-start mb-16`}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl text-white font-light leading-[1.15] tracking-tight mb-8">
              {title}
            </h2>

            <a
              href={buttonHref}
              className="inline-flex items-center gap-2 text-sm md:text-lg text-white hover:opacity-70 transition-opacity px-6 py-3 rounded-full border border-white/20"
            >
              {buttonText}
              <ArrowRight size={14} />
            </a>
          </motion.div>

          {/* Right */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {paragraphs.map((text, i) => (
              <motion.p
                key={i}
                className="text-[#737373] text-base md:text-lg leading-relaxed font-light md:font-normal"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.2 + i * 0.05 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                {text}
              </motion.p>
            ))}
          </motion.div>
        </motion.div>

        {/* Logos */}
        <motion.div
          className="flex items-center justify-center gap-4 md:gap-12 flex-wrap opacity-60"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.6,
                delay: 0.6,
                staggerChildren: 0.05,
              },
            },
          }}
        >
          {brands.map((logo, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1 },
              }}
            >
              <Image
                src={logo}
                alt="Brand logo"
                width={32}
                height={32}
                className="h-6 md:h-8 w-auto object-contain grayscale"
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}