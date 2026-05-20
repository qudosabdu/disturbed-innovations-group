"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Assets from "@/lib/assests";

const projects = [
  {
    id: 1,
    category: "INTERACTIVE RETAIL",
    title: "Gesture-Controlled Beauty Wall",
    image:Assets.HypergramDreamies,
  },
  {
    id: 2,
    category: "DIGITAL EXPERIENCE",
    title: "Immersive Projection Mapping",
    image: Assets.AnamorphicFootball, },
  {
    id: 3,
    category: "LIVE VISUALS",
    title: "Anamorphic LED Installation",
    image: Assets.ExperientialWheel,
  },
  {
    id: 4,
    category: "AR ACTIVATION",
    title: "Retail AR Product Experience",
    image: Assets.CapriSun3DHolographicCampaign, },
  {
    id: 5,
    category: "EXPERIENTIAL",
    title: "Interactive Fashion Installation",
    image: Assets.CampaignStrategyRollout,
  },
  {
    id: 6,
    category: "MULTI SCREEN",
    title: "Realtime Motion Environment",
    image: Assets.ProductVisualisationRendering, },
  {
    id: 7,
    category: "RETAIL MEDIA",
    title: "Luxury Beauty Experience",
    image: 
    Assets.InteractiveWebExperiences,
 },
  {
    id: 8,
    category: "SOCIAL CONTENT",
    title: "Digital Product Showcase",
    image: Assets.CGIWorldBuilding, },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function RecentWorkCarousel() {
  const [current, setCurrent] = useState(4);

  // autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % projects.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const activeProject = projects[current];

  return (
    <section
      style={{
        width: "100%",
        // background: "#f3f3f3",
        padding: "24px",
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
          paddingInline: "4px",
        }}
      >
        {/* LEFT */}
        <span
          style={{
            fontSize: "14px",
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
            fontSize: "14px",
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
      >
        {/* IMAGE */}
        <Image
          src={activeProject.image}
          alt={activeProject.title}
          fill
          priority
          quality={85}
          sizes="100vw"
          style={{
            objectFit: "cover",
            transition: "all 0.7s ease",
          }}
        />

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
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <span
            style={{
              fontSize: "14px",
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
              fontSize: "clamp(28px, 3vw, 28px)",
              fontWeight: 500,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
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
              onClick={() => setCurrent(index)}
              style={{
                width: current === index ? "28px" : "8px",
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
    </section>
  );
}