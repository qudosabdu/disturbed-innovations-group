"use client";

import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { loadGSAP, prefersReducedMotion } from '@/lib/animation';
import Assets from '@/lib/assests';


type FooterProps = {
  gradientOff?: boolean;
  ctaHeading?: string;
  ctaPara?: string;
  ctaBtnText?: string;
};

const Footer = ({
  gradientOff = false,
  ctaHeading = "Ready to Collaborate?",
  ctaPara = "We're ready when you are.",
  ctaBtnText = "Hire us",
}: FooterProps) => {
  const currentYear = new Date().getFullYear();
  const footerTopRef = useRef<HTMLDivElement>(null);
  const footerDarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gradientOff || prefersReducedMotion()) return;
    let ctx: any;
    loadGSAP().then(gsap => {
      const g = gsap as any;
      if (!footerTopRef.current) return;

      const navLinks = footerTopRef.current.querySelectorAll('[data-footer-nav-link]');
      const ctaCard = footerTopRef.current.querySelector('[data-footer-cta]');
      const ctaHeading = footerTopRef.current.querySelector('[data-footer-cta-heading]');
      const ctaPara = footerTopRef.current.querySelector('[data-footer-cta-para]');
      const ctaBtn = footerTopRef.current.querySelector('[data-footer-cta-btn]');

      // Initial states
      g.set(navLinks, { y: 45, autoAlpha: 0 });
      g.set(ctaCard, { y: 55, autoAlpha: 0, scale: 0.94, transformOrigin: 'center bottom' });
      g.set(ctaHeading, { y: 40, autoAlpha: 0, filter: 'blur(10px)' });
      g.set(ctaPara, { x: -35, autoAlpha: 0 });
      g.set(ctaBtn, { scale: 0.7, autoAlpha: 0 });

      // ── Dark section elements ──────────────────────────────────────────
      const tagline = footerDarkRef.current?.querySelector('[data-footer-tagline]');
      const officeCards = footerDarkRef.current?.querySelectorAll('[data-footer-office-card]');
      const officeCities = footerDarkRef.current?.querySelectorAll('[data-footer-office-city]');
      const officeAddrs = footerDarkRef.current?.querySelectorAll('[data-footer-office-addr]');
      const officeLinks = footerDarkRef.current?.querySelectorAll('[data-footer-office-link]');

      if (tagline) g.set(tagline, { y: 80, autoAlpha: 0, scale: 0.92, filter: 'blur(14px)', transformOrigin: 'left center' });
      if (officeCards) g.set(officeCards, { autoAlpha: 0, scale: 0.88 });
      if (officeCities) g.set(officeCities, { y: -20, autoAlpha: 0 });
      if (officeAddrs) g.set(officeAddrs, { autoAlpha: 0 });
      if (officeLinks) g.set(officeLinks, { y: 12, scale: 0.8, autoAlpha: 0 });

      ctx = g.context(() => {
        // ── Dark section: tagline blur-rise scrub ────────────────────────────
        if (tagline && footerDarkRef.current) {
          g.to(tagline, {
            y: 0, autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out',
            scrollTrigger: { trigger: footerDarkRef.current, start: 'top 88%', end: 'top 45%', scrub: 1.8 },
          });
        }

        // ── Dark section: office cards 3-D tilt-rise with back.out ───────────
        if (officeCards && officeCards.length >= 2 && footerDarkRef.current) {
          const cardSetups = [
            { rotateY: -18, x: -50, y: 60, rotation: -3 },   // London — from left
            { rotateY: 18, x: 50, y: 60, rotation: 3 },   // Dubai  — from right
          ];
          cardSetups.forEach((setup, i) => {
            const card = officeCards[i] as Element;
            g.set(card, { rotateY: setup.rotateY, x: setup.x, y: setup.y, rotation: setup.rotation, transformOrigin: 'center bottom', transformPerspective: 900 });
            g.to(card, {
              rotateY: 0, x: 0, y: 0, rotation: 0, autoAlpha: 1, scale: 1,
              duration: 0.95, ease: 'back.out(1.4)',
              scrollTrigger: { trigger: footerDarkRef.current, start: 'top 80%', toggleActions: 'play none none none' },
              delay: 0.55 + i * 0.15,
            });
          });
        }

        // ── Dark section: city labels drop from above ────────────────────────
        if (officeCities && footerDarkRef.current) {
          officeCities.forEach((city: Element, i: number) => {
            g.to(city, {
              y: 0, autoAlpha: 1, duration: 0.55, ease: 'power3.out',
              scrollTrigger: { trigger: footerDarkRef.current, start: 'top 78%', toggleActions: 'play none none none' },
              delay: 0.75 + i * 0.12,
            });
          });
        }

        // ── Dark section: address lines fade in ──────────────────────────────
        if (officeAddrs && footerDarkRef.current) {
          officeAddrs.forEach((addr: Element, i: number) => {
            g.to(addr, {
              autoAlpha: 1, duration: 0.6, ease: 'power2.out',
              scrollTrigger: { trigger: footerDarkRef.current, start: 'top 76%', toggleActions: 'play none none none' },
              delay: 0.85 + i * 0.12,
            });
          });
        }

        // ── Dark section: Contact links bounce pop ───────────────────────────
        if (officeLinks && footerDarkRef.current) {
          officeLinks.forEach((link: Element, i: number) => {
            g.to(link, {
              y: 0, scale: 1, autoAlpha: 1, duration: 0.55, ease: 'back.out(1.9)',
              scrollTrigger: { trigger: footerDarkRef.current, start: 'top 74%', toggleActions: 'play none none none' },
              delay: 1.0 + i * 0.12,
            });
          });
        }

        // Nav links: stagger rise from below, scrub
        const navTl = g.timeline({
          scrollTrigger: { trigger: footerTopRef.current, start: 'top 88%', end: 'top 50%', scrub: 1.8 },
        });
        navLinks.forEach((link: Element, i: number) => {
          navTl.to(link, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out' }, i * 0.35);
        });

        // CTA card: rise into view scrub
        const ctaTl = g.timeline({
          scrollTrigger: { trigger: '[data-footer-cta]', start: 'top 92%', end: 'top 55%', scrub: 1.8 },
        });
        ctaTl.to(ctaCard, { y: 0, autoAlpha: 1, scale: 1, duration: 1.0, ease: 'power3.out' }, 0);

        // CTA heading blur-rise
        g.to(ctaHeading, {
          y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: '[data-footer-cta]', start: 'top 85%', toggleActions: 'play none none none' },
          delay: 0.15,
        });

        // CTA para slide from left
        g.to(ctaPara, {
          x: 0, autoAlpha: 1, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: '[data-footer-cta]', start: 'top 85%', toggleActions: 'play none none none' },
          delay: 0.3,
        });

        // CTA button bounce pop
        g.to(ctaBtn, {
          scale: 1, autoAlpha: 1, duration: 0.65, ease: 'back.out(1.8)',
          scrollTrigger: { trigger: '[data-footer-cta]', start: 'top 82%', toggleActions: 'play none none none' },
          delay: 0.45,
        });
      });
    });
    return () => ctx?.revert();
  }, [gradientOff]);

  const footerAssets = {
    logoWhite: Assets.logo,
  };

  const navLinks = [
    { label: "Work", href: "/projects" },
    { label: "About us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const companyLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const workLinks = [
    { label: "UEFA Women's Euros", href: "/projects" },
    { label: "Amazon Prime", href: "/projects" },
    { label: "Pepsi Max", href: "/projects" },
    { label: "View all work", href: "/projects" },
  ];

  const servicesLinks = [
    { label: "Hyper Gram", href: "/hypergram" },
    { label: "Hyper Touch", href: "/hypertouch" },
    { label: "Creative Studio", href: "/creative-studio" },
    // { label: "Holographic Displays", href: "/services/holograms" },
  ];

  const socialLinks = [
    {
      label: "Instagram",
      href: "https://www.instagram.com/disturbedmediagroup/",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/disturbedmediagroup/",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="w-full">
      {/* Top Purple Gradient Section */}
      {!gradientOff && (
        <section
          className="py-10 md:py-24 px-6 md:px-12 lg:px-32"
          style={{
            background: 'linear-gradient(113.56deg, #D6C4D9 0%, #C9BCD7 25%, #CBCBDC 50%, #C8C0D8 75%, #FFFFFF 100%)'
          }}
        >
          <div className="max-w-7xl mx-auto" ref={footerTopRef}>
            {/* Navigation with Arrow Links */}
            <div
              data-footer-nav
              className="grid md:grid-cols-3 gap-12 mb-16"
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-footer-nav-link
                  className="group flex items-center justify-between py-4 px-2 hover:opacity-70 transition-all duration-300 border-b border-[#141414]/20 will-change-transform"
                >
                  <span className="text-sm md:text-lg font-normal tracking-tight text-[#141414]">{link.label}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 text-[#141414]" strokeWidth={1.5} />
                  </span>
                </a>
              ))}
            </div>

            {/* Hire Us Call to Action Card */}
            <div
              data-footer-cta
              className="glass-card backdrop-blur-md rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/60 shadow-sm will-change-transform"
              style={{ background: 'linear-gradient(96.68deg, #E0D7EA 0%, #D5CFE3 100%)' }}
            >
              <div>
                <h2
                  data-footer-cta-heading
                  className="text-xl md:text-3xl font-normal text-[#141414] mb-2 tracking-tight mx-auto text-center md:text-left"
                >
                  {ctaHeading || "Ready to Collaborate?"}
                </h2>

                <p
                  data-footer-cta-para
                  className="text-[#141414B2] text-sm md:text-lg font-light mx-auto max-w-2xl text-center md:text-left"
                >
                  {ctaPara || "We’re ready when you are."}
                </p>
              </div>
              <a
                data-footer-cta-btn
                href="/contact"
                className="bg-white text-[#141414] px-8 md:px-10 py-2.5 md:py-4 rounded-full text-base md:text-lg font-normal shadow-sm hover:bg-[#141414] hover:text-white transition-all duration-300 will-change-transform"
              >
                
                {ctaBtnText || "Hire us"}
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Dark Main Footer Body */}
      <section className="bg-dark-section text-white pt-10 md:pt-24 pb-8 px-6 md:px-12 lg:px-32 text-[14px]">
        <div className="max-w-7xl mx-auto" ref={footerDarkRef}>

          {/* Tagline and Contact Boxes */}
          <div className="grid lg:grid-cols-2 gap-16 mb-10 md:mb-32 items-start">
            <div>
              <h1
                data-footer-tagline
                className="text-2xl md:text-4xl lg:text-5xl font-medium leading-[1.1] tracking-tight text-white mb-0 max-w-md will-change-transform"
              >
                Make Your Brand <br />
                <span className="underline decoration-1 underline-offset-12">Stand Out</span>
              </h1>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* London Office */}
              <div
                data-footer-office-card
                className="bg-[#1A1A1A] border border-white/5 rounded-xl p-8 flex flex-col justify-between min-h-[160px] will-change-transform"
              >
                <div>
                  <h4
                    data-footer-office-city
                    className="text-xs md:text-sm uppercase tracking-[0.1em] text-white/50 font-normal mb-2 will-change-transform"
                  >London</h4>
                  <p
                    data-footer-office-addr
                    className="text-white text-xs md:text-sm leading-relaxed font-normal mb-2 will-change-transform"
                  >
                    2nd Floor, College House<br />
                    17 King Edwards Rd, Ruislip HA4 7AE
                  </p>
                </div>
                <a
                  href="/contact"
                  data-footer-office-link
                  className="group inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white text-xs md:text-sm will-change-transform"
                >
                  Contact
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>

              {/* Dubai Office */}
              <div
                data-footer-office-card
                className="bg-[#1A1A1A] border border-white/5 rounded-xl p-8 flex flex-col justify-between min-h-[160px] will-change-transform"
              >
                <div>
                  <h4
                    data-footer-office-city
                    className="text-xs md:text-sm uppercase tracking-[0.1em] text-white/50 font-normal mb-2 will-change-transform"
                  >Dubai</h4>
                  <p
                    data-footer-office-addr
                    className="text-white text-xs md:text-sm leading-relaxed font-normal mb-2 will-change-transform"
                  >
                    Dubai One Central<br />
                    The Offices 3, World Trade Centre
                  </p>
                </div>
                <a
                  href="/contact"
                  data-footer-office-link
                  className="group inline-flex items-center gap-2 font-normal text-white/80 transition-colors hover:text-white text-xs md:text-sm will-change-transform"
                >
                  Contact
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </div>

          {/* Sitemap Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 mb-10 md:mb-24">
            {/* Company Column */}
            <div className="flex flex-col gap-3">
              <h5 className="font-medium text-sm md:text-base text-white mb-4">Company</h5>
              {companyLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-white/60 hover:text-white transition-colors text-xs md:text-sm font-normal">
                  {link.label}
                </a>
              ))}
            </div>

            {/* Work Column */}
            <div className="flex flex-col gap-3">
              <h5 className="font-medium text-sm md:text-base text-white mb-4">Work</h5>
              {workLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-white/60 hover:text-white transition-colors text-xs md:text-sm font-normal">
                  {link.label}
                </a>
              ))}
            </div>

            {/* Services Column */}
            <div className="flex flex-col gap-3">
              <h5 className="font-medium text-sm md:text-base text-white mb-4">Our Services</h5>
              {servicesLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-white/60 hover:text-white transition-colors text-xs md:text-sm font-normal">
                  {link.label}
                </a>
              ))}
            </div>

            {/* Social Column */}
            <div className="flex flex-col gap-3">
              <h5 className="font-medium text-sm md:text-base text-white mb-4">Social</h5>
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-xs md:text-sm font-normal flex text-end gap-2">
                  {link.icon}
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Copyright Bottom Bar */}
          <div className="border-t border-white/5 md:pt-6 flex flex-col md:flex-row justify-center items-center text-xs md:text-sm text-white/40 font-normal gap-2 md:gap-1">
            <p className="">© {currentYear} Disturbed Innovations Group. All rights reserved.</p>
            {/* <p className="text-center">
                Developed by{' '}
                <a href="https://khronix.co/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
                  Khronix
                </a>
              </p> */}
            {/* <div className="flex items-center gap-6">
              <a href="/privacy" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="/terms" className="hover:text-white transition-colors">Terms of Service</a>
            </div> */}
          </div>
        </div>
      </section>
    </footer>
  );
};

export default Footer;