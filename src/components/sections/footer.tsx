"use client";

import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Assets from '@/lib/assests';

type FooterProps = {
  gradientOff?: boolean;
};

const Footer = ({ gradientOff = false }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const footerAssets = {
    logoWhite: Assets.logo,
  };

  const navLinks = [
    { label: "Work", href: "/projects" },
    { label: "Clients", href: "/clients" },
    { label: "About us", href: "/about" },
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
    { label: "Studio", href: "/studio" },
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
          <div className="max-w-7xl mx-auto">
          {/* Navigation with Arrow Links */}
          <motion.div
            className="grid md:grid-cols-3 gap-12 mb-16"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group flex items-center justify-between py-4 px-2 hover:opacity-70 transition-all duration-300 border-b border-[#141414]/20 "
              >
                <span className="text-sm md:text-lg font-normal tracking-tight text-[#141414]">{link.label}</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4 text-[#141414]" strokeWidth={1.5} />
                </span>
              </a>
            ))}
          </motion.div>

          {/* Hire Us Call to Action Card */}
          <motion.div
            className="glass-card backdrop-blur-md rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/60 shadow-sm"
            style={{ background: 'linear-gradient(96.68deg, #E0D7EA 0%, #D5CFE3 100%)' }}
            initial={{ opacity: 0, scale: 0.99 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div>
              <h2 className="text-xl md:text-3xl font-normal text-[#141414] mb-2 tracking-tight">Ready to Collaborate?</h2>
              <p className="text-[#141414B2] text-sm md:text-lg font-light">We&apos;re ready when you are.</p>
            </div>
            <a 
              href="/contact" 
              className="bg-white text-[#141414] px-8 md:px-10 py-2.5 md:py-4 rounded-full text-base md:text-lg font-normal shadow-sm hover:bg-[#141414] hover:text-white transition-all duration-300"
            >
              Hire us
            </a>
          </motion.div>
          </div>
        </section>
      )}

      {/* Dark Main Footer Body */}
      <section className="bg-dark-section text-white pt-10 md:pt-24 pb-8 px-6 md:px-12 lg:px-32 text-[14px]">
        <div className="max-w-7xl mx-auto">
          
          {/* Tagline and Contact Boxes */}
          <div className="grid lg:grid-cols-2 gap-16 mb-10 md:mb-32 items-start">
            <div>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-medium leading-[1.1] tracking-tight text-white mb-0 max-w-md">
                Make Your Brand <br />
                <span className="underline decoration-1 underline-offset-12">Stand Out</span>
              </h1>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* London Office */}
              <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-8 flex flex-col justify-between min-h-[160px]">
                <div>
                  <h4 className="text-xs md:text-sm uppercase tracking-[0.1em] text-white/50 font-normal mb-2">London</h4>
                  <p className="text-white text-xs md:text-sm leading-relaxed font-normal mb-2">
                    2nd Floor, College House<br />
                    17 King Edwards Rd, Ruislip HA4 7AE
                  </p>
                </div>
                <a href="/contact" className="group inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white text-xs md:text-sm">
                  Contact
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>

              {/* Dubai Office */}
              <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-8 flex flex-col justify-between min-h-[160px]">
                <div>
                  <h4 className="text-xs md:text-sm uppercase tracking-[0.1em] text-white/50 font-normal mb-2">Dubai</h4>
                  <p className="text-white text-xs md:text-sm leading-relaxed font-normal mb-2">
                    Dubai One Central<br />
                    The Offices 3, World Trade Centre
                  </p>
                </div>
                <a href="/contact" className="group inline-flex items-center gap-2 font-normal text-white/80 transition-colors hover:text-white text-xs md:text-sm">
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