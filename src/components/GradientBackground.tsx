"use client";

import React, { useEffect, useRef } from "react";

export default function GradientBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const interactiveRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const inter = interactiveRef.current;
    const container = containerRef.current;
    if (!inter || !container) return;

    let curX = 0;
    let curY = 0;
    let tgX = 0;
    let tgY = 0;

    function move() {
      curX += (tgX - curX) / 20;
      curY += (tgY - curY) / 20;
      inter.style.transform = `translate(${Math.round(curX)}px, ${Math.round(curY)}px)`;
      requestAnimationFrame(move);
    }

    function onMove(e: MouseEvent) {
      const rect = container.getBoundingClientRect();
      tgX = e.clientX - rect.left - rect.width / 2; // center-based movement
      tgY = e.clientY - rect.top - rect.height / 2;
      // offset so the interactive gradient sits under cursor nicely
      tgX = tgX * 0.8;
      tgY = tgY * 0.8;
    }

    window.addEventListener("mousemove", onMove);
    move();

    return () => {
      window.removeEventListener("mousemove", onMove);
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
