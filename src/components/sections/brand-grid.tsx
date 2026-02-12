import React from 'react';
import Image from 'next/image';

const brands = [
  { name: 'WWE', logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/icons/logo-wwe-DhqJTgGP-1.png' },
  { name: 'Red Bull', logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/icons/logo-redbull-8QbYLCm3-2.png' },
  { name: 'Samsung', logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/logo-samsung-CzHOTGn8-7.png' },
  { name: 'Vodafone', logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/icons/logo-vodafone-COq97h0_-3.png' },
  { name: 'Hot Wheels', logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/logo-hotwheels-DjiagVpG-8.png' },
  { name: 'Burger King', logo: 'data:image/svg+xml,%3csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%2024%2024\'%20fill=\'%2371717A\'%3e%3cpath%20d=\'M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10,10-4.48,10-10S17.52,2,12,2z%20M12,20c-4.41,0-8-3.59-8-8s3.59-8,8-8s8,3.59,8,8S16.41,20,12,20z\'/%3e%3c/svg%3e' }, // Placeholder for Burger King
  { name: 'Bayer', logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/logo-bayer-Dr4YdAw6-9.png' },
  { name: 'Warner Bros', logo: 'data:image/svg+xml,%3csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%2024%2024\'%20fill=\'%2371717A\'%3e%3cpath%20d=\'M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z\'/%3e%3c/svg%3e' },
  { name: 'Unilever', logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/svgs/logo-unilever-Dz2K7iGR-2.svg' },
  { name: 'Google', logo: 'data:image/svg+xml,%3csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%2024%2024\'%20fill=\'%2371717A\'%3e%3cpath%20d=\'M12.5,11h9.1c.1,0.5.2,1.2.2,2.1c0,5.5-3.7,9.4-9.3,9.4c-5.4,0-9.7-4.3-9.7-9.7c0-5.4,4.3-9.7,9.7-9.7c2.6,0,4.8,1,6.5,2.6l-2.7,2.7c-0.8-0.7-1.9-1.4-3.8-1.4c-3.3,0-5.9,2.7-5.9,5.9c0,3.2,2.7,5.9,5.9,5.9c3.8,0,5.2-2.7,5.4-4.1H12.5V11z\'/%3e%3c/svg%3e' },
  { name: 'Pepsi', logo: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/617f6800-98b2-4d3e-a483-f66f181cdc1a-disrubedmedia3-lovable-app/assets/images/logo-pepsi-COvJ5Q71-10.png' },
  { name: 'Visa', logo: 'data:image/svg+xml,%3csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%2024%2024\'%20fill=\'%2371717A\'%3e%3cpath%20d=\'M10,15h2l1-6H11L10,15z%20M17.5,9c-0.4,0-0.7,0.2-0.9,0.5L14,15h2l0.4-1.2h2.2L18.8,15h1.8L19,9H17.5z%20M16.8,12.5l0.7-2.1l0.4,2.1H16.8z\'/%3e%3c/svg%3e' },
  { name: 'Colgate', logo: 'data:image/svg+xml,%3csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%2024%2024\'%20fill=\'%2371717A\'%3e%3cpath%20d=\'M2,12c0,5.5,4.5,10,10,10s10-4.5,10-10S17.5,2,12,2S2,6.5,2,12z\'/%3e%3c/svg%3e' },
  { name: 'Nestle', logo: 'data:image/svg+xml,%3csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%2024%2024\'%20fill=\'%2371717A\'%3e%3cpath%20d=\'M12,2L2,7l10,5l10-5L12,2z%20M2,17l10,5l10-5v-3.5L12,13.5L2,8.5V17z\'/%3e%3c/svg%3e' },
  { name: 'PSG', logo: 'data:image/svg+xml,%3csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%2024%2024\'%20fill=\'%2371717A\'%3e%3ccircle%20cx=\'12\'%20cy=\'12\'%20r=\'10\'/%3e%3c/svg%3e' },
  { name: 'Audi', logo: 'data:image/svg+xml,%3csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%2064%2024\'%20fill=\'none\'%20stroke=\'%2371717A\'%20stroke-width=\'2\'%3e%3ccircle%20cx=\'12\'%20cy=\'12\'%20r=\'10\'/%3e%3ccircle%20cx=\'25\'%20cy=\'12\'%20r=\'10\'/%3e%3ccircle%20cx=\'38\'%20cy=\'12\'%20r=\'10\'/%3e%3ccircle%20cx=\'51\'%20cy=\'12\'%20r=\'10\'/%3e%3c/svg%3e' },
  { name: 'Universal', logo: 'data:image/svg+xml,%3csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%2024%2024\'%20fill=\'%2371717A\'%3e%3ccircle%20cx=\'12\'%20cy=\'12\'%20r=\'10\'/%3e%3cpath%20d=\'M12,2L2,12l10,10l10-10L12,2z\'/%3e%3c/svg%3e' },
  { name: 'Disney', logo: 'data:image/svg+xml,%3csvg%20xmlns=\'http://www.w3.org/2000/svg\'%20viewBox=\'0%200%2024%2024\'%20fill=\'%2371717A\'%3e%3cpath%20d=\'M12,2c-5.5,0-10,4.5-10,10s4.5,10,10,10s10-4.5,10-10S17.5,2,12,2z\'/%3e%3c/svg%3e' },
];

const BrandGrid = () => {
  return (
    <section className="py-[100px] md:py-[140px] px-6 md:px-12 relative overflow-hidden bg-white">
      {/* Subtle Gradient Background Effect */}
      <div 
        className="absolute inset-x-0 bottom-0 h-[400px] pointer-events-none opacity-40 z-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(168, 168, 255, 0.15) 0%, rgba(255, 255, 255, 0) 70%)',
          transform: 'translateY(50%)'
        }}
      />

      <div className="max-w-[1280px] mx-auto relative z-10">
        <div className="mb-16 md:mb-20 text-center">
          <h2 
            className="text-foreground font-light tracking-[-0.01em]"
            style={{ 
              fontSize: 'clamp(32px, 4vw, 44px)', 
              lineHeight: '1.2' 
            }}
          >
            We work with <span className="font-bold">200+ brands</span> across the world, including:
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-12 md:gap-y-16 items-center justify-items-center">
          {brands.map((brand, index) => (
            <div 
              key={`${brand.name}-${index}`}
              className="group relative flex items-center justify-center w-full h-16 md:h-20 transition-all duration-500 ease-in-out hover:scale-110"
            >
              <div className="relative w-full h-full flex items-center justify-center p-2">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  width={140}
                  height={60}
                  className="w-auto max-w-[100px] md:max-w-[120px] max-h-[40px] md:max-h-[50px] object-contain transition-all duration-500 grayscale group-hover:grayscale-0 group-hover:brightness-100 opacity-60 group-hover:opacity-100"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 md:mt-24">
          <a 
            href="/clients" 
            className="group inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-foreground transition-all duration-300 link-animated"
          >
            Our clients
            <svg 
              width="14" 
              height="14" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default BrandGrid;