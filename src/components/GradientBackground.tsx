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

    // randomize particle positions / sizes / animations so they appear from any side
    const nodes = Array.from(container.querySelectorAll<HTMLElement>('.g1, .g2, .g3, .g4, .g5'));
    const rand = (min: number, max: number) => Math.random() * (max - min) + min;
    const choices = ['gd-moveInCircle', 'gd-moveVertical', 'gd-moveHorizontal'];

    nodes.forEach((el) => {
      const sizePct = Math.round(rand(30, 140));
      el.style.width = `${sizePct}%`;
      el.style.height = `${sizePct}%`;

      // place randomly around and possibly offscreen so movement comes from any side
      const top = rand(-50, 120);
      const left = rand(-50, 120);
      el.style.top = `${top}%`;
      el.style.left = `${left}%`;

      // random transform origin to vary circular motion centers
      const originX = Math.round(rand(-800, 800));
      const originY = Math.round(rand(-400, 400));
      el.style.transformOrigin = `${originX}px ${originY}px`;

      // random animation selection/duration/delay/direction
      const name = choices[Math.floor(rand(0, choices.length))];
      const dur = `${Math.round(rand(15, 60))}s`;
      const delay = `${rand(0, 8).toFixed(2)}s`;
      const timing = Math.random() > 0.5 ? 'linear' : 'ease-in-out';
      const direction = Math.random() > 0.5 ? 'reverse' : 'normal';
      el.style.animation = `${name} ${dur} ${timing} ${delay} ${direction} infinite`;

      el.style.opacity = `${rand(0.4, 1).toFixed(2)}`;
    });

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
