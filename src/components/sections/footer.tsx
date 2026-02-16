import React from 'react';
import Image from 'next/image';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import Assets from '@/lib/assests';

const Footer = () => {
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
    { label: "UEFA Women's Euros", href: "/projects/uefa" },
    { label: "Amazon Prime", href: "/projects/amazon" },
    { label: "Pepsi Max", href: "/projects/pepsi" },
    { label: "View all work", href: "/projects" },
  ];

  const servicesLinks = [
    { label: "Experiential", href: "/services/experiential" },
    { label: "Brand Activations", href: "/services/activations" },
    { label: "AR/VR Experiences", href: "/services/ar-vr" },
    { label: "Holographic Displays", href: "/services/holograms" },
  ];

  const socialLinks = [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ];

  return (
    <footer className="w-full">
      {/* Top Purple Gradient Section */}
      <section 
        className="py-24 px-6 md:px-12 lg:px-32"
        style={{
          background: 'linear-gradient(113.56deg, #D6C4D9 0%, #C9BCD7 25%, #CBCBDC 50%, #C8C0D8 75%, #FFFFFF 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto">
          {/* Navigation with Arrow Links */}
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group flex items-center justify-between py-4 px-2 hover:opacity-70 transition-all duration-300 border-b border-[#141414]/20 "
              >
                <span className="text-lg font-normal tracking-tight text-[#141414]">{link.label}</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4 text-[#141414]" strokeWidth={1.5} />
                </span>
              </a>
            ))}
          </div>

          {/* Hire Us Call to Action Card */}
          <div className="glass-card backdrop-blur-md rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/60 shadow-sm" style={{ background: 'linear-gradient(96.68deg, #E0D7EA 0%, #D5CFE3 100%)' }}>
            <div>
              <h2 className="text-2xl md:text-3xl font-normal text-[#141414] mb-2 tracking-tight">Ready to Collaborate?</h2>
              <p className="text-[#141414B2] text-lg font-light">We&apos;re ready when you are.</p>
            </div>
            <a 
              href="/contact" 
              className="bg-white text-[#141414] px-10 py-4 rounded-full text-lg font-normal shadow-sm hover:bg-[#141414] hover:text-white transition-all duration-300"
            >
              Hire us
            </a>
          </div>
        </div>
      </section>

      {/* Dark Main Footer Body */}
      <section className="bg-[#0F0F0F] text-white pt-24 pb-8 px-6 md:px-12 lg:px-32 text-[14px]">
        <div className="max-w-7xl mx-auto">
          
          {/* Tagline and Contact Boxes */}
          <div className="grid lg:grid-cols-2 gap-16 mb-32 items-end">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.1] tracking-tight text-white mb-0 max-w-md">
                Make Your Brand <br />
                <span className="underline decoration-1 underline-offset-[12px]">Stand Out</span>
              </h1>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* London Office */}
              <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-8 flex flex-col justify-between min-h-[160px]">
                <div>
                  <h4 className="text-sm uppercase tracking-[0.1em] text-white/50 font-normal mb-2">London</h4>
                  <p className="text-white text-sm leading-relaxed font-normal mb-2">
                    2nd Floor, College House<br />
                    17 King Edwards Rd, Ruislip HA4 7AE
                  </p>
                </div>
                <a href="/contact" className="group inline-flex items-center gap-2 text-white/80 transition-colors hover:text-white text-[13px]">
                  Contact
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>

              {/* Dubai Office */}
              <div className="bg-[#1A1A1A] border border-white/5 rounded-xl p-8 flex flex-col justify-between min-h-[160px]">
                <div>
                  <h4 className="text-sm uppercase tracking-[0.1em] text-white/50 font-normal mb-2">Dubai</h4>
                  <p className="text-white text-sm leading-relaxed font-normal mb-2">
                    Dubai One Central<br />
                    The Offices 3, World Trade Centre
                  </p>
                </div>
                <a href="/contact" className="group inline-flex items-center gap-2 text-sm font-normal text-white/80 transition-colors hover:text-white ">
                  Contact
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </div>

          {/* Sitemap Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 mb-24">
            {/* Logo Column */}
            {/* <div className="col-span-2 md:col-span-1">
              <div className="mb-6">
                <Image 
                  src={footerAssets.logoWhite} 
                  alt="DIG Logo" 
                  width={300} 
                  height={80} 
                  className="object-contain h-12 w-auto opacity-90"
                />
              </div>
            </div> */}

            {/* Company Column */}
            <div className="flex flex-col gap-3">
              <h5 className="font-medium text-base text-white mb-4">Company</h5>
              {companyLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-white/60 hover:text-white transition-colors text-sm font-normal">
                  {link.label}
                </a>
              ))}
            </div>

            {/* Work Column */}
            <div className="flex flex-col gap-3">
              <h5 className="font-medium text-base text-white mb-4">Work</h5>
              {workLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-white/60 hover:text-white transition-colors text-sm font-normal">
                  {link.label}
                </a>
              ))}
            </div>

            {/* Services Column */}
            <div className="flex flex-col gap-3">
              <h5 className="font-medium text-base text-white mb-4">Services</h5>
              {servicesLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-white/60 hover:text-white transition-colors text-sm font-normal">
                  {link.label}
                </a>
              ))}
            </div>

            {/* Social Column */}
            <div className="flex flex-col gap-3">
              <h5 className="font-medium text-base text-white mb-4">Social</h5>
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white transition-colors text-sm font-normal">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Copyright Bottom Bar */}
          <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-center  items-center text-sm text-white/40 font-normal gap-4">
            <p className='items-center'>© {currentYear} Disturbed Innovations Group. All rights reserved.</p>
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