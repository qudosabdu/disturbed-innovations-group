import React from 'react';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Assets from '@/lib/assests';

const BrandServicesSection = () => {
  const serviceCards = [
    {
      logo: Assets.HyperGram,
      title: "Holographic Displays",
      description: "Learn More",
      link: "/hypergram",
      theme: "light",
    },
    {
      logo: Assets.HyperTouch,
      title: "AR Experiences",
      description: "Learn More",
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
            <div className="grid grid-cols-2 gap-5">
              {/* Hypergram Card */}
              <div className="relative bg-white border border-black/5 rounded-[12px] p-8 min-h-[300px] flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 overflow-hidden" style={{ backgroundImage: `url(${Assets.Hyper1.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 z-0" style={{ background: 'linear-gradient(180deg, rgba(20, 20, 20, 0) 3.11%, #141414 88.76%)' }}></div>
                <div className="relative z-10 flex flex-col justify-end h-full">
                  <div className="h-6 mb-6 relative">
                    <Image
                      src={Assets.HyperGram}
                      alt="Hypergram"
                      width={180}
                      height={32}
                      className="object-contain"
                    />
                  </div>
                  <a href="/hypergram" className="text-[12px] font-medium text-white flex items-center gap-1 hover:underline">
                    Learn more <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Hypertouch Card */}
              <div className="relative bg-white border border-black/5 rounded-[12px] p-8 min-h-[300px] flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 overflow-hidden" style={{ backgroundImage: `url(${Assets.Hyper2.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 z-0" style={{ background: 'linear-gradient(180deg, rgba(20, 20, 20, 0) 3.11%, #141414 88.76%)' }}></div>
                <div className="relative z-10 flex flex-col justify-end h-full">
                  <div className="h-6 mb-6 relative">
                    <Image
                      src={Assets.HyperTouch}
                      alt="Hypertouch"
                      width={180}
                      height={32}
                      className="object-contain"
                    />
                  </div>
                  <a href="/hypertouch" className="text-[12px] font-medium text-white flex items-center gap-1 hover:underline">
                    Learn more <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Innovation Card (Dark) */}
              <div className="col-span-2 relative bg-[#1A1A1A] rounded-[12px] p-8 min-h-[300px] flex flex-col justify-between text-white border border-white/5 overflow-hidden" style={{ backgroundImage: `url(${Assets.Hyper3.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 z-0" style={{ background: 'linear-gradient(180deg, rgba(20, 20, 20, 0) 3.11%, #141414 88.76%)' }}></div>
                <div className="relative z-10 flex flex-col justify-end h-full">
                  <p className="text-[10px] font-medium tracking-[0.1em] uppercase text-white mb-3">New Activation</p>
                  <div className="text-[12px] font-medium text-white flex items-center gap-1">
                    Stay Tuned <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandServicesSection;