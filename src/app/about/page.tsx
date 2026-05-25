"use client";

import React, { useState, useRef, useEffect } from "react";
import { loadGSAP, prefersReducedMotion } from "@/lib/animation";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Assets from "@/lib/assests";
import LocationActivationsAbout from "@/components/sections/LocationActivationsAbout";
import GradientBackground from "@/components/GradientBackground";

const stats = [
  { value: "700+", label: "Global clients" },
  { value: "1000+", label: "Global campaigns" },
  { value: "100+", label: "Countries" },
  { value: "45", label: "Years of expeirence" },
];

const approachSteps = [
  {
    title: "Concept",
    description:
      "We develop comprehensive strategies that align with your brand goals and market position.",
  },
  {
    title: "Engineer",
    description:
      "Our creative team designs innovative experiences that captivate and engage your audience.",
  },
  {
    title: "Execute",
    description:
      "From concept to completion, we deliver flawless execution of every campaign.",
  },
  {
    title: "Amplify",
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



export default function AboutPage() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLElement>(null);
  const workRef = useRef<HTMLElement>(null);
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: { revert: () => void } | undefined;
    loadGSAP().then((gsap) => {
      const g = gsap as any;
      // ── Hero (immediate, above fold) ──
      if (heroRef.current) {
        const items = heroRef.current.querySelectorAll('[data-hero-item]');
        g.set(items, { autoAlpha: 0, y: 24 });
        g.to(items, { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power3.out', stagger: 0.12, delay: 0.1 });
      }
      ctx = g.context(() => {
        // ── Stats ──
        if (statsRef.current) {
          const storyLabel = statsRef.current.querySelector('[data-stats-label]');
          const storyHeading = statsRef.current.querySelector('[data-stats-heading]');
          const storyParas = statsRef.current.querySelectorAll('[data-stats-para]');
          const statCards = statsRef.current.querySelectorAll('[data-stats-card]');

          g.set(storyLabel, { y: 35, autoAlpha: 0 });
          g.set(storyHeading, { y: 60, autoAlpha: 0, filter: 'blur(12px)' });
          g.set(storyParas, { x: -55, autoAlpha: 0 });
          g.set(statCards, {
            rotateY: 90,
            autoAlpha: 0,
            scale: 0.8,
            transformPerspective: 800,
            transformOrigin: 'center center',
          });

          // Left col: heading scrub
          const leftTl = g.timeline({
            scrollTrigger: { trigger: statsRef.current, start: 'top 88%', end: 'top 35%', scrub: 1.8 },
          });
          leftTl.to(storyLabel, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
          leftTl.to(storyHeading, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }, 0.3);

          // Paragraphs: scrub slide-in from left, one by one
          const paraTl = g.timeline({
            scrollTrigger: { trigger: '[data-stats-left]', start: 'top 85%', end: 'bottom 55%', scrub: 1.8 },
          });
          storyParas.forEach((el: Element, i: number) => {
            paraTl.to(el, { x: 0, autoAlpha: 1, duration: 1.0, ease: 'power3.out' }, i * 0.5);
          });

          // Stat cards: 3D Y-axis flip pop, staggered from center, one-shot
          g.to(statCards, {
            rotateY: 0,
            autoAlpha: 1,
            scale: 1,
            duration: 0.85,
            ease: 'back.out(1.6)',
            stagger: {
              each: 0.15,
              from: 'center',
              grid: [2, 2],
            },
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          });
        }
        // ── How We Work ──
        if (workRef.current) {
          const workLabel = workRef.current.querySelector('[data-work-label]');
          const workHeading = workRef.current.querySelector('[data-work-heading]');
          const steps = workRef.current.querySelectorAll('[data-work-step]');
          const workText = workRef.current.querySelector('[data-work-text]');
          const workImgWrap = workRef.current.querySelector('[data-work-imgwrap]');
          const workImg = workRef.current.querySelector('[data-work-img]');

          g.set(workLabel, { y: 35, autoAlpha: 0 });
          g.set(workHeading, { y: 60, autoAlpha: 0, filter: 'blur(12px)' });
          g.set(steps, { x: -65, autoAlpha: 0 });
          g.set(workText, { x: 65, autoAlpha: 0 });
          g.set(workImgWrap, { clipPath: 'inset(0 0 100% 0)', scale: 0.92, transformOrigin: 'center bottom' });
          if (workImg) g.set(workImg, { scale: 1.18, transformOrigin: 'center center' });

          // Header: label + heading blur-rise scrub
          const workHdrTl = g.timeline({
            scrollTrigger: { trigger: workRef.current, start: 'top 88%', end: 'top 42%', scrub: 1.8 },
          });
          workHdrTl.to(workLabel, { y: 0, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, 0);
          workHdrTl.to(workHeading, { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 1.4, ease: 'power3.out' }, 0.3);

          // Steps: slide from left scrub, one by one
          const stepsTl = g.timeline({
            scrollTrigger: { trigger: '[data-work-steps]', start: 'top 82%', end: 'bottom 48%', scrub: 1.8 },
          });
          steps.forEach((el: Element, i: number) => {
            stepsTl.to(el, { x: 0, autoAlpha: 1, duration: 1.0, ease: 'power3.out' }, i * 0.45);
          });

          // Right text card: slide from right scrub
          const rightTl = g.timeline({
            scrollTrigger: { trigger: '[data-work-rightcol]', start: 'top 82%', end: 'center 55%', scrub: 1.8 },
          });
          rightTl.to(workText, { x: 0, autoAlpha: 1, duration: 1.0, ease: 'power3.out' }, 0);

          // Image: clip-path curtain wipe + zoom-out scrub
          const imgTl = g.timeline({
            scrollTrigger: { trigger: '[data-work-imgwrap]', start: 'top 85%', end: 'bottom 55%', scrub: 2 },
          });
          imgTl.to(workImgWrap, { clipPath: 'inset(0 0 0% 0)', scale: 1, duration: 1.0, ease: 'power2.out' }, 0);
          if (workImg) imgTl.to(workImg, { scale: 1, duration: 1.0, ease: 'power2.out' }, 0);
        }
      });
    });
    return () => ctx?.revert();
  }, []);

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
    <main className="min-h-screen bg-white w-full overflow-x-hidden">
      <Header forceWhiteBg={true} />

      {/* Hero */}
      <section className="relative pt-32 pb-36 bg-white text-center px-6 w-full overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 md:w-120 md:h-55 w-80 h-40 rounded-2xl blur-xl" style={{ background: "#FECDD399" }}></div>
        <div className="absolute top-1/2 -translate-y-1/2 right-0 md:w-90 md:h-50 w-60 h-40 rounded-2xl blur-xl" style={{ background: "#FBCFE880" }}></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-2/5 md:w-90 md:h-37.5 w-60 h-32 rounded-2xl blur-xl" style={{ background: "#FAE8FF66" }}></div>
        <div ref={heroRef} className="max-w-3xl z-999 mx-auto">
          <span data-hero-item className="label-caps text-[13px] font-medium text-[#737373] mb-4 block tracking-[0.1em]">
            OUR STORY
          </span>

          <h1 data-hero-item className="text-[#141414] z-50 text-3xl md:text-4xl lg:text-6xl font-light mb-4">
            We help brands <br className="block md:hidden" />create unforgettable experiences
          </h1>

          <p data-hero-item className="text-[#737373] text-sm md:text-lg font-normal max-w-md mx-auto leading-relaxed">
            Strategise. Design. Execute.
          </p>
        </div>
      </section>

      {/* Our Story + Stats */}
      <section ref={statsRef} className="relative py-10 md:py-24 px-6 md:px-12 lg:px-32 bg-[#0F0F0F] text-white w-full overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute top-0 left-0 w-1/3 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 rounded-tl-full animate-blob" style={{ animationDelay: '1.5s' }}></div>
        <GradientBackground />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-start">

            <div data-stats-left className="text-center md:text-left">
              {/* <span data-stats-label className="label-caps text-white/50 font-medium text-xs md:text-[13px] mb-4 block tracking-[0.2em]">OUR STORY</span> */}
              <h2 data-stats-heading className="text-white font-light text-2xl md:text-4xl lg:text-5xl mb-6">Our Story</h2>
              <div className="space-y-5 text-white font-light lg:font-normal text-xs md:text-lg leading-relaxed">
                <p data-stats-para>
                  What began as Disturbed Media Group (DMG) has evolved into Disturbed Innovations Group (DIG), marking the next chapter in our special journey.
                </p>
                <p data-stats-para>
                  Built on a foundation of disruptive real-world experiences, DIG was created to reflect who we are today — an experiential innovation company focused on creating bold, technology driven moments that capture attention and leave lasting impact.
                </p>
                <p data-stats-para>
                  As brands continue to seek more immersive, engaging, and unforgettable ways to connect with audiences, our business has evolved far beyond traditional activations.
                </p>
                <p data-stats-para>
                  Today, DIG combines in house creative, technical, production, and operational expertise with a trusted global network of specialist studios and innovation partners, including teams behind some of the world’s most recognised visual and experiential work.
                </p>
                <p data-stats-para>
                  From immersive technology activations and bespoke event builds to sampling campaigns, public installations, music experiences, and large scale experiential moments, we design and deliver experiences built to be seen, felt, filmed, and remembered.
                </p>
                <p data-stats-para>
                  Disturbed Media Group was our foundation. Disturbed Innovations Group is our evolution.
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 md:mt-28">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  data-stats-card
                  className="bg-[#F5F5F5] border border-[#E6E6E6] rounded-2xl  p-4 md:p-6 text-center"
                >
                  <CountUp
                    value={stat.value}
                    className="text-2xl md:text-4xl font-light text-[#141414] mb-2 tracking-tight"
                  />
                  <div className="text-[#141414] text-xs md:text-sm font-normal">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section ref={workRef} className="py-10 md:py-24 px-6 md:px-12 lg:px-32 w-full overflow-hidden" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span data-work-label className="label-caps text-[#737373] font-medium text-xs md:text-[13px] mb-4 block tracking-[0.1em]">OUR APPROACH</span>
            <h2 data-work-heading className="text-[#141414] font-light text-2xl md:text-4xl lg:text-5xl">How We Work</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4 md:gap-16 items-start">
            {/* Steps */}
            <div data-work-steps className="flex flex-col relative">
              {approachSteps.map((step) => (
                <div
                  key={step.title}
                  data-work-step
                  onMouseEnter={() => setHoveredStep(step.title)}
                  onMouseLeave={() => setHoveredStep(null)}
                  onFocus={() => setHoveredStep(step.title)}
                  onBlur={() => setHoveredStep(null)}
                  tabIndex={0}
                  className="pb-2 pt-4 md:pt-6 border-b border-[#141414]/10 text-lg md:text-3xl text-[#141414] relative"
                >
                  {step.title}

                  <div
                    className={`mt-4 text-[#141414] text-sm font-light overflow-hidden transition-all duration-300 ease-out ${hoveredStep === step.title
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
            <div data-work-rightcol className="grid gap-4 md:gap-6">
              <div data-work-text className="bg-[#ffffff]/50 border border-white/20 rounded-xl p-8">
                {/* <h2 data-work-heading className="text-[#141414] font-light text-sm md:text-base lg:text-xl mb-4">From ambitious ideas to flawless execution, we manage the entire journey.</h2> */}

                <p className="text-[#141414] text-sm md:text-[15px] leading-relaxed font-light mb-6">
                  From ambitious ideas to flawless execution, we manage the entire journey.
                  Every project starts with understanding the objective, audience, and environment before our creative and technical teams begin shaping the experience.
                  Whether built entirely in house or alongside our specialist innovation partners, we develop the right concept, technology, and execution plan to bring bold ideas to life.
                  From creative development and fabrication to logistics, installation, staffing, live operations, content capture, and social amplification, DIG delivers every detail from start to finish.
                </p>
                <a
                  href="/contact"
                  className="inline-flex border border-[#141414]/10 rounded-full px-4 py-2 items-center gap-2 text-[#141414] text-[15px] font-normal hover:opacity-70 transition-opacity"
                >
                  Work with us <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div data-work-imgwrap className="rounded-2xl overflow-hidden">
                <img
                  data-work-img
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
