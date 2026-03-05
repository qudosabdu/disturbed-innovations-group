"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { loadGSAP, prefersReducedMotion } from "@/lib/animation";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import Assets from "@/lib/assests";
import GradientBackground from "@/components/GradientBackground";

const projectsData: Record<string, {
  title: string;
  category: string;
  tagline: string;
  client: string;
  year: string;
  location: string;
  heroImage: string;
  videoThumbnail: string;
  stats: { value: string; label: string }[];
  overview: string;
  challenge: string;
  solution: string;
  keyResults: string[];
  technologies: string[];
  gallery: string[];
  prevProject: { slug: string; title: string };
  nextProject: { slug: string; title: string };
}> = {
  "wwe-money-in-the-bank": {
    title: "WWE Money In The Bank",
    category: "HYPERGRAM",
    tagline: "Transforming fan experiences with holographic championship displays",
    client: "WWE",
    year: "2024",
    location: "O2 Arena, London",
    heroImage: Assets.WWE2.src,
    videoThumbnail: "/assets/videos/www_mitb_london.mp4",
    stats: [
      { value: "50K+", label: "Fan Interactions" },
      { value: "5M+", label: "Social Reach" },
      { value: "3 Days", label: "Event Duration" },
    ],
    overview: "Disturbed Media Group transformed the WWE Money In The Bank event at the O2 Arena with a dynamic and immersive fanzone. Leveraging our extensive marketing expertise, we facilitated an engaging fan experience, transitioning from traditional spectating to active participation.",
    challenge: "WWE needed to create an unforgettable fan experience that would set their Money In The Bank event apart from traditional sports entertainment events.",
    solution: "We deployed our flagship HyperGram technology to create life-sized holographic displays of championship belts and WWE superstars, allowing fans to interact with floating 3D holograms in real-time.",
    keyResults: [
      "Over 50,000 fan interactions",
      "300% increase in social media engagement",
      "Featured in 15+ major publications",
      "Set new standard for sports entertainment activations",
    ],
    technologies: ["HyperGram AR", "Real-time Rendering", "Interactive Sensors"],
    gallery: [
      Assets.WWE1.src,
      Assets.WWE2.src,
      Assets.WWE3.src,
      Assets.WWEHypergram.src,
    ],
    prevProject: { slug: "uefa-womens-euros", title: "UEFA Women's Euros" },
    nextProject: { slug: "bahamas-tourism-board", title: "Bahamas Tourism Board" },
  },
  "uefa-womens-euros": {
    title: "UEFA Women's Euros",
    category: "CAMPAIGNS",
    tagline: "Delivering immersive brand activations across 10+ stadiums",
    client: "UEFA",
    year: "2023",
    location: "Multiple Stadiums, UK",
    heroImage: Assets.UefaHypergram.src,
    videoThumbnail: "/assets/videos/Uefa.mp4",
    stats: [
      { value: "500K+", label: "Attendees Reached" },
      { value: "20M+", label: "Media Impressions" },
      { value: "10+", label: "Stadium Activations" },
    ],
    overview: "We partnered with UEFA to create immersive fan experiences across 10+ stadiums during the Women's Euros, reaching over 500,000 attendees with cutting-edge technology.",
    challenge: "UEFA needed to create engaging fan zones that would elevate the Women's Euros experience and drive equal excitement compared to the men's tournament.",
    solution: "We deployed a fleet of HyperGram units and interactive installations across all tournament venues, creating consistent yet unique fan experiences at each stadium.",
    keyResults: [
      "500,000+ attendees engaged across all venues",
      "Record-breaking social media engagement for the tournament",
      "20M+ earned media impressions",
      "Template established for future UEFA tournaments",
    ],
    technologies: ["HyperGram AR", "Interactive Fan Zones", "Multi-venue Systems"],
    gallery: [
      Assets.Uefa1.src,
      Assets.Uefa2.src,
      Assets.Uefa3.src,
      Assets.Uefa4.src,
    ],
    prevProject: { slug: "wwe-money-in-the-bank", title: "WWE Money In The Bank" },
    nextProject: { slug: "bahamas-tourism-board", title: "Bahamas Tourism Board" },
  },
  "bahamas-tourism-board": {
    title: "Bahamas Tourism Board",
    category: "HYPERGRAM",
    tagline: "Transforming fan experiences with holographic championship displays",
    client: "Bahamas Tourism",
    year: "2024",
    location: "O2 Arena, London",
    heroImage: Assets.BahamasHypergram.src,
    videoThumbnail: "/assets/videos/Visit_Bahamas.mp4",
    stats: [
      { value: "200K+", label: "Event Attendees" },
      { value: "12M+", label: "Media Impressions" },
      { value: "10+", label: "Stadium Events" },
    ],
    overview: "Heineken partnered with us to deliver cutting-edge experiential activations across major European stadiums, bringing their brand to life for sports fans.",
    challenge: "Heineken wanted to create consistent yet locally relevant brand experiences across multiple stadium venues in different European cities.",
    solution: "We developed a modular activation system using HyperGram and interactive touch technology that could be adapted for each venue while maintaining brand consistency.",
    keyResults: [
      "200,000+ attendee interactions across all events",
      "Consistent 95%+ positive sentiment scores",
      "12M+ earned media impressions",
      "Partnership extended for next season",
    ],
    technologies: ["HyperGram AR", "HyperTouch", "Modular Display Systems"],
    gallery: [
      Assets.BahamasHypergram.src,
      Assets.Bahamas1.src,
      Assets.Bahamas2.src,
      Assets.Bahamas3.src,
      Assets.Bahamas4.src,
      Assets.Bahamas5.src,
    ],
    prevProject: { slug: "wwe-money-in-the-bank", title: "WWE Money In The Bank" },
    nextProject: { slug: "uefa-womens-euros", title: "UEFA Women's Euros" },
  },
  // "sixt-hypergram-experience": {
  //   title: "SIXT HyperGram Experience",
  //   category: "HYPERGRAM",
  //   tagline: "Bringing premium car rental to life with immersive holographic displays",
  //   client: "SIXT",
  //   year: "2024",
  //   location: "Munich, Germany",
  //   heroImage: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&h=500&fit=crop",
  //   videoThumbnail: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&h=600&fit=crop",
  //   stats: [
  //     { value: "30K+", label: "Visitor Interactions" },
  //     { value: "2M+", label: "Social Impressions" },
  //     { value: "5 Days", label: "Activation Duration" },
  //   ],
  //   overview: "We partnered with SIXT to create a groundbreaking holographic experience showcasing their premium vehicle fleet using our proprietary HyperGram technology.",
  //   challenge: "SIXT wanted to differentiate their brand presence at a major automotive expo and create a memorable experience that would drive social media engagement.",
  //   solution: "Our team deployed large-scale HyperGram units to project life-sized holographic vehicles that visitors could walk around and interact with in real-time.",
  //   keyResults: [
  //     "Over 30,000 visitor interactions across the event",
  //     "200% increase in booth dwell time",
  //     "Featured in 10+ automotive publications",
  //     "Highest engagement booth at the expo",
  //   ],
  //   technologies: ["HyperGram AR", "Motion Tracking", "3D Projection"],
  //   gallery: [
  //     "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop",
  //   ],
  //   prevProject: { slug: "pepsi-live-experience", title: "Pepsi Live Experience" },
  //   nextProject: { slug: "wwe-money-in-the-bank", title: "WWE Money In The Bank" },
  // },
  // "squishmallows-3d-hologram": {
  //   title: "Squishmallows 3D Hologram",
  //   category: "HYPERGRAM",
  //   tagline: "Creating wow factor with lovable plush characters in 3D",
  //   client: "Squishmallows",
  //   year: "2024",
  //   location: "UK Retail Locations",
  //   heroImage: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=900&h=500&fit=crop",
  //   videoThumbnail: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&h=600&fit=crop",
  //   stats: [
  //     { value: "100K+", label: "Store Visitors" },
  //     { value: "8M+", label: "Social Reach" },
  //     { value: "2 Weeks", label: "Campaign Duration" },
  //   ],
  //   overview: "We brought the beloved Squishmallows characters to life through stunning 3D holographic displays placed in major UK retail locations.",
  //   challenge: "Squishmallows needed to create standout in-store displays that would captivate their young audience and drive foot traffic to retail partners.",
  //   solution: "We created custom HyperGram displays featuring animated 3D Squishmallows characters that appeared to float and dance, drawing crowds of excited fans.",
  //   keyResults: [
  //     "100,000+ in-store visitor interactions",
  //     "45% increase in product sales at display locations",
  //     "Viral social media content with 8M+ reach",
  //     "Expanded to 50+ retail locations",
  //   ],
  //   technologies: ["HyperGram AR", "3D Animation", "Retail Display Tech"],
  //   gallery: [
  //     "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop",
  //   ],
  //   prevProject: { slug: "wwe-money-in-the-bank", title: "WWE Money In The Bank" },
  //   nextProject: { slug: "heineken-stadium-experience", title: "Heineken Stadium Experience" },
  // },
  
  // "mastercard-priceless": {
  //   title: "Mastercard Priceless",
  //   category: "HYPERGRAM",
  //   tagline: "Industry-first HyperGram experience in London",
  //   client: "Mastercard",
  //   year: "2023",
  //   location: "London, UK",
  //   heroImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&h=500&fit=crop",
  //   videoThumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=600&fit=crop",
  //   stats: [
  //     { value: "75K+", label: "Participants" },
  //     { value: "10M+", label: "Digital Reach" },
  //     { value: "7 Days", label: "Pop-up Duration" },
  //   ],
  //   overview: "We created an industry-first holographic pop-up experience for Mastercard in central London, blending payment technology with immersive entertainment.",
  //   challenge: "Mastercard wanted to create a Priceless experience that would showcase the future of payment technology in an engaging, consumer-friendly way.",
  //   solution: "We built an immersive pop-up featuring HyperGram holographic displays that allowed visitors to interact with virtual products and experience contactless payment in a futuristic setting.",
  //   keyResults: [
  //     "75,000+ participants over the pop-up duration",
  //     "Highest-rated Priceless experience in the UK",
  //     "10M+ digital impressions across channels",
  //     "Won Campaign of the Year at industry awards",
  //   ],
  //   technologies: ["HyperGram AR", "NFC Integration", "Interactive Displays"],
  //   gallery: [
  //     "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
  //   ],
  //   prevProject: { slug: "heineken-stadium-experience", title: "Heineken Stadium Experience" },
  //   nextProject: { slug: "uefa-womens-euros", title: "UEFA Women's Euros" },
  // },
  
  // "pepsi-live-experience": {
  //   title: "Pepsi Live Experience",
  //   category: "CAMPAIGNS",
  //   tagline: "Bringing refreshment to life with 8K holographic displays",
  //   client: "Pepsi",
  //   year: "2023",
  //   location: "Multiple Global Locations",
  //   heroImage: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=900&h=500&fit=crop",
  //   videoThumbnail: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=1200&h=600&fit=crop",
  //   stats: [
  //     { value: "1M+", label: "Consumer Interactions" },
  //     { value: "25M+", label: "Social Impressions" },
  //     { value: "15+", label: "Global Locations" },
  //   ],
  //   overview: "Pepsi partnered with us to create a global experiential campaign bringing their brand to life through stunning 8K holographic displays in 15+ locations worldwide.",
  //   challenge: "Pepsi needed a global activation that could scale across different markets while delivering a consistent, premium brand experience.",
  //   solution: "We developed a turnkey holographic experience using our latest 8K HyperGram technology, creating a modular system that could be deployed rapidly across global locations.",
  //   keyResults: [
  //     "1M+ consumer interactions globally",
  //     "25M+ social media impressions",
  //     "Deployed across 15+ countries",
  //     "Highest-performing experiential campaign for Pepsi that year",
  //   ],
  //   technologies: ["8K HyperGram", "Global Deployment Systems", "Real-time Analytics"],
  //   gallery: [
  //     "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
  //     "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop",
  //   ],
  //   prevProject: { slug: "uefa-womens-euros", title: "UEFA Women's Euros" },
  //   nextProject: { slug: "sixt-hypergram-experience", title: "SIXT HyperGram Experience" },
  // },
};

