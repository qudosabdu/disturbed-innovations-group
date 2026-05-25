import Assets from "@/lib/assests";
import Image from "next/image";
import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

const galleryItems = [
  { id: 1, title: "Creative Concept Development", image: Assets.CreativeConceptDevelopment },
  { id: 2, title: "Storyboarding & Visual Planning", image: Assets.StoryboardingVisualPlanning },
  { id: 3, title: "3D Modelling & Asset Development", image: Assets.ModellingAssetDevelopment },
  { id: 4, title: "CGI & World Building", image: Assets.CGIWorldBuilding },
  { id: 5, title: "Product Visualisation", image: Assets.MotionGraphicsAnimation },
  { id: 6, title: "Character Animation", image: Assets.VisualEffectsCompositing },
  { id: 7, title: "Motion Design", image: Assets.BrandIdentityDesignSystems },
  { id: 8, title: "3D Animation", image: Assets.VideoProductionDirection },
  { id: 9, title: "Visual Effects", image: Assets.ProductVisualisationRendering },
  { id: 10, title: "Compositing", image: Assets.ImmersiveARVRExperiences },
  { id: 11, title: "Lighting & Look Development", image: Assets.SoundDesignAudioMixing },
  { id: 12, title: "Simulation & Particle Systems", image: Assets.InteractiveWebExperiences },
  { id: 13, title: "Environment Design", image: Assets.PhotographyRetouching },
  { id: 14, title: "Rendering & Optimisation", image: Assets.SocialMediaContentCreation },
  { id: 15, title: "Spatial Content Adaptation", image: Assets.CampaignStrategyRollout },
  { id: 16, title: "Multi-Format Content Delivery ", image: Assets.PostProductionColourGrading },
];

const pad = (n: number): string => String(n).padStart(2, "0");

interface GalleryItem {
  id: number;
  title: string;
  image: string;
}

interface CardProps {
  item: GalleryItem;
  isLarge: boolean;
  total: number;
  hovered: number | null;
  setHovered: (id: number | null) => void;
}

function GalleryCard({ item, isLarge, total, hovered, setHovered }: CardProps) {
  const isHov = hovered === item.id;

  return (
    <div
      style={{
        // Large ~60%, Small ~40% — closer ratio, large slightly trimmed
        flex: isLarge ? "3 0 0" : "2 0 0",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        background: "#111",
        minHeight: 0,
        borderRadius: "8px",
      }}
      onMouseEnter={() => setHovered(item.id)}
      onMouseLeave={() => setHovered(null)}
    >
      {/* Next.js Image with fill — covers 100% of parent */}
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="(max-width: 768px) 100vw, 60vw"
        style={{
          objectFit: "cover",
          transition: "transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)",
          transform: isHov ? "scale(1.06)" : "scale(1)",
        }}
      />

      {/* Bottom gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0) 100%)",
          zIndex: 1,
        }}
      />

      {/* Hover top-right glow */}
      {isHov && (
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "55%",
            height: "45%",
            background:
              "radial-gradient(ellipse at top right, rgba(255,255,255,0.07) 0%, transparent 70%)",
            zIndex: 2,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Counter + Title */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "18px 20px",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          gap: "5px",
        }}
      >
        <span
          style={{
            fontSize: "11px",
            fontWeight: 500,
            letterSpacing: "0.1em",
            color: "rgba(255,255,255,0.85)",
            lineHeight: 1,
          }}
        >
          {pad(item.id)}{" "}
          <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: 400 }}>
            / {pad(total)}
          </span>
        </span>
        <h3
          style={{
            margin: 0,
            fontSize: "clamp(14px, 1.3vw, 18px)", // SAME for all cards
            fontWeight: 400,
            color: "#fff",
            letterSpacing: "-0.015em",
            lineHeight: 1.25,
          }}
        >
          {item.title}
        </h3>

      </div>

      {/* Hover border */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          border: "1.5px solid rgba(255,255,255,0.18)",
          zIndex: 4,
          pointerEvents: "none",
          opacity: isHov ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      />
    </div>
  );
}

export default function ProductionGallery() {
  const [hovered, setHovered] = useState<number | null>(null);
  const isMobile = useIsMobile();

  // Chunk into pairs of 2 on desktop, 1 per row on mobile
  const rows: GalleryItem[][] = [];
  const itemsPerRow = isMobile ? 1 : 2;
  for (let i = 0; i < galleryItems.length; i += itemsPerRow) {
    rows.push(galleryItems.slice(i, i + itemsPerRow));
  }

  return (
    <div style={{ minHeight: "100vh", fontFamily: "'DM Sans','Helvetica Neue',sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {rows.map((pair, rowIdx) => {
          // Row 0,2,4,6 → large on LEFT  (colIdx 0 = large)
          // Row 1,3,5,7 → large on RIGHT (colIdx 1 = large)
          // On mobile: all cards are equal size
          const largeOnLeft = rowIdx % 2 === 0;

          return (
            <div
              key={rowIdx}
              style={{ display: "flex", height: isMobile ? "200px" : "260px", gap: "8px" }}
            >
              {pair.map((item, colIdx) => {
                // On mobile, all cards are equal size; on desktop, alternate large/small
                const isLarge = isMobile ? false : (largeOnLeft ? colIdx === 1 : colIdx === 0);
                return (
                  <GalleryCard
                    key={item.id}
                    item={item}
                    isLarge={isLarge}
                    total={galleryItems.length}
                    hovered={hovered}
                    setHovered={setHovered}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}