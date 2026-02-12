"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu } from "lucide-react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Work", href: "/work" },
    { label: "HyperGram", href: "/hypergram" },
    { label: "HyperTouch", href: "/hypertouch" },
    { label: "Studio", href: "/studio" },
    { label: "About", href: "/about" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? "bg-black/80 backdrop-blur-md py-4 border-white/5" 
          : "bg-transparent py-6 border-white/10"
      }`}
    >
      <div className="section-padding flex items-center justify-between px-6 md:px-32">
        {/* Logo */}
        <a className="group flex items-center" href="/">
          <div className="relative">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/logo-dig-white-DZ1z6w9Z-1.png"
              alt="DIG"
              className="h-8 md:h-10 w-auto object-contain transition-opacity duration-300"
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.label}>
              <a
                href={link.href}
                className="text-[14px] font-normal tracking-normal transition-colors duration-300 text-white/70 hover:text-white relative link-animated"
                style={{ fontFamily: 'var(--font-body)' }}
              >
                {link.label}
              </a>
            </div>
          ))}
        </nav>

        {/* Contact CTA */}
        <div className="hidden md:flex items-center">
          <a
            className="group flex items-center gap-3 text-[14px] font-normal transition-all duration-300 text-white"
            href="/contact"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <span>Contact</span>
            <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-black">
              <ArrowUpRight strokeWidth={1.5} size={14} />
            </span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 text-white">
          <Menu size={24} />
        </button>
      </div>

      <style jsx global>{`
        .section-padding {
          width: 100%;
          max-width: 1920px;
          margin-left: auto;
          margin-right: auto;
        }
        
        @media (max-width: 768px) {
          .section-padding {
            padding-left: 24px;
            padding-right: 24px;
          }
        }

        .link-animated {
          position: relative;
          text-decoration: none;
        }

        .link-animated::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -4px;
          left: 0;
          background-color: #FFFFFF;
          transition: width 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        }

        .link-animated:hover::after {
          width: 100%;
        }
      `}</style>
    </header>
  );
};

export default Header;