export default function ProjectDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const galleryRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoSectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const overviewRef = useRef<HTMLDivElement>(null);
  const galleryHeadRef = useRef<HTMLHeadingElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const project = projectsData[slug];

  useEffect(() => {
    if (isVideoPlaying && videoRef.current) {
      videoRef.current.play();
    }
  }, [isVideoPlaying]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then(gsap => {
      const g = gsap as any;
      ctx = g.context(() => {

        // ── HERO (above-fold, immediate) — fromTo so elements are NEVER pre-hidden ──
        const section   = heroRef.current?.closest('section');
        const heroBack  = section?.querySelector('[data-hero-back]')          as Element | null;
        const heroBadge = heroRef.current?.querySelector('[data-hero-badge]') as Element | null;
        const heroTitle = heroRef.current?.querySelector('[data-hero-title]') as Element | null;
        const heroTag   = heroRef.current?.querySelector('[data-hero-tagline]') as Element | null;
        const heroMetas = Array.from(heroRef.current?.querySelectorAll('[data-hero-meta]') ?? []);
        const heroRight = heroRef.current?.querySelector('[data-hero-right]') as Element | null;

        const heroTl = g.timeline({ delay: 0.05 });
        if (heroBack)         heroTl.fromTo(heroBack,  { x: -32, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.7,  ease: 'power3.out' }, 0.1);
        if (heroBadge)        heroTl.fromTo(heroBadge, { scale: 0.7, y: 18, autoAlpha: 0 }, { scale: 1, y: 0, autoAlpha: 1, duration: 0.65, ease: 'back.out(1.8)' }, 0.22);
        if (heroTitle)        heroTl.fromTo(heroTitle, { y: 65, filter: 'blur(12px)', autoAlpha: 0 }, { y: 0, filter: 'blur(0px)', autoAlpha: 1, duration: 1.05, ease: 'power3.out' }, 0.35);
        if (heroTag)          heroTl.fromTo(heroTag,   { x: -40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.75, ease: 'power3.out' }, 0.52);
        if (heroMetas.length) heroTl.fromTo(heroMetas, { y: 22, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power3.out', stagger: 0.1 }, 0.66);
        if (heroRight)        heroTl.fromTo(heroRight, { rotateY: 18, x: 60, scale: 0.88, autoAlpha: 0, transformPerspective: 900, transformOrigin: 'left center' }, { rotateY: 0, x: 0, scale: 1, autoAlpha: 1, duration: 1.1, ease: 'back.out(1.3)' }, 0.28);

        // ── VIDEO SECTION ────────────────────────────────────────────────
        if (videoSectionRef.current) {
          const vidTl = g.timeline({
            scrollTrigger: { trigger: videoSectionRef.current, start: 'top 88%', end: 'top 48%', scrub: 1.8 },
          });
          vidTl
            .from('[data-video-label]',   { y: 30, autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, 0)
            .from('[data-video-heading]', { y: 65, filter: 'blur(12px)', autoAlpha: 0, duration: 1.0, ease: 'power3.out' }, 0.2)
            .from('[data-video-para]',    { y: 28, autoAlpha: 0, duration: 0.7, ease: 'power3.out' }, 0.45);

          g.from('[data-video-player]', {
            rotateX: 14, y: 75, scale: 0.9, filter: 'blur(6px)', autoAlpha: 0,
            transformPerspective: 900, transformOrigin: 'center top',
            duration: 1.1, ease: 'back.out(1.4)',
            scrollTrigger: { trigger: '[data-video-player]', start: 'top 88%', toggleActions: 'play none none none' },
            delay: 0.15,
          });
        }

        // ── STATS (scrub blur-rise per value) ────────────────────────────────
        if (statsRef.current) {
          const statTl = g.timeline({
            scrollTrigger: { trigger: statsRef.current, start: 'top 88%', end: 'top 50%', scrub: 1.8 },
          });
          const statVals   = statsRef.current.querySelectorAll('[data-stat-value]');
          const statLabels = statsRef.current.querySelectorAll('[data-stat-label]');
          statVals.forEach((v: Element, i: number) => {
            statTl.from(v, { y: 55, filter: 'blur(8px)', autoAlpha: 0, duration: 0.9, ease: 'power3.out' }, i * 0.28);
          });
          statLabels.forEach((l: Element, i: number) => {
            statTl.from(l, { y: 20, autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, i * 0.28 + 0.15);
          });
        }

        // ── OVERVIEW LEFT (per heading + para + results) ─────────────────────
        if (overviewRef.current) {
          overviewRef.current.querySelectorAll('[data-ov-heading]').forEach((h: Element) => {
            g.from(h, {
              y: 36, filter: 'blur(8px)', autoAlpha: 0, duration: 0.85, ease: 'power3.out',
              scrollTrigger: { trigger: h, start: 'top 89%', toggleActions: 'play none none none' },
            });
          });
          overviewRef.current.querySelectorAll('[data-ov-para]').forEach((p: Element) => {
            g.from(p, {
              x: -36, autoAlpha: 0, duration: 0.75, ease: 'power3.out',
              scrollTrigger: { trigger: p, start: 'top 90%', toggleActions: 'play none none none' },
              delay: 0.12,
            });
          });
          const results = overviewRef.current.querySelectorAll('[data-result-item]');
          if (results.length) {
            g.from(results, {
              x: -24, y: 10, autoAlpha: 0, duration: 0.5, ease: 'power3.out', stagger: 0.09,
              scrollTrigger: { trigger: results[0], start: 'top 90%', toggleActions: 'play none none none' },
            });
          }
        }

        // ── SIDEBAR (3-D tilt + tech tags burst) ────────────────────────────
        const sidebarCard = document.querySelector('[data-sidebar-card]');
        const techTags    = document.querySelectorAll('[data-tech-tag]');
        const sidebarBtn  = document.querySelector('[data-sidebar-btn]');
        if (sidebarCard) {
          g.from(sidebarCard, {
            rotateY: 14, x: 48, y: 42, scale: 0.9, autoAlpha: 0,
            transformPerspective: 900, transformOrigin: 'left center',
            duration: 1.0, ease: 'back.out(1.35)',
            scrollTrigger: { trigger: sidebarCard, start: 'top 86%', toggleActions: 'play none none none' },
          });
        }
        if (techTags.length) {
          g.from(techTags, {
            scale: 0.5, y: 12, autoAlpha: 0, duration: 0.45, ease: 'back.out(1.9)', stagger: 0.07,
            scrollTrigger: { trigger: sidebarCard ?? techTags[0], start: 'top 82%', toggleActions: 'play none none none' },
            delay: 0.22,
          });
        }
        if (sidebarBtn) {
          g.from(sidebarBtn, {
            scale: 0.75, y: 16, autoAlpha: 0, duration: 0.55, ease: 'back.out(1.7)',
            scrollTrigger: { trigger: sidebarBtn, start: 'top 90%', toggleActions: 'play none none none' },
            delay: 0.35,
          });
        }

        // ── GALLERY ─────────────────────────────────────────────────────────
        if (galleryHeadRef.current) {
          g.from(galleryHeadRef.current, {
            y: 36, filter: 'blur(8px)', autoAlpha: 0, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: galleryHeadRef.current, start: 'top 88%', toggleActions: 'play none none none' },
          });
        }
        if (galleryRef.current) {
          galleryRef.current.querySelectorAll('[data-gallery-card]').forEach((card: Element, i: number) => {
            g.from(card, {
              rotateX: 14, rotation: i % 2 === 0 ? -3 : 3, y: 55, scale: 0.88,
              filter: 'blur(5px)', autoAlpha: 0,
              transformPerspective: 900, transformOrigin: 'center bottom',
              duration: 0.85, ease: 'back.out(1.35)',
              scrollTrigger: { trigger: card, start: 'top 92%', toggleActions: 'play none none none' },
              delay: i * 0.1,
            });
          });
        }

        // ── PREV / NEXT NAV ───────────────────────────────────────────────
        if (navRef.current) {
          const prevLink = navRef.current.querySelector('[data-nav-prev]');
          const nextLink = navRef.current.querySelector('[data-nav-next]');
          if (prevLink) g.from(prevLink, { x: -52, autoAlpha: 0, duration: 0.75, ease: 'power3.out', scrollTrigger: { trigger: navRef.current, start: 'top 90%', toggleActions: 'play none none none' } });
          if (nextLink) g.from(nextLink, { x: 52, autoAlpha: 0, duration: 0.75, ease: 'power3.out', delay: 0.1, scrollTrigger: { trigger: navRef.current, start: 'top 90%', toggleActions: 'play none none none' } });
        }

        // ── CTA SECTION ──────────────────────────────────────────────────
        if (ctaRef.current) {
          const ctaHeading = ctaRef.current.querySelector('[data-cta-heading]');
          const ctaPara    = ctaRef.current.querySelector('[data-cta-para]');
          const ctaBtns    = ctaRef.current.querySelectorAll('[data-cta-btn]');
          if (ctaHeading || ctaPara) {
            const ctaTl = g.timeline({ scrollTrigger: { trigger: ctaRef.current, start: 'top 88%', end: 'top 52%', scrub: 1.8 } });
            if (ctaHeading) ctaTl.from(ctaHeading, { y: 52, filter: 'blur(12px)', autoAlpha: 0, duration: 1.0, ease: 'power3.out' }, 0);
            if (ctaPara)    ctaTl.from(ctaPara,    { y: 30, autoAlpha: 0, duration: 0.7, ease: 'power3.out' }, 0.35);
          }
          if (ctaBtns.length) {
            // Use fromTo with immediateRender:false so buttons are not force-hidden before ScrollTrigger fires
            g.fromTo(ctaBtns,
              { scale: 0.75, y: 22, autoAlpha: 0, immediateRender: false },
              { scale: 1, y: 0, autoAlpha: 1, duration: 0.55, ease: 'back.out(1.7)', stagger: 0.1,
                scrollTrigger: { trigger: ctaRef.current, start: 'top 82%', toggleActions: 'play none none none' },
                delay: 0.3,
              }
            );
          }
        }
      });
    });
    return () => ctx?.revert();
  }, [slug]);

  if (!project) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="pt-40 pb-20 text-center">
          <h1 className="text-3xl font-normal text-[#0A0A0A]">Project not found</h1>
          <Link href="/projects" className="mt-6 inline-block text-sm text-[#A78BFA] hover:underline">
            &larr; Back to Projects
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const scrollGallery = (direction: "left" | "right") => {
    if (galleryRef.current) {
      const scrollAmount = 320;
      galleryRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const playVideo = () => {
    setIsVideoPlaying(true);
  };

  return (
    <main className="min-h-screen bg-background ">
      <Header forceWhiteBg={true} />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6 md:px-12 lg:px-32 relative">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at top left, rgba(233,213,255,0.8) 0%, transparent 50%), radial-gradient(circle at top center, rgba(221,214,254,0.7) 0%, transparent 50%), radial-gradient(circle at top right, rgba(252,231,243,0.6) 0%, transparent 50%), radial-gradient(circle at bottom right, rgba(252,231,243,0.5) 0%, transparent 50%), radial-gradient(circle at bottom center, rgba(221,214,254,0.6) 0%, transparent 50%)"
          }}
        ></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <Link
            data-hero-back
            href="/projects"
            className="inline-flex items-center gap-2 text-base font-normal text-[#737373] hover:text-[#141414]/70 transition-colors mb-6 md:mb-0 will-change-transform opacity-0"
          >
            <span>&larr;</span> Back to Projects
          </Link>

          <div
            ref={heroRef}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left: Text */}
            <div data-hero-left>
              <span data-hero-badge className="inline-block px-3 py-1.5 text-sm font-normal tracking-[0.1em] text-[#141414] bg-[#141414]/10 rounded-full mb-6 will-change-transform opacity-0">
                {project.category}
              </span>
              <h1 data-hero-title className="text-3xl md:text-4xl font-normal tracking-tight text-[#141414] leading-[1.1] mb-4 will-change-transform opacity-0">
                {project.title}
              </h1>
              <p data-hero-tagline className="text-[#737373] text-sm md:text-xl font-normal leading-relaxed mb-8 max-w-md will-change-transform opacity-0">
                {project.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-6 text-xs md:text-sm text-[#737373]">
                <span data-hero-meta className="flex items-center gap-2 will-change-transform opacity-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users-round-icon lucide-users-round"><path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/></svg>
                  {project.client}
                </span>
                <span data-hero-meta className="flex items-center gap-2 will-change-transform opacity-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-icon lucide-calendar"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>
                  {project.year}
                </span>
                <span data-hero-meta className="flex items-center gap-2 will-change-transform opacity-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin-icon lucide-map-pin"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
                  {project.location}
                </span>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div
              data-hero-right
                className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#F4F4F5] will-change-transform opacity-0"
            >
              <Image
                src={project.heroImage}
                alt={project.title}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 px-6 md:px-12 lg:px-32 bg-[#0F0F0F] text-white relative">
        <GradientBackground />
        <div
          ref={videoSectionRef}
          className="max-w-4xl mx-auto text-center mb-10 relative z-10"
        >
          <p data-video-label className="label-caps text-[#FFFFFF]/70 text-xs font-normal mb-2 tracking-[0.2em]">PROJECT VIDEO</p>
          <h2 data-video-heading className="text-3xl md:text-5xl font-normal tracking-tight mb-4">
            Watch the Experience
          </h2>
          <p data-video-para className="text-[#FFFFFF]/70 text-base md:text-lg font-light max-w-lg mx-auto leading-relaxed">
            See how we brought this campaign to life. Watch the full video to experience the incredible results we achieved for {project.client}.
          </p>
        </div>
        <div
          data-video-player
          className="max-w-5xl mx-auto relative rounded-2xl overflow-hidden aspect-video bg-[#1A1A1A]"
        >
          {isVideoPlaying ? (
            <video
              ref={videoRef}
              src={project.videoThumbnail}
              className="w-full h-full object-cover"
              controls
              muted
              onEnded={() => setIsVideoPlaying(false)}
            />
          ) : (
            <>
              <div className="w-full h-full relative">
                <Image
                  src={project.heroImage}
                  alt="Video thumbnail"
                  fill
                  className="object-cover opacity-70"
                />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <button 
                  type="button"
                  title="play"
                  onClick={playVideo}
                  className="w-16 h-16 rounded-full bg-brand-orange flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-[#FF7E33]/30"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                    <polygon points="8,5 20,12 8,19" />
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Stats */} 
      <section className="py-6 md:py-16 px-6 md:px-12 lg:px-32 bg-white border-b border-black/5">
        <div
          ref={statsRef}
          className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center"
        >
          {project.stats.map((stat, i) => (
            <div key={i} data-stat-item>
              <p data-stat-value className="text-xl md:text-4xl font-normal tracking-tight text-[#141414] will-change-transform">{stat.value}</p>
              <p data-stat-label className="text-xs md:text-sm text-[#737373] font-normal mt-1 will-change-transform">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Overview + Sidebar */}
      <section className="py-6 md:py-16 px-6 md:px-12 lg:px-32 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-16">
          {/* Left: Content */}
          <div ref={overviewRef}>
            <h3 data-ov-heading className="text-xl md:text-2xl font-normal text-[#141414] mb-4 will-change-transform">Overview</h3>
            <p data-ov-para className="text-[#737373] text-base md:text-lg font-normal leading-relaxed mb-10 will-change-transform">
              {project.overview}
            </p>

            <h4 data-ov-heading className="text-xl font-normal text-[#141414] mb-3 will-change-transform">The Challenge</h4>
            <p data-ov-para className="text-[#737373] text-sm md:text-lg font-normal leading-relaxed mb-8 will-change-transform">
              {project.challenge}
            </p>

            <h4 data-ov-heading className="text-xl font-normal text-[#141414] mb-3 will-change-transform">Our Solution</h4>
            <p data-ov-para className="text-[#737373] text-sm md:text-lg font-normal leading-relaxed mb-8 will-change-transform">
              {project.solution}
            </p>

            <h4 data-ov-heading className="text-xl font-normal text-[#141414] mb-3 will-change-transform">Key Results</h4>
            <ul className="space-y-2 mb-4">
              {project.keyResults.map((result, i) => (
                <li key={i} data-result-item className="flex items-start gap-2 text-base text-[#141414] font-normal will-change-transform">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0A0A0A] flex-shrink-0" />
                  {result}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Sidebar */}
          <div>
            <div data-sidebar-card className="rounded-2xl p-6 border border-black/5 will-change-transform">
              <h4 className="text-sm font-semibold text-[#141414] mb-4">Technologies Used</h4>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    data-tech-tag
                    className="px-3 py-1.5 text-[12px] font-medium text-[#141414] bg-[#141414]/10 border border-[#FFFFFF]/80 rounded-full will-change-transform"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href="#"
                data-sidebar-btn
                className="block w-full text-center px-5 py-3 rounded-full border border-[#0A0A0A] text-sm font-medium text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white transition-all will-change-transform"
              >
                Start Your Project
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 px-6 md:px-12 lg:px-24 bg-white border-t border-black/5">
        <div className="max-w-7xl mx-auto">
          <h3
            ref={galleryHeadRef}
            data-gallery-head
            className="text-2xl font-normal text-[#141414] mb-8"
          >
            Gallery
          </h3>
          <div
            ref={galleryRef}
            className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 -mx-2 px-2"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {project.gallery.map((img, i) => (
              <div
                  key={i}
                  data-gallery-card
                  className="group shrink-0 w-65 h-50 rounded-xl overflow-hidden bg-[#F4F4F5]"
                >
                  <div className="w-full h-full relative">
                    <Image
                      src={img}
                      alt={`Gallery ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prev / Next Navigation */}
      <section className="py-6 md:py-10 px-6 md:px-12 lg:px-24 bg-white border-t border-black/5">
        <div
          ref={navRef}
          className="max-w-7xl mx-auto flex items-center justify-between"
        >
          <a
            data-nav-prev
            href={`/projects/${project.prevProject.slug}`}
            className="group flex items-center gap-3 text-xs text-[#737373] hover:text-[#0A0A0A] transition-colors will-change-transform"
            rel="noopener"
            target="_self"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-left-icon lucide-arrow-left"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
            <div>
              <p className="text-xs font-normal uppercase tracking-wider text-[#737373] mb-0.5">Previous</p>
              <p className="font-normal text-sm md:text-base text-[#141414] group-hover:text-[#0A0A0A]">{project.prevProject.title}</p>
            </div>
          </a>
          <a
            data-nav-next
            href={`/projects/${project.nextProject.slug}`}
            className="group flex items-center gap-3 text-xs font-normal text-[#737373] hover:text-[#0A0A0A] transition-colors text-right will-change-transform"
            rel="noopener"
            target="_self"
          >
            <div>
              <p className="text-xs font-normal uppercase tracking-wider text-[#737373] mb-0.5">Next</p>
              <p className="font-normal text-sm md:text-base text-[#141414] group-hover:text-[#0A0A0A]">{project.nextProject.title}</p>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right-icon lucide-arrow-right"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </a>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 md:py-20 px-6 md:px-12 lg:px-24 bg-[#F5F3FF] border-t border-black/5">
        <div
          ref={ctaRef}
          data-cta-fade
          className="max-w-2xl mx-auto text-center"
        >
          <h2 data-cta-heading className="text-xl md:text-4xl font-normal tracking-tight text-[#141414] mb-3 will-change-transform">
            Want similar results for your brand?
          </h2>
          <p data-cta-para className="text-[#737373] md:text-lg font-normal mb-8 will-change-transform">
            Let&apos;s create an unforgettable experience together
          </p>
          <div className="flex items-center justify-center gap-4">
            <a
              href="#"
              data-cta-btn
              className="px-6 py-3 rounded-full border border-[#141414]/20 text-sm font-normal text-[#141414] hover:bg-[#0A0A0A] hover:text-white transition-all will-change-transform"
            >
              Start Your Project
            </a>
            <Link
              href="/projects"
              data-cta-btn
              className="px-6 py-3 rounded-full border border-[#141414]/20 text-sm font-normal text-[#141414] hover:bg-[#0A0A0A] hover:text-white transition-all will-change-transform"
            >
              View More Projects
            </Link>
          </div>
        </div>
      </section>

      <Footer gradientOff={true} />
    </main>
  );
}
