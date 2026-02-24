"use client";

import React from "react";

const spotlights = [
  {
    // Top-right cyan
    color: "rgba(0, 210, 255, 0.55)",
    size: "55vw",
    animation: "spotlight-1",
    duration: "18s",
    delay: "0s",
  },
  {
    // Bottom-left deep blue
    color: "rgba(20, 80, 255, 0.5)",
    size: "60vw",
    animation: "spotlight-2",
    duration: "22s",
    delay: "-6s",
  },
  {
    // Center-right teal
    color: "rgba(0, 180, 200, 0.35)",
    size: "45vw",
    animation: "spotlight-3",
    duration: "26s",
    delay: "-11s",
  },
  {
    // Top-left blue
    color: "rgba(30, 60, 200, 0.45)",
    size: "50vw",
    animation: "spotlight-4",
    duration: "20s",
    delay: "-4s",
  },
  {
    // Bottom-right cyan accent
    color: "rgba(0, 230, 240, 0.3)",
    size: "40vw",
    animation: "spotlight-5",
    duration: "24s",
    delay: "-15s",
  },
];

export default function SpotlightBackground({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative w-full h-full bg-[#020608] overflow-hidden">

      {/* Spotlights */}
      {spotlights.map((s, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: s.size,
            height: s.size,
            background: `radial-gradient(circle, ${s.color} 0%, transparent 70%)`,
            animation: `${s.animation} ${s.duration} ease-in-out infinite`,
            animationDelay: s.delay,
            willChange: "transform, opacity, filter",
          }}
        />
      ))}

      {/* Subtle noise grain overlay for depth */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px 128px",
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>

      <style jsx global>{`
        /* Spotlight 1 — starts top-right, sweeps left then bottom */
        @keyframes spotlight-1 {
          0%   { transform: translate(72vw, -30vh) scale(0.9);  opacity: 0.7; filter: blur(80px) brightness(1.1); }
          20%  { transform: translate(55vw, -10vh) scale(1.15); opacity: 0.9; filter: blur(110px) brightness(1.3); }
          40%  { transform: translate(40vw,  15vh) scale(1.5);  opacity: 1;   filter: blur(160px) brightness(1.6); }
          55%  { transform: translate(60vw,  35vh) scale(1.3);  opacity: 0.9; filter: blur(130px) brightness(1.3); }
          75%  { transform: translate(80vw,  50vh) scale(1.0);  opacity: 0.7; filter: blur(90px)  brightness(1.0); }
          100% { transform: translate(72vw, -30vh) scale(0.9);  opacity: 0.7; filter: blur(80px)  brightness(1.1); }
        }

        /* Spotlight 2 — starts bottom-left, sweeps up and right */
        @keyframes spotlight-2 {
          0%   { transform: translate(-20vw, 70vh) scale(1.0);  opacity: 0.6; filter: blur(100px) brightness(1.0); }
          25%  { transform: translate(-5vw,  40vh) scale(1.3);  opacity: 0.8; filter: blur(140px) brightness(1.3); }
          45%  { transform: translate(15vw,  15vh) scale(1.7);  opacity: 1;   filter: blur(200px) brightness(1.7); }
          65%  { transform: translate(30vw,  35vh) scale(1.2);  opacity: 0.85; filter: blur(130px) brightness(1.2); }
          85%  { transform: translate(5vw,   60vh) scale(0.95); opacity: 0.65; filter: blur(90px)  brightness(0.95); }
          100% { transform: translate(-20vw, 70vh) scale(1.0);  opacity: 0.6; filter: blur(100px) brightness(1.0); }
        }

        /* Spotlight 3 — center roamer */
        @keyframes spotlight-3 {
          0%   { transform: translate(45vw,  10vh) scale(0.8);  opacity: 0.5; filter: blur(90px)  brightness(0.9); }
          30%  { transform: translate(65vw,  30vh) scale(1.2);  opacity: 0.8; filter: blur(140px) brightness(1.3); }
          50%  { transform: translate(50vw,  55vh) scale(1.5);  opacity: 1;   filter: blur(180px) brightness(1.5); }
          70%  { transform: translate(25vw,  40vh) scale(1.1);  opacity: 0.75; filter: blur(120px) brightness(1.1); }
          100% { transform: translate(45vw,  10vh) scale(0.8);  opacity: 0.5; filter: blur(90px)  brightness(0.9); }
        }

        /* Spotlight 4 — top-left drifter */
        @keyframes spotlight-4 {
          0%   { transform: translate(-15vw, -20vh) scale(0.85); opacity: 0.6; filter: blur(85px)  brightness(1.0); }
          20%  { transform: translate(5vw,   -5vh)  scale(1.1);  opacity: 0.8; filter: blur(120px) brightness(1.25); }
          45%  { transform: translate(20vw,  20vh)  scale(1.55); opacity: 1;   filter: blur(180px) brightness(1.55); }
          65%  { transform: translate(8vw,   45vh)  scale(1.1);  opacity: 0.8; filter: blur(120px) brightness(1.1); }
          85%  { transform: translate(-10vw, 30vh)  scale(0.9);  opacity: 0.65; filter: blur(90px) brightness(0.95); }
          100% { transform: translate(-15vw, -20vh) scale(0.85); opacity: 0.6; filter: blur(85px)  brightness(1.0); }
        }

        /* Spotlight 5 — bottom-right accent */
        @keyframes spotlight-5 {
          0%   { transform: translate(85vw, 75vh) scale(0.8);  opacity: 0.5; filter: blur(80px)  brightness(0.9); }
          30%  { transform: translate(70vw, 50vh) scale(1.1);  opacity: 0.75; filter: blur(120px) brightness(1.2); }
          50%  { transform: translate(55vw, 30vh) scale(1.45); opacity: 1;   filter: blur(170px) brightness(1.5); }
          70%  { transform: translate(75vw, 20vh) scale(1.1);  opacity: 0.8; filter: blur(120px) brightness(1.15); }
          100% { transform: translate(85vw, 75vh) scale(0.8);  opacity: 0.5; filter: blur(80px)  brightness(0.9); }
        }
      `}</style>
    </div>
  );
}