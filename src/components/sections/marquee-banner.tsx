import React from 'react';

const MarqueeBanner = () => {
  const marqueeItems = [
    "EXPERIENTIAL MARKETING INNOVATORS",
    "TRUSTED BY 200+ GLOBAL BRANDS",
    "HOLOGRAPHIC DISPLAY PIONEERS",
    "AWARD-WINNING ACTIVATIONS"
  ];

  // We duplicate the items to ensure a seamless continuous loop
  const displayItems = [...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <section className="bg-[#0A0A0A] py-4 overflow-hidden border-y border-white/10">
      <div className="flex animate-marquee whitespace-nowrap items-center">
        {displayItems.map((item, index) => (
          <React.Fragment key={index}>
            <span 
              className="mx-8 text-[#FFFFFF] text-[14px] font-medium tracking-[0.15em] uppercase leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {item}
            </span>
            <span className="mx-8 text-[#FFFFFF] text-[14px] font-medium tracking-[0.15em] uppercase leading-none">
              ★
            </span>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default MarqueeBanner;