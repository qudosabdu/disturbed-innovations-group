"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Assets from "@/lib/assests";
import LocationActivationsAbout from "@/components/sections/LocationActivationsAbout";
import GradientBackground from "@/components/GradientBackground";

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

type CountUpProps = {
  value: string;
  duration?: number;
  className?: string;
};

function CountUp({ value, duration = 1400, className }: CountUpProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState<string>(String(value));

  useEffect(() => {
    const match = String(value).match(/^(\d+)(\+)?$/);
    if (!match) {
      setDisplay(String(value));
      return;
    }

    const end = parseInt(match[1], 10);
    const suffix = match[2] || "";

    let raf = 0;
    let started = false;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - (startTime || 0);
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * end);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) raf = requestAnimationFrame(step);
      else setDisplay(`${end}${suffix}`);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started) {
          started = true;
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <div ref={ref} className={className}>
      {display}
    </div>
  );
}

  const heroContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const heroItem = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  const statsContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const statsItem = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
  };

  const workContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } },
  };

  const workItem = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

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
      <section className="relative pt-32 pb-20 bg-white text-center px-6 overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-[480px] h-[220px] rounded-2xl blur-xl" style={{ background: "#FECDD399" }}></div>
        <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[360px] h-[160px] rounded-2xl blur-xl" style={{ background: "#FBCFE880" }}></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] h-[150px] rounded-2xl blur-xl" style={{ background: "#FAE8FF66" }}></div>
        <motion.div
          className="max-w-3xl z-999 mx-auto"
          variants={heroContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.span variants={heroItem} className="label-caps text-[13px] font-medium text-[#737373] mb-4 block tracking-[0.1em]">
            OUR STORY
          </motion.span>

          <motion.h1 variants={heroItem} className="text-[#141414] z-50 text-3xl md:text-4xl lg:text-6xl font-light mb-4">
            We help brands <br className="block md:hidden"/>create unforgettable experiences
          </motion.h1>

          <motion.p variants={heroItem} className="text-[#737373] text-sm md:text-[17px] font-normal max-w-md mx-auto leading-relaxed">
            Strategise. Design. Execute.
          </motion.p>
        </motion.div>
      </section>

      {/* Our Story + Stats */}
      <section className="relative py-10 md:py-24 px-6 md:px-12 lg:px-32 bg-[#0F0F0F] text-white overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-1/3 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 rounded-tl-full animate-blob" style={{ animationDelay: '1.5s' }}></div>
        <GradientBackground />
        <motion.div
          className="max-w-7xl mx-auto relative z-10"
          variants={statsContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="grid md:grid-cols-2 gap-16 items-start">
            
            <motion.div variants={statsItem}>
              <h2 className="text-white font-light text-2xl md:text-4xl lg:text-6xl mb-6">Our Story</h2>
              <div className="space-y-5 text-white font-light lg:font-normal text-xs md:text-base leading-relaxed">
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
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 md:mt-28">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={statsItem}
                  className="bg-[#F5F5F5] border border-[#E6E6E6] rounded-2xl  p-4 md:p-6 text-center"
                >
                      <CountUp
                        value={stat.value}
                        className="text-2xl md:text-4xl font-light text-[#141414] mb-2 tracking-tight"
                      />
                  <div className="text-[#141414] text-xs md:text-sm font-normal">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* How We Work */}
      <section className="py-10 md:py-24 px-6 md:px-12 lg:px-32" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>
        <motion.div
          className="max-w-7xl mx-auto"
          variants={workContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={workItem} className="text-center mb-16">
            <span className="label-caps text-[#737373] font-medium text-xs md:text-[13px] mb-4 block tracking-[0.1em]">OUR APPROACH</span>
            <h2 className="text-[#141414] font-light text-2xl md:text-4xl lg:text-5xl">How We Work</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-16 items-start">
            {/* Steps */}
            <div className="flex flex-col relative">
              {approachSteps.map((step) => (
                <motion.div
                  key={step.title}
                  variants={workItem}
                  onMouseEnter={() => setHoveredStep(step.title)}
                  onMouseLeave={() => setHoveredStep(null)}
                  onFocus={() => setHoveredStep(step.title)}
                  onBlur={() => setHoveredStep(null)}
                  tabIndex={0}
                  className="pb-2 pt-4 md:pt-6 border-b border-[#141414]/10 text-lg md:text-3xl text-[#141414] relative"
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
                </motion.div>
              ))}
            </div>

            {/* Right side content */}
            <div className="grid gap-4 md:gap-6">
              <motion.div variants={workItem} className="bg-[#ffffff]/50 border border-white/20 rounded-xl p-8">
                <p className="text-[#141414] text-sm md:text-[15px] leading-relaxed font-light mb-6">
                  If the ideal creative team for building your brand does not work at Disturbed, they likely work with Disturbed. Our extended, full-house team includes 10,000+ curated creative freelancers from 100+ countries.
                </p>
                <a
                  href="/contact"
                  className="inline-flex border border-[#141414]/10 rounded-full px-4 py-2 items-center gap-2 text-[#141414] text-[15px] font-normal hover:opacity-70 transition-opacity"
                >
                  Work with us <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>

              <motion.div variants={workItem} className="rounded-2xl overflow-hidden">
                <img
                  src={Assets.OurApproach.src}
                  alt="Team collaboration"
                  className="w-full h-[240px] object-cover"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>
      
      {/* Where We Activate */}
    <LocationActivationsAbout />
      <Footer />
    </main>
  );
}
