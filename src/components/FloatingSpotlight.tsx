"use client";

import React from 'react';

interface FloatingSpotlightProps {
  color1?: string;
  color2?: string;
  duration1?: number;
  duration2?: number;
  size1?: number;
  size2?: number;
  blur?: number;
}

const FloatingSpotlight = ({
  color1 = '#00D9FF',
  color2 = '#00D9FF99',
  duration1 = 45,
  duration2 = 50,
  size1 = 400,
  size2 = 450,
  blur = 40
}: FloatingSpotlightProps) => {
  return (
    <>
      {/* Spotlight 1 */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: `${size1}px`,
          height: `${size1}px`,
          background: `radial-gradient(circle, ${color1} 0%, ${color1}80 35%, transparent 70%)`,
          filter: `blur(${blur}px)`,
          zIndex: 0,
          animation: `moveSpotlight1 ${duration1}s ease-in-out infinite`
        }}
      />

      {/* Spotlight 2 */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: `${size2}px`,
          height: `${size2}px`,
          background: `radial-gradient(circle, ${color2} 0%, #6E0CC366 40%, transparent 75%)`,
          filter: `blur(${blur + 10}px)`,
          zIndex: 0,
          animation: `moveSpotlight2 ${duration2}s ease-in-out infinite`
        }}
      />

      <style>{`
        @keyframes moveSpotlight1 {
          0% {
            left: 5%;
            top: 10%;
            opacity: 0.3;
            border-radius: 65% 35% 40% 60% / 60% 45% 55% 40%;
            transform: scale(0.6);
          }
          12% {
            left: 15%;
            top: 35%;
            opacity: 0.45;
            border-radius: 30% 70% 70% 30% / 65% 30% 70% 35%;
            transform: scale(0.75);
          }
          25% {
            left: 35%;
            top: 28%;
            opacity: 0.6;
            border-radius: 50% 50% 65% 35% / 35% 65% 50% 50%;
            transform: scale(0.85);
          }
          38% {
            left: 50%;
            top: 45%;
            opacity: 0.95;
            border-radius: 40% 60% 50% 50% / 55% 40% 60% 45%;
            transform: scale(1.2);
          }
          50% {
            left: 65%;
            top: 55%;
            opacity: 0.98;
            border-radius: 60% 40% 40% 60% / 45% 55% 45% 55%;
            transform: scale(1.25);
          }
          62% {
            left: 75%;
            top: 72%;
            opacity: 0.75;
            border-radius: 70% 30% 50% 50% / 50% 50% 30% 70%;
            transform: scale(0.9);
          }
          75% {
            left: 45%;
            top: 80%;
            opacity: 0.55;
            border-radius: 35% 65% 65% 35% / 70% 35% 65% 30%;
            transform: scale(0.8);
          }
          88% {
            left: 20%;
            top: 45%;
            opacity: 0.4;
            border-radius: 55% 45% 30% 70% / 30% 70% 35% 65%;
            transform: scale(0.7);
          }
          100% {
            left: 5%;
            top: 10%;
            opacity: 0.3;
            border-radius: 65% 35% 40% 60% / 60% 45% 55% 40%;
            transform: scale(0.6);
          }
        }
        
        @keyframes moveSpotlight2 {
          0% {
            right: 8%;
            top: 75%;
            opacity: 0.25;
            border-radius: 50% 50% 50% 50% / 50% 50% 50% 50%;
            transform: scale(0.65);
          }
          11% {
            right: 25%;
            top: 60%;
            opacity: 0.5;
            border-radius: 65% 35% 30% 70% / 30% 70% 65% 35%;
            transform: scale(0.8);
          }
          22% {
            right: 45%;
            top: 35%;
            opacity: 0.75;
            border-radius: 40% 60% 60% 40% / 60% 40% 60% 40%;
            transform: scale(0.95);
          }
          33% {
            right: 58%;
            top: 48%;
            opacity: 0.92;
            border-radius: 55% 45% 50% 50% / 50% 50% 45% 55%;
            transform: scale(1.15);
          }
          44% {
            right: 40%;
            top: 40%;
            opacity: 0.96;
            border-radius: 45% 55% 55% 45% / 55% 45% 55% 45%;
            transform: scale(1.2);
          }
          55% {
            right: 55%;
            top: 65%;
            opacity: 0.8;
            border-radius: 70% 30% 40% 60% / 60% 50% 50% 40%;
            transform: scale(0.92);
          }
          66% {
            right: 72%;
            top: 30%;
            opacity: 0.58;
            border-radius: 30% 70% 70% 30% / 40% 60% 40% 60%;
            transform: scale(0.78);
          }
          77% {
            right: 20%;
            top: 70%;
            opacity: 0.42;
            border-radius: 60% 40% 35% 65% / 65% 35% 60% 40%;
            transform: scale(0.72);
          }
          88% {
            right: 35%;
            top: 50%;
            opacity: 0.35;
            border-radius: 50% 50% 60% 40% / 40% 60% 50% 50%;
            transform: scale(0.68);
          }
          100% {
            right: 8%;
            top: 75%;
            opacity: 0.25;
            border-radius: 50% 50% 50% 50% / 50% 50% 50% 50%;
            transform: scale(0.65);
          }
        }
      `}</style>
    </>
  );
};

export default FloatingSpotlight;
