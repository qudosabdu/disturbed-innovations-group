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
    <section className="bg-white py-12 md:py-24 px-6 md:px-12 overflow-hidden relative">
      {/* Overlay from Top Right */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at top right, rgba(110, 12, 195, 0.2) 0%, transparent 40%)'
        }}
      />
      {/* Overlay from Bottom Left */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at bottom left, rgba(110, 12, 195, 0.2) 0%, transparent 40%)'
        }}
      />
      <div className="max-w-[1280px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-24">
          {/* Left Content */}
          <div className="w-full lg:w-1/2">
          <p className="text-[13px] font-light text-[#737373] leading-[28px] mt-2 max-w-150 mx-auto">
              The Home of Hypergram and Hypertouch
            </p>
            <h2 className="text-3xl md:text-4xl font-normal leading-tight text-[#141414CC]/80 tracking-[-0.02em] mb-8">
              We design brands that utilize holographic displays, augmented reality experiences, and experiential marketing.
            </h2>
            <p className="text-[16px] font-light text-[#71717A] leading-[1.6] mb-10 max-w-[500px]">
              We design and deliver end-to-end brand experiences by aligning strategy, creativity, and technology into one cohesive system. By combining deep audience insight, clear brand positioning, and cutting-edge digital solutions, we create experiences that are not only visually compelling but strategically effective. Every touchpoint is thoughtfully crafted to engage, resonate, and leave a lasting impression turning interactions into meaningful, memorable moments that drive long-term brand value.
            </p>
          </div>

          {/* Right Cards */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-2 gap-6 relative">
              {/* Hypergram Card */}
              <div className="relative bg-white border border-black/5 rounded-[10px] p-8 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 overflow-hidden" style={{ backgroundImage: `url(${Assets.Hyper1.src})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '266px', height: '244px' }}>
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
              <div className="relative bg-white border border-black/5 rounded-[10px] p-8 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 overflow-hidden" style={{ backgroundImage: `url(${Assets.Hyper2.src})`, backgroundSize: 'cover', backgroundPosition: 'center', width: '266px', height: '244px' }}>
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
              <div className="col-span-2 bg-[#1A1A1A] rounded-[10px] p-8 flex flex-col justify-between text-white border border-white/5 overflow-hidden" style={{ backgroundImage: `url(${Assets.Hyper3.src})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'absolute', top: '262.93px', width: '552px', height: '174px' }}>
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