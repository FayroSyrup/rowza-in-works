"use client";

import { useEffect, useRef } from "react";

// Mostly lavender, with some pink, blue and sunny yellow dots
const COLORS = ["#4b2a6b", "#4b2a6b", "#6c468a", "#6c468a", "#9b7bb6", "#c27bbd", "#e58fb8", "#6f9be8", "#f0b429"];

type Particle = { x: number; y: number; tx: number; ty: number; vx: number; vy: number; c: string };

export default function ParticleName({ text }: { text: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = wrap.current;
    const cv = canvas.current;
    if (!host || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const RADIUS = 70;
    const mouse = { x: -9999, y: -9999 };
    let particles: Particle[] = [];
    let w = 0;
    let h = 0;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      let last = "";
      for (const p of particles) {
        if (p.c !== last) {
          ctx.fillStyle = p.c;
          last = p.c;
        }
        ctx.fillRect(p.x, p.y, 2, 2);
      }
    };

    // Particles fly to their spot, and run away from the pointer
    const tick = () => {
      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < RADIUS * RADIUS) {
          const d = Math.sqrt(d2) || 1;
          const f = (RADIUS - d) / RADIUS;
          p.vx += (dx / d) * f * 4;
          p.vy += (dy / d) * f * 4;
        }
        p.vx += (p.tx - p.x) * 0.035;
        p.vy += (p.ty - p.y) * 0.035;
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;

      // Wide screens: one line. Medium: two lines. Phones: one word per line
      const words = text.split(" ");
      let lines: string[];
      if (w >= 900) lines = [text];
      else if (w >= 560) lines = [words.slice(0, 2).join(" "), words.slice(2).join(" ")];
      else lines = words;
      h = Math.round(w >= 900 ? w * 0.13 : w >= 560 ? w * 0.3 : w * 0.78);

      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Write the text on a hidden canvas, then turn its pixels into particles
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d");
      if (!o) return;
      const family = '"Arial Black", "Segoe UI Black", Impact, sans-serif';
      let size = (h / lines.length) * 0.95;
      o.font = `900 ${size}px ${family}`;
      const widest = () => Math.max(...lines.map((l) => o.measureText(l).width));
      while (widest() > w * 0.96 && size > 10) {
        size -= 4;
        o.font = `900 ${size}px ${family}`;
      }
      o.fillStyle = "#000";
      o.textAlign = "center";
      o.textBaseline = "middle";
      lines.forEach((l, i) => o.fillText(l, w / 2, (h * (i + 0.5)) / lines.length));

      const data = o.getImageData(0, 0, w, h).data;
      let gap = 3;
      let targets: [number, number][] = [];
      // Make the dots further apart until there are at most 9000
      do {
        targets = [];
        for (let y = 0; y < h; y += gap) {
          for (let x = 0; x < w; x += gap) {
            if (data[(y * w + x) * 4 + 3] > 128) targets.push([x, y]);
          }
        }
        gap++;
      } while (targets.length > 9000);

      particles = targets.map(([tx, ty]) => ({
        x: calm ? tx : Math.random() * w,
        y: calm ? ty : Math.random() * h,
        tx,
        ty,
        vx: 0,
        vy: 0,
        c: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
      // Same colours next to each other makes drawing faster
      particles.sort((a, b) => (a.c < b.c ? -1 : a.c > b.c ? 1 : 0));
      draw();
    };

    const onMove = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerleave", onLeave);

    // Only animate while the name is on screen
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !calm) frame = requestAnimationFrame(tick);
    });

    // Rebuild only when the width changes, not the height
    let lastWidth = 0;
    const ro = new ResizeObserver(() => {
      if (host.clientWidth !== lastWidth) {
        lastWidth = host.clientWidth;
        build();
      }
    });

    ro.observe(host);
    io.observe(host);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  return (
    <div ref={wrap} className="min-h-[100px] w-full">
      <canvas ref={canvas} aria-hidden="true" style={{ touchAction: "pan-y", display: "block" }} />
    </div>
  );
}