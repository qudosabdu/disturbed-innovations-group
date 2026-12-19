import { ImageResponse } from "next/og";

export const alt = "Disturbed Innovations Group (DIG) — Experiential Marketing & 3D Holographic Brand Activations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social share preview image (used by Google, LinkedIn, WhatsApp, X, etc.)
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #0b0b0b 0%, #1e1e1e 55%, #3a3a3a 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 8, opacity: 0.7 }}>DIG</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 300, lineHeight: 1.05 }}>Disturbed Innovations Group</div>
          <div style={{ fontSize: 34, marginTop: 24, opacity: 0.75, fontWeight: 300 }}>
            Experiential marketing · 3D holographic displays · Brand activations
          </div>
        </div>
        <div style={{ fontSize: 26, opacity: 0.6 }}>disturbedinnovationsgroup.com</div>
      </div>
    ),
    size
  );
}
