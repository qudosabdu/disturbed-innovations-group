"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import Assets from "@/lib/assests";
import Link from "next/link";

const Header = ({ forceWhiteBg = false }: { forceWhiteBg?: boolean }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
    { label: "Work", href: "/projects" },
    { label: "HyperGram", href: "/hypergram" },
    { label: "HyperTouch", href: "/hypertouch" },
    { label: "Creative Studio", href: "/creative-studio" },
    { label: "About", href: "/about" },
  ];

  return (
    <header
      className={`fixed top-0 left-[15.5px] right-[15.5px] z-[9999] transition-all duration-500 rounded-bl-lg rounded-br-lg ${
        forceWhiteBg || isScrolled 
          ? "bg-[#FFFFFFF2] backdrop-blur-md py-3 md:py-4 border-black/5 header--light" 
          : "bg-transparent py-3 md:py-6 border-white/10 header--dark"
      }`}
    >
      <div className="section-padding flex items-center justify-between px-6 md:px-32">
        {/* Logo */}
        <Link className="group flex items-center -ml-3 sm:-ml-2 md:ml-0" href="/">
          <span className="relative block w-28 sm:w-36 md:w-[188px] h-10 sm:h-12 md:h-[76px] transition-transform duration-700 group-hover:scale-105">
            <Image
              src={forceWhiteBg || isScrolled ? Assets.LogoWhite : Assets.logo}
              alt="Logo"
              fill
              sizes="(max-width: 640px) 4rem, (max-width: 768px) 6rem, 188px"
              style={{ objectFit: "contain" }}
            />
          </span>
        </Link>


        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.label}>
              <a
                href={link.href}
                className={`text-sm font-normal tracking-normal transition-colors duration-300 relative link-animated ${
                  forceWhiteBg || isScrolled ? "text-[#141414]/70 hover:text-black" : "text-white/70 hover:text-white"
                }`}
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
            className={`group flex items-center gap-3 text-[14px] font-normal transition-all duration-300 ${
              forceWhiteBg || isScrolled ? "text-black" : "text-white"
            }`}
            href="/contact"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            <span>Contact</span>
            <span className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
              forceWhiteBg || isScrolled 
                ? "border-black/30 group-hover:bg-black group-hover:text-white" 
                : "border-white/30 group-hover:bg-white group-hover:text-black"
            }`}>
              <ArrowUpRight strokeWidth={1.5} size={14} />
            </span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <>
          <button
            className={`lg:hidden p-2 ${forceWhiteBg || isScrolled ? "text-black" : "text-white"}`}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetContent side="left" className="p-6 z-[10000]">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <nav className="flex flex-col gap-4 mt-4">
                {navLinks.map((link) => (
                  <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="text-xl font-medium">
                    {link.label}
                  </Link>
                ))}

                <a href="/contact" className="mt-4 inline-flex items-center gap-3">
                  <span>Contact</span>
                  <span className={`w-8 h-8 rounded-full border flex items-center justify-center ${forceWhiteBg || isScrolled ? "border-black/30" : "border-white/30"}`}>
                    <ArrowUpRight strokeWidth={1.5} size={14} />
                  </span>
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </>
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
          transition: width 0.3s cubic-bezier(0.19, 1, 0.22, 1);
        }

        .header--light .link-animated::after {
          background-color: #141414;
        }

        .header--dark .link-animated::after {
          background-color: #FFFFFF;
        }

        .link-animated:hover::after {
          width: 100%;
        }
      `}</style>
    </header>
  );
};

export default Header;