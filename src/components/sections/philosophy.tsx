import React from 'react';
import { Lightbulb, Zap, Users, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const Philosophy = () => {
  const approachCards = [
    {
      icon: <Lightbulb className="w-5 h-5 text-[#FF7E33]" />,
      title: "Top global creative talent",
      description: "Access world-class designers, technologists, and strategists.",
    },
    {
      icon: <Zap className="w-5 h-5 text-[#FF7E33]" />,
      title: "Ultra-fast turnaround times",
      description: "Rapid execution without compromising on quality.",
    },
    {
      icon: <Users className="w-5 h-5 text-[#FF7E33]" />,
      title: "Flexible partnership models",
      description: "Scalable solutions that adapt to your brand's needs.",
    },
  ];

  const serviceCards = [
    {
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/logo-hypergram-ZdqlpzZs-13.png",
      title: "Holographic Displays",
      description: "8K ultra-HD holographic displays that captivate audiences with stunning visual experiences.",
      link: "/hypergram",
      theme: "light",
    },
    {
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/logo-hypertouch-CjYiJt0r-14.png",
      title: "AR Experiences",
      description: "Interactive augmented reality activations that transform brand engagement.",
      link: "/hypertouch",
      theme: "light",
    },
    {
      title: "New Innovation",
      description: "Something extraordinary is in the works. A groundbreaking technology that will redefine experiential marketing.",
      isDark: true,
      badge: "STAY TUNED",
    },
  ];

  return (
    <div className="w-full">
      {/* DIG Approach Section - Dark Theme */}
      <section className="bg-[#0F0F0F] py-[100px] md:py-[140px] px-6 md:px-12">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <p className="text-[12px] font-medium tracking-[0.2em] uppercase text-[#71717A] mb-4">
              Our Philosophy
            </p>
            <h2 className="text-[36px] md:text-[44px] font-normal text-white tracking-[-0.01em]">
              The DIG Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {approachCards.map((card, index) => (
              <div 
                key={index} 
                className="bg-white/5 backdrop-blur-[12px] border border-white/10 p-10 rounded-[16px] flex flex-col items-start transition-all duration-300 hover:bg-white/10"
              >
                <div className="w-[40px] h-[40px] rounded-full bg-white/5 flex items-center justify-center mb-8 border border-white/10">
                  {card.icon}
                </div>
                <h3 className="text-[24px] font-normal text-white mb-4">
                  {card.title}
                </h3>
                <p className="text-[16px] font-light text-white/60 leading-[1.6]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Design Services Section - Light Theme with Horizontal Flow */}
      <section className="bg-white py-[100px] md:py-[140px] px-6 md:px-12 overflow-hidden">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            {/* Left Content */}
            <div className="w-full lg:w-1/2">
              <h2 className="text-[32px] md:text-[40px] font-normal leading-tight text-[#0A0A0A] tracking-[-0.02em] mb-8">
                We design brands that utilize holographic displays, augmented reality experiences, and experiential marketing.
              </h2>
              <p className="text-[16px] font-light text-[#71717A] leading-[1.6] mb-10 max-w-[500px]">
                A holistic approach to brand experiences. We combine cutting-edge technology with creative strategy to deliver unforgettable moments.
              </p>
              <a 
                href="/creative-studio" 
                className="inline-flex items-center gap-2 text-[14px] font-medium text-[#0A0A0A] group hover:gap-3 transition-all duration-300"
              >
                All services
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Right Cards */}
            <div className="w-full lg:w-1/2">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Hypergram Card */}
                <div className="flex-1 bg-white border border-black/5 rounded-[12px] p-8 min-h-[300px] flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
                  <div>
                    <div className="h-6 mb-6 relative">
                      <Image 
                        src={serviceCards[0].logo!} 
                        alt="Hypergram" 
                        width={120} 
                        height={24} 
                        className="object-contain"
                      />
                    </div>
                    <p className="text-[10px] font-medium tracking-[0.1em] uppercase text-black/40 mb-3">Holographic Displays</p>
                    <p className="text-[14px] font-light text-[#71717A] leading-[1.5]">
                      8K ultra-HD holographic displays that captivate audiences with stunning visual experiences.
                    </p>
                  </div>
                  <a href="/hypergram" className="text-[12px] font-medium text-[#0A0A0A] flex items-center gap-1 mt-4 hover:underline">
                    Learn more <ArrowRight className="w-3 h-3" />
                  </a>
                </div>

                {/* Hypertouch Card */}
                <div className="flex-1 bg-white border border-black/5 rounded-[12px] p-8 min-h-[300px] flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
                  <div>
                    <div className="h-6 mb-6 relative">
                      <Image 
                        src={serviceCards[1].logo!} 
                        alt="Hypertouch" 
                        width={120} 
                        height={24} 
                        className="object-contain"
                      />
                    </div>
                    <p className="text-[10px] font-medium tracking-[0.1em] uppercase text-black/40 mb-3">AR Experiences</p>
                    <p className="text-[14px] font-light text-[#71717A] leading-[1.5]">
                      Interactive augmented reality activations that transform brand engagement.
                    </p>
                  </div>
                  <a href="/hypertouch" className="text-[12px] font-medium text-[#0A0A0A] flex items-center gap-1 mt-4 hover:underline">
                    Learn more <ArrowRight className="w-3 h-3" />
                  </a>
                </div>

                {/* Innovation Card (Dark) */}
                <div className="flex-1 bg-[#1A1A1A] rounded-[12px] p-8 min-h-[300px] flex flex-col justify-between text-white border border-white/5">
                  <div className="text-[24px] font-light">?</div>
                  <div>
                    <p className="text-[10px] font-medium tracking-[0.1em] uppercase text-white/40 mb-3">New Innovation</p>
                    <p className="text-[14px] font-light text-white/70 leading-[1.5]">
                      Something extraordinary is in the works. A groundbreaking technology that will redefine experiential marketing.
                    </p>
                  </div>
                  <div className="text-[10px] font-bold tracking-[0.1em] text-[#FF7E33] mt-4 uppercase">
                    STAY TUNED
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Philosophy;