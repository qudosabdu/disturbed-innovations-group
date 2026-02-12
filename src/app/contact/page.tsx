"use client";

import React, { useState } from "react";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import { Phone, Mail, MapPin, Send } from "lucide-react";

const quickLinks = [
  { label: "HyperGram", href: "/hypergram" },
  { label: "HyperTouch", href: "/hypertouch" },
  { label: "Creative Studio", href: "/studio" },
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
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-[#F5F0FF] to-white text-center px-6">
        <div className="max-w-3xl mx-auto">
          <span className="label-caps text-[#71717A] mb-4 block tracking-[0.2em]">GET IN TOUCH</span>
          <h1 className="text-[#0A0A0A] mb-6">
            Let&apos;s create something amazing together
          </h1>
          <p className="text-[#71717A] text-base md:text-lg font-light max-w-xl mx-auto leading-relaxed">
            Fill out the form below & one of our team members will get back to you ASAP
          </p>
        </div>
      </section>

      {/* Form + Contact Info */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#0A0A0A] mb-2">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Smith"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-black/10 bg-white text-[#0A0A0A] text-sm placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0A0A0A] mb-2">
                    Company <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Your Company"
                    value={form.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-black/10 bg-white text-[#0A0A0A] text-sm placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#0A0A0A] mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-black/10 bg-white text-[#0A0A0A] text-sm placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0A0A0A] mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+44 123 456 7890"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-black/10 bg-white text-[#0A0A0A] text-sm placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0A0A0A] mb-2">
                  Project Goals & Timeframe <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  placeholder="Tell us about your project, goals, and timeline..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3.5 rounded-xl border border-black/10 bg-white text-[#0A0A0A] text-sm placeholder:text-[#A1A1AA] focus:outline-none focus:ring-2 focus:ring-[#0A0A0A]/10 focus:border-transparent transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-white border border-black/10 text-[#0A0A0A] px-8 py-3.5 rounded-full text-sm font-medium hover:bg-[#0A0A0A] hover:text-white transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-white border border-black/5 rounded-2xl p-8 space-y-8">
                <h3 className="text-xl font-medium text-[#0A0A0A]">Contact Information</h3>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#F5F0FF] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-[#7C3AED]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#71717A] mb-1">Call Us</p>
                    <p className="text-sm text-[#0A0A0A]">UK: +44 20 3034 1794</p>
                    <p className="text-sm text-[#0A0A0A]">UAE: +971 4 526 4777</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#F5F0FF] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-[#7C3AED]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#71717A] mb-1">Email Us</p>
                    <p className="text-sm text-[#0A0A0A]">info@disturbedmediagroup.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#F5F0FF] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-[#7C3AED]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#71717A] mb-1">Find Us</p>
                    <p className="text-sm text-[#0A0A0A] mb-2">
                      UK: 2nd Floor, College House, 17 King Edwards Rd, Ruislip HA4 7AE
                    </p>
                    <p className="text-sm text-[#0A0A0A]">
                      UAE: Dubai One Central, The Offices 3, World Trade Centre, Dubai
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white border border-black/5 rounded-2xl p-8">
                <h4 className="text-base font-medium text-[#0A0A0A] mb-2">
                  Looking for something specific?
                </h4>
                <p className="text-sm text-[#71717A] font-light mb-5">
                  Explore our technologies and see how we can help transform your brand experience.
                </p>
                <div className="flex flex-wrap gap-3">
                  {quickLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      className="bg-[#0A0A0A] text-white px-5 py-2.5 rounded-full text-xs font-medium hover:bg-[#222] transition-colors"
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
