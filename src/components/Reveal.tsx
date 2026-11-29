"use client";

import { useEffect, useRef } from "react";

// Messy letters. The same on the server and in the browser, so nothing flickers
function makeWall(length: number) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789%=@#&<>{};/+*";
  let seed = 7;
  let out = "";
  for (let i = 0; i < length; i++) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    out += chars[seed % chars.length];
  }
  return out;
}
const WALL = makeWall(6000);

export default function Reveal({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    // Open when the top of the section reaches about three quarters of the screen
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-open");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="reveal">
      {children}
      <div className="wall" aria-hidden="true">
        <div className="wall-text">{WALL}</div>
      </div>
      <div className="wall-ring" aria-hidden="true" />
      <div className="wall-flash" aria-hidden="true">
        ✦ ✧ ✦
      </div>
    </div>
  );
}