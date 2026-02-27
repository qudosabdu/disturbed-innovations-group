"use client"

import { motion } from "framer-motion"
import GradientBackground from "../GradientBackground"

interface ApplicationsSectionProps {
  label?: string
  title: string
  description: string
  applications: string[]
  imageSrc: string
  imageAlt?: string
  paddingY?: string
  staggerItems?: boolean
}

export default function ApplicationsSection({
  label = "APPLICATIONS",
  title,
  description,
  applications,
  imageSrc,
  imageAlt,
  paddingY = "py-10",
  staggerItems = false,
}: ApplicationsSectionProps) {
  return (
    <section
      className={`relative overflow-hidden ${paddingY} px-6 md:px-12 lg:px-32 bg-[#141414]`}
    >
      {/* Glow Background */}
      <div
        className="absolute top-0 left-0 w-1/2 h-1/2"
        style={{
          background:
            "radial-gradient(circle at 0% 0%, #6E0CC3 0%, #141414 50%)",
          filter: "blur(150px)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-1/2 h-1/2"
        style={{
          background:
            "radial-gradient(circle at 100% 100%, #6E0CC3 0%, #141414 50%)",
          filter: "blur(150px)",
        }}
      />

      <GradientBackground />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span
            className="label-caps text-xs md:text-[13px] font-medium tracking-[0.2em] text-white mb-4 block"
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
          >
            {label}
          </motion.span>

          <motion.h2
            className="text-2xl text-white md:text-5xl font-light leading-[1.15] tracking-tight mb-4"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {title}
          </motion.h2>

          <motion.p
            className="text-white text-sm md:text-[17px] font-normal max-w-lg mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            viewport={{ once: true }}
          >
            {description}
          </motion.p>
        </motion.div>

        {/* Applications + Image */}
        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-start"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Applications List */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
          >
            <span className="label-caps text-[13px] font-medium tracking-[0.2em] text-white mb-5 block">
              ALL APPLICATIONS
            </span>

            <div className="flex flex-col">
              {applications.map((app, i) => (
                <motion.button
                  key={i}
                  className="text-left py-4 md:py-5 border-b border-[#E6E6E6] transition-all duration-300 text-white hover:text-[#737373]"
                  initial={
                    staggerItems
                      ? { opacity: 0, x: -40 }
                      : undefined
                  }
                  whileInView={
                    staggerItems
                      ? { opacity: 1, x: 0 }
                      : undefined
                  }
                  transition={
                    staggerItems
                      ? { duration: 0.45, delay: 0.12 + i * 0.05 }
                      : undefined
                  }
                  viewport={{ once: true }}
                >
                  <span className="text-sm md:text-lg">{app}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            className="rounded-2xl overflow-hidden"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            viewport={{ once: true }}
          >
            <img
              src={imageSrc}
              alt={imageAlt || applications[0]}
              className="w-full aspect-[4/3] object-cover transition-all duration-500"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}