import React from 'react';

const MarqueeBanner = () => {
  const marqueeItems = [
    "EXPERIENTIAL MARKETING INNOVATORS",
    "TRUSTED BY 200+ GLOBAL BRANDS",
    "HOLOGRAPHIC DISPLAY PIONEERS",
    // "AWARD-WINNING ACTIVATIONS"
  ];

  return (
    <section className="bg-[#0A0A0A] py-4 overflow-hidden border-y border-white/10">
      <div className="flex justify-center whitespace-nowrap items-center gap-8">
        {marqueeItems.map((item, index) => (
          <React.Fragment key={index}>
            <span 
              className="text-[#FFFFFF] text-[14px] font-medium tracking-[0.15em] uppercase leading-none"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {item}
            </span>
            {index < marqueeItems.length - 1 && (
              <span className="text-[#FFFFFF] text-[14px] font-medium tracking-[0.15em] uppercase leading-none">
                ★
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  );
};

export default MarqueeBanner;