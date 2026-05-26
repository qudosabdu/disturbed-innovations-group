"use client";

import React, { useState } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import GradientBackground from "@/components/GradientBackground";

const quickLinks = [
  { label: "HyperGram", href: "/hypergram" },
  { label: "HyperTouch", href: "/hypertouch" },
  { label: "Creative Studio", href: "/creative-studio" },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
  };

  return (
    <main className="min-h-screen bg-white">
      <Header forceWhiteBg={true} />

      {/* Hero */}
      <section className="relative pt-32 pb-20 text-center px-6 overflow-hidden" style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #F5F3FF 50%, #FAF5FF 100%)" }}>
        {/* Color Overlays */}
         <div className="absolute top-0 left-0 w-[480px] h-[220px] rounded-2xl blur-xl" style={{ background: "#E9D5FF99" }}></div>
        <div className="absolute top-1/2 -translate-y-1/2 right-0 w-[360px] h-[160px] rounded-2xl blur-xl" style={{ background: "#E9D5FF99" }}></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] h-[150px] rounded-2xl blur-xl" style={{ background: "#DDD6FE80" }}></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="label-caps text-[#737373] mb-4 block tracking-[0.1em] text-xs md:text-[13px] uppercase">GET IN TOUCH</span>
          <h1 className="text-[#141414] mb-6 font-light text-3xl md:text-4xl lg:text-6xl">
            Let&apos;s create something amazing together
          </h1>
          <p className="text-[#737373] text-sm md:text-[17px] font-normal max-w-2xl mx-auto leading-relaxed">
            Fill out the form below & one of our team members  <br className="block md:hidden"/>will get back to you ASAP
          </p>
        </div>
      </section>

      {/* Form + Contact Info */}
      <section className="relative py-10 md:py-24 px-6 md:px-12 lg:px-24 bg-[#141414] overflow-hidden">
        {/* Gradient overlays */}
        <GradientBackground />
        {/* <div className="absolute top-0 left-0 w-1/3 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#6E0CC366] blur-3xl opacity-70 rounded-tl-full animate-blob" style={{ animationDelay: '1.5s' }}></div> */}
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-light text-white">
                Let’s Create
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                
                <div>
                  
                  <label className="block text-xs md:text-sm font-medium text-white mb-2">
                    Your Name <span className="text-white">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Smith"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-[4px] border border-[#E6E6E680] bg-white text-[#141414] text-sm placeholder:text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#141414]/10 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-white mb-2">
                    Company <span className="text-white">*</span>
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Your Company"
                    value={form.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-[4px] border border-[#E6E6E680] bg-white text-[#141414] text-sm placeholder:text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#141414]/10 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs md:text-sm font-medium text-white mb-2">
                    Email Address <span className="text-white">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-[4px] border border-[#E6E6E680] bg-white text-[#141414] text-sm placeholder:text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#141414]/10 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs md:text-sm font-medium text-white mb-2">
                    Phone Number <span className="text-white">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+44 123 456 7890"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-[4px] border border-[#E6E6E680] bg-white text-[#141414] text-sm placeholder:text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#141414]/10 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs md:text-sm font-medium text-white mb-2">
                  Project Goals & Timeframe <span className="text-white">*</span>
                </label>
                <textarea
                  name="message"
                  placeholder="Tell us about your project, goals, and timeline..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3.5 rounded-xl border border-[#E6E6E680] bg-white text-[#141414] text-sm placeholder:text-[#141414] focus:outline-none focus:ring-2 focus:ring-[#141414]/10 focus:border-transparent transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-white border border-[#141414]/10 md:text-base text-[#141414] px-8 py-3.5 rounded-full text-sm font-medium hover:bg-[#141414] hover:text-white transition-colors shadow-sm"
              >
                <Send className="w-3 md:w-4 h-3 md:h-4" />
                Send Message
              </button>
            </form>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white border border-black/5 rounded-2xl p-8 space-y-8">
                <h3 className="text-base md:text-xl font-medium text-[#141414]">Contact Information</h3>

                <div className="flex items-start gap-4">
                  <div className="w-8 md:w-10 h-8 md:h-10 rounded-xl bg-[#1414140D] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-[#141414]" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm font-normal text-[#737373] mb-1">Call Us</p>
                    <p className="text-sm md:text-lg font-normal text-[#141414]">UK: +44 20 3034 1794</p>
                    <p className="text-sm md:text-lg font-normal text-[#141414]">UAE: +971 4 526 4777</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 md:w-10 h-8 md:h-10 rounded-xl bg-[#1414140D] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-[#141414]" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm font-normal text-[#737373] mb-1">Email Us</p>
                    <p className="text-sm md:text-lg font-normal text-[#141414]">info@disturbedmediagroup.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 md:w-10 h-8 md:h-10 rounded-xl bg-[#1414140D] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-[#141414]" />
                  </div>
                  <div>
                    <p className="text-xs md:text-sm font-normal text-[#737373] mb-1">Find Us</p>
                    <p className="text-sm md:text-base font-normal text-[#141414] mb-2">
                      UK: 2nd Floor, College House, 17 King Edwards Rd, Ruislip HA4 7AE
                    </p>
                    <p className="text-sm md:text-base  font-normal text-[#141414]">
                      UAE: Dubai One Central, The Offices 3, World Trade Centre, Dubai
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-[#141414] border border-black/5 rounded-2xl p-8">
                <h4 className="text-base md:text-xl font-medium text-white mb-4">
                  Looking for something specific?
                </h4>
                <p className="text-xs md:text-sm text-white/70 font-normal mb-4">
                  Explore our technologies and see how we can help transform your brand experience.
                </p>
                <div className="flex flex-wrap gap-3">
                  {quickLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="bg-white/10 text-white px-4 md:px-5 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-normal hover:bg-[#222] transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
