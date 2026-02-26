"use client";

import React, { useEffect, useRef } from "react";

// All particles share the #6E0CC3 purple palette.
// Motion animations are slow (45-70 s) so the torch drifts lazily.
// Each particle also runs its own CSS pulse (gd-torchPulse / gd-torchPulseSlow)
// defined in globals.css, which breathes up the size AND opacity together.
export default function GradientBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const interactiveRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const inter = interactiveRef.current;
    const container = containerRef.current;
    if (!inter || !container) return;

    // --- Smooth mouse-follow for the interactive torch ---
    let curX = 0;
    let curY = 0;
    let tgX = 0;
    let tgY = 0;
    let rafId: number;

    // --- Per-particle side-to-side traversal ---
    type Particle = {
      el: HTMLElement;
      size: number;  // % of container
      x: number;
      y: number;
      vx: number;
      vy: number;
      baseScale: number;
      scalePhase: number;
      scaleSpeed: number;
      opacityBase: number;
      opacityPhase: number;
      opacitySpeed: number;
    };

    const rand = (min: number, max: number) => Math.random() * (max - min) + min;

    const nodes = Array.from(
      container.querySelectorAll<HTMLElement>(".g1, .g2, .g3, .g4, .g5")
    );

    // Spawn a particle off-screen on a random edge, aimed roughly across.
    function spawnFromEdge(size: number): { x: number; y: number; vx: number; vy: number } {
      const edge = Math.floor(rand(0, 4)); // 0=left 1=right 2=top 3=bottom
      const speed = rand(0.06, 0.13);      // slow drift

      let x: number, y: number, angle: number;

      if (edge === 0) {
        // Enter from left → travel rightward ±30°
        x = -size;
        y = rand(-size / 2, 100 - size / 2);
        angle = rand(-Math.PI / 6, Math.PI / 6);
      } else if (edge === 1) {
        // Enter from right → travel leftward ±30°
        x = 100;
        y = rand(-size / 2, 100 - size / 2);
        angle = Math.PI + rand(-Math.PI / 6, Math.PI / 6);
      } else if (edge === 2) {
        // Enter from top → travel downward ±30°
        x = rand(-size / 2, 100 - size / 2);
        y = -size;
        angle = Math.PI / 2 + rand(-Math.PI / 6, Math.PI / 6);
      } else {
        // Enter from bottom → travel upward ±30°
        x = rand(-size / 2, 100 - size / 2);
        y = 100;
        angle = -Math.PI / 2 + rand(-Math.PI / 6, Math.PI / 6);
      }

      return { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed };
    }

    const particles: Particle[] = nodes.map((el) => {
      el.style.animation = "none";

      const size = rand(55, 100);
      el.style.width = `${size}%`;
      el.style.height = `${size}%`;

      const { x, y, vx, vy } = spawnFromEdge(size);

      el.style.left = `${x}%`;
      el.style.top = `${y}%`;

      return {
        el,
        size,
        x,
        y,
        vx,
        vy,
        baseScale: rand(0.9, 1.15),
        scalePhase: rand(0, Math.PI * 2),
        scaleSpeed: (2 * Math.PI) / rand(8, 18) / 60,
        opacityBase: rand(0.35, 0.65),
        opacityPhase: rand(0, Math.PI * 2),
        opacitySpeed: (2 * Math.PI) / rand(6, 14) / 60,
      };
    });

    function isOffScreen(p: Particle): boolean {
      return (
        p.x > 110 ||
        p.x < -p.size - 10 ||
        p.y > 110 ||
        p.y < -p.size - 10
      );
    }

    function updateParticles() {
      for (const p of particles) {
        // Tiny random steer each frame so path is never perfectly straight
        p.vx += rand(-0.002, 0.002);
        p.vy += rand(-0.002, 0.002);

        // Clamp so it stays slow
        const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (spd > 0.13) {
          p.vx = (p.vx / spd) * 0.13;
          p.vy = (p.vy / spd) * 0.13;
        }

        p.x += p.vx;
        p.y += p.vy;

        // Respawn from a new random edge once fully off-screen
        if (isOffScreen(p)) {
          const { x, y, vx, vy } = spawnFromEdge(p.size);
          p.x = x; p.y = y; p.vx = vx; p.vy = vy;
        }

        p.el.style.left = `${p.x}%`;
        p.el.style.top = `${p.y}%`;

        // Torch pulse: scale breathes 0.85 → 1.3
        p.scalePhase += p.scaleSpeed;
        const scale = p.baseScale + Math.sin(p.scalePhase) * 0.22;

        // Intensity pulse: opacity breathes ±0.28 around base
        p.opacityPhase += p.opacitySpeed;
        const opacity = Math.min(
          1,
          Math.max(0.15, p.opacityBase + Math.sin(p.opacityPhase) * 0.28)
        );

        p.el.style.transform = `scale(${scale.toFixed(3)})`;
        p.el.style.opacity = opacity.toFixed(3);
      }
    }

    // --- Animation loop ---
    function loop() {
      // Mouse-follow torch (smooth lag)
      curX += (tgX - curX) / 22;
      curY += (tgY - curY) / 22;
      if (inter) {
        inter.style.transform = `translate(${Math.round(curX)}px, ${Math.round(curY)}px)`;
      }

      updateParticles();
      rafId = requestAnimationFrame(loop);
    }

    function onMove(e: MouseEvent) {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      tgX = (e.clientX - rect.left - rect.width / 2) * 0.8;
      tgY = (e.clientY - rect.top - rect.height / 2) * 0.8;
    }

    window.addEventListener("mousemove", onMove);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={containerRef} className="gradient-bg">
      <div className="gradients-container">
        <div className="g1" aria-hidden />
        <div className="g2" aria-hidden />
        <div className="g3" aria-hidden />
        <div className="g4" aria-hidden />
        <div className="g5" aria-hidden />
        <div ref={interactiveRef} className="interactive" aria-hidden />
      </div>
    </div>
  );
}
