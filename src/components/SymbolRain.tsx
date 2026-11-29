"use client";

import { useEffect, useRef } from "react";

const SYMBOLS = ["%", "=", "@", "#", "&", "<", ">", "{", "}", ";", "/", "+", "*", "$"];
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

type Floater = { x: number; y: number; size: number; speed: number; ch: string; phase: number };
type Column = { x: number; y: number; speed: number; start: number };

export default function SymbolRain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const FONT = 16;
    const STEP = FONT + 6;
    const TRAIL = 9;
    let w = 0;
    let h = 0;
    let frame = 0;
    let prev = performance.now();
    let floaters: Floater[] = [];
    let columns: Column[] = [];

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const small = w < 768;
      // Big symbols that float from the top to the bottom
      floaters = Array.from({ length: small ? 8 : 18 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 18 + Math.random() * 26,
        speed: 15 + Math.random() * 25,
        ch: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        phase: Math.random() * 6,
      }));
      // Letter columns, one row at a time
      const spacing = small ? 90 : 70;
      columns = Array.from({ length: Math.floor(w / spacing) }, (_, i) => ({
        x: i * spacing + spacing / 2 + (Math.random() - 0.5) * 20,
        y: -Math.random() * h,
        speed: 40 + Math.random() * 60,
        start: Math.floor(Math.random() * 26),
      }));
    };

    const loop = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = "center";

      for (const f of floaters) {
        f.y += f.speed * dt;
        if (f.y > h + 40) {
          f.y = -40;
          f.x = Math.random() * w;
        }
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = "#6c468a";
        ctx.font = `${f.size}px ui-monospace, Consolas, monospace`;
        ctx.fillText(f.ch, f.x + Math.sin(now / 1500 + f.phase) * 12, f.y);
      }

      ctx.font = `${FONT}px ui-monospace, Consolas, monospace`;
      for (const c of columns) {
        c.y += c.speed * dt;
        if (c.y - TRAIL * STEP > h) {
          c.y = -Math.random() * 200;
          c.start = Math.floor(Math.random() * 26);
        }
        const headRow = Math.floor(c.y / STEP);
        for (let i = 0; i < TRAIL; i++) {
          const row = headRow - i;
          const y = row * STEP;
          if (y < 0 || y > h) continue;
          // Letters follow the alphabet down the column: A, B, C...
          const letter = ALPHABET[(((c.start + row) % 26) + 26) % 26];
          if (i === 0) {
            // The head sparkles
            ctx.globalAlpha = 0.9;
            ctx.fillStyle = "#ffc94d";
            ctx.shadowColor = "#f9c6dd";
            ctx.shadowBlur = 14;
          } else {
            ctx.globalAlpha = (1 - i / TRAIL) * 0.35;
            ctx.fillStyle = "#8a5fb0";
            ctx.shadowBlur = 0;
          }
          ctx.fillText(letter, c.x, y);
        }
        ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(loop);
    };

    setup();
    frame = requestAnimationFrame(loop);
    window.addEventListener("resize", setup);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", setup);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, zIndex: -1, pointerEvents: "none" }}
    />
  );
}