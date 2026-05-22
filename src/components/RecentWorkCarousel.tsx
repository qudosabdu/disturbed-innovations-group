"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Assets from "@/lib/assests";

const projects = [
  {
    id: 1,
    category: "HyperGram",
    title: "Dreamies · Train Station Activation",
    image:Assets.HypergramDreamies,
  },
  {
    id: 2,
    category: "Anamorphic DOOH",
    title: "Large-Format Sport Campaign",
    image: Assets.AnamorphicFootball, },
  {
    id: 3,
    category: "Experiential Installation",
    title: "Bayer Bepanthen · Interactive Activation",
    image: Assets.ExperientialWheel,
  },
  {
    id: 4,
    category: "HyperGram",
    title: "Capri Sun · 3D Holographic Campaign",
    image: Assets.CapriSun3DHolographicCampaign, },
  {
    id: 5,
    category: "Interactive Retail",
    title: "Gesture-Controlled Beauty Wall",
    image: Assets.CampaignStrategyRollout,
  },
  {
    id: 6,
    category: "Visual Effects",
    title: "Pepsi · Cinematic Brand Spot",
    image: Assets.ProductVisualisationRendering, },
  {
    id: 7,
    category: "Simulation & CGI",
    title: "Red Bull · Liquid Dynamics",
    image: 
    Assets.InteractiveWebExperiences,
 },
  {
    id: 8,
    category: "CGI World-Building",
    title: "Red Bull · F1 Environment",
    image: Assets.CGIWorldBuilding, },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function RecentWorkCarousel() {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(true);

  // AUTOPLAY
  useEffect(() => {
    const interval = setInterval(() => {
      handleSlideChange((current + 1) % projects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [current]);

  // FADE ANIMATION
  const handleSlideChange = (index) => {
    setFade(false);

    setTimeout(() => {
      setCurrent(index);
      setFade(true);
    }, 250);
  };

  const activeProject = projects[current];

  const pad = (num) => String(num).padStart(2, "0");

  return (
    <section
      style={{
        width: "100%",
        padding: "24px 16px",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      {/* TOP BAR */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "18px",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        {/* LEFT */}
        <span
          style={{
            fontSize: "13px",
            letterSpacing: "0.22em",
            color: "#6b6b6b",
            fontWeight: 500,
          }}
        >
          RECENT WORK
        </span>

        {/* RIGHT */}
        <span
          style={{
            fontSize: "13px",
            letterSpacing: "0.14em",
            color: "#6b6b6b",
            fontWeight: 500,
          }}
        >
          {pad(current + 1)} / {pad(projects.length)}
        </span>
      </div>

      {/* CAROUSEL */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "720px",
          borderRadius: "24px",
          overflow: "hidden",
          background: "#111",
        }}
        className="recent-carousel"
      >
        {/* IMAGE */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: fade ? 1 : 0,
            transition: "opacity 0.6s ease",
          }}
        >
          <Image
            src={activeProject.image}
            alt={activeProject.title}
            fill
            priority
            quality={90}
            sizes="100vw"
            style={{
              objectFit: "cover",
            }}
          />
        </div>

        {/* OVERLAY */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0.05) 100%)",
            zIndex: 1,
          }}
        />

        {/* CONTENT */}
        <div
          style={{
            position: "absolute",
            bottom: "38px",
            left: "38px",
            right: "38px",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <span
            style={{
              fontSize: "13px",
              letterSpacing: "0.24em",
              color: "rgba(255,255,255,0.75)",
              fontWeight: 500,
            }}
          >
            {activeProject.category}
          </span>

          <h2
            style={{
              margin: 0,
              color: "#fff",
              fontSize: "clamp(24px, 4vw, 18px)",
              fontWeight: 400,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              maxWidth: "700px",
            }}
          >
            {activeProject.title}
          </h2>
        </div>

        {/* DOTS */}
        <div
          style={{
            position: "absolute",
            bottom: "34px",
            right: "38px",
            zIndex: 2,
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => handleSlideChange(index)}
              style={{
                width: current === index ? "30px" : "8px",
                height: "8px",
                borderRadius: "999px",
                border: "none",
                cursor: "pointer",
                transition: "all 0.35s ease",
                background:
                  current === index
                    ? "#ffffff"
                    : "rgba(255,255,255,0.35)",
              }}
            />
          ))}
        </div>
      </div>

      {/* RESPONSIVE */}
      <style jsx>{`
        @media (max-width: 1024px) {
          .recent-carousel {
            height: 580px !important;
          }
        }

        @media (max-width: 768px) {
          .recent-carousel {
            height: 460px !important;
            border-radius: 20px !important;
          }
        }

        @media (max-width: 540px) {
          .recent-carousel {
            height: 380px !important;
            border-radius: 18px !important;
          }
        }
      `}</style>
    </section>
  );
}