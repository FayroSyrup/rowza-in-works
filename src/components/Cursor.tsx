"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // No custom cursor on touch screens or when people want less motion
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    document.documentElement.classList.add("has-cursor");

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let last = 0;
    let frame = 0;

    // Small sparkle that falls away from the pointer
    const sparkle = (px: number, py: number) => {
      const s = document.createElement("span");
      s.className = "sparkle";
      s.style.left = `${px}px`;
      s.style.top = `${py}px`;
      s.style.setProperty("--dx", `${(Math.random() - 0.5) * 40}px`);
      s.style.setProperty("--dy", `${Math.random() * 30 + 10}px`);
      s.addEventListener("animationend", () => s.remove());
      document.body.appendChild(s);
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const now = performance.now();
      if (now - last > 50) {
        last = now;
        sparkle(x, y);
      }
    };

    // The ring grows over links and buttons
    const onOver = (e: MouseEvent) => {
      const hot = (e.target as Element).closest("a, button");
      ring.current?.classList.toggle("cursor-hover", Boolean(hot));
    };

    // The ring follows the dot a little late, which feels soft
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}