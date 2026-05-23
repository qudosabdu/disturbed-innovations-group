"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Assets from "@/lib/assests";

const projects = [
  {
    id: 1,
    category: "HyperGram",
    title: "Dreamies · Train Station Activation",
    image: Assets.HypergramDreamies,
  },
  {
    id: 2,
    category: "Anamorphic DOOH",
    title: "Large-Format Sport Campaign",
    image: Assets.AnamorphicFootball,
  },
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
    image: Assets.CapriSun3DHolographicCampaign,
  },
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
    image: Assets.ProductVisualisationRendering,
  },
  {
    id: 7,
    category: "Simulation & CGI",
    title: "Red Bull · Liquid Dynamics",
    image: Assets.InteractiveWebExperiences,
  },
  {
    id: 8,
    category: "CGI World-Building",
    title: "Red Bull · F1 Environment",
    image: Assets.CGIWorldBuilding,
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function RecentWorkCarousel() {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      handleSlideChange((current + 1) % projects.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [current]);

  const handleSlideChange = (index: number) => {
    setFade(false);
    setTimeout(() => {
      setCurrent(index);
      setFade(true);
    }, 400);
  };

  const activeProject = projects[current];

  return (
    <section className="rw-section">
      {/* ── TOP BAR ── */}
      <div className="rw-topbar">
        <span className="rw-label">RECENT WORK</span>
        <span className="rw-label">
          {pad(current + 1)} / {pad(projects.length)}
        </span>
      </div>

      {/* ── CAROUSEL ── */}
      <div className="rw-carousel">
        {/* IMAGE */}
        <div className={`rw-image ${fade ? "visible" : "hidden"}`}>
          <Image
            src={activeProject.image}
            alt={activeProject.title}
            fill
            priority
            quality={90}
            sizes="(max-width: 600px) 100vw, (max-width: 1024px) 90vw, 820px"
            style={{ objectFit: "cover" }}
          />
        </div>

        {/* GRADIENT */}
        <div className="rw-gradient" />

        {/* BOTTOM CONTENT */}
        <div className={`rw-content ${fade ? "visible" : "hidden"}`}>
          <span className="rw-category">{activeProject.category}</span>
          <h2 className="rw-title">{activeProject.title}</h2>
        </div>

        {/* DOTS */}
        <div className="rw-dots">
          {projects.map((_, i) => (
            <button
              key={i}
              onClick={() => handleSlideChange(i)}
              aria-label={`Slide ${i + 1}`}
              className={`rw-dot ${current === i ? "active" : ""}`}
            />
          ))}
        </div>
      </div>

      {/* ── STYLES ── */}
      <style jsx>{`
        /* SECTION */
        .rw-section {
          width: 100%;
          max-width: 980px;
          margin: 0 auto;
          padding: 20px 16px 40px;
          font-family: 'DM Sans', sans-serif;
          box-sizing: border-box;
        }

        /* TOP BAR */
        .rw-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
        }

        .rw-label {
          font-size: 11px;
          letter-spacing: 0.2em;
          color: #888;
          font-weight: 500;
          text-transform: uppercase;
        }

        /* CAROUSEL WRAPPER — aspect-ratio keeps image proportional */
        .rw-carousel {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          border-radius: clamp(14px, 2.5vw, 24px);
          overflow: hidden;
          background: #0d0d0d;
        }

        /* IMAGE LAYER */
        .rw-image {
          position: absolute;
          inset: 0;
          transition: opacity 0.45s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .rw-image.visible { opacity: 1; }
        .rw-image.hidden  { opacity: 0; }

        /* GRADIENT OVERLAY */
        .rw-gradient {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0, 0, 0, 0.82) 0%,
            rgba(0, 0, 0, 0.10) 50%,
            rgba(0, 0, 0, 0.00) 100%
          );
          z-index: 1;
        }

        /* BOTTOM CONTENT */
        .rw-content {
          position: absolute;
          bottom: clamp(16px, 5%, 36px);
          left: clamp(16px, 5%, 36px);
          right: clamp(80px, 18%, 150px);
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: opacity 0.45s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .rw-content.visible { opacity: 1; }
        .rw-content.hidden  { opacity: 0; }

        .rw-category {
          font-size: clamp(9px, 1.2vw, 12px);
          letter-spacing: 0.22em;
          color: rgba(255, 255, 255, 0.70);
          font-weight: 500;
          text-transform: uppercase;
        }

        .rw-title {
          margin: 0;
          color: #ffffff;
          font-size: clamp(16px, 3vw, 28px);
          font-weight: 400;
          letter-spacing: -0.02em;
          line-height: 1.15;
        }

        /* DOTS */
        .rw-dots {
          position: absolute;
          bottom: clamp(16px, 5%, 36px);
          right: clamp(16px, 4%, 32px);
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .rw-dot {
          height: 7px;
          width: 7px;
          padding: 0;
          border: none;
          border-radius: 999px;
          cursor: pointer;
          background: rgba(255, 255, 255, 0.35);
          transition: width 0.35s ease, background 0.35s ease;
        }

        .rw-dot.active {
          width: 26px;
          background: #ffffff;
        }

        /* MOBILE */
        @media (max-width: 480px) {
          .rw-section {
            padding: 16px 12px 32px;
          }
        }
      `}</style>
    </section>
  );
}