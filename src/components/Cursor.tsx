"use client";

import { useEffect, useRef } from "react";

// Things that get the camera focus corners
const TARGETS = "a, button, .glass, [data-focus]";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const focus = useRef<HTMLDivElement>(null);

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
    let frame = 0;
    let target: Element | null = null;

    // Burst of rays around a click on empty space
    const rays = (px: number, py: number) => {
      const box = document.createElement("span");
      box.className = "ray-burst";
      box.style.left = `${px}px`;
      box.style.top = `${py}px`;
      for (let i = 0; i < 14; i++) {
        const r = document.createElement("i");
        r.className = "ray";
        r.style.setProperty("--a", `${i * (360 / 14)}deg`);
        box.appendChild(r);
      }
      box.addEventListener("animationend", (e) => {
        if (e.target === box) box.remove();
      });
      document.body.appendChild(box);
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      // Small things (buttons, links) win over the big card they sit in
      const t = e.target instanceof Element ? e.target : null;
      const small = t?.closest("a, button") ?? null;
      let found = small ?? t?.closest(TARGETS) ?? null;
      // No frame around the whole navbar bar
      if (found && !small && found.closest("header")) found = null;
      target = found;
      ring.current?.classList.toggle("cursor-hover", Boolean(small));
    };

    // Click on empty space: rays. Click on a card or button: nothing extra
    const onClick = (e: MouseEvent) => {
      const t = e.target instanceof Element ? e.target : null;
      if (t && t.closest(TARGETS)) return;
      rays(e.clientX, e.clientY);
    };

    const onLeave = () => {
      target = null;
    };

    const loop = () => {
      // The ring follows the dot a little late
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;

      // The focus corners follow the thing under the pointer, even while scrolling
      const f = focus.current;
      if (f) {
        if (target && target.isConnected) {
          const r = target.getBoundingClientRect();
          f.style.opacity = "1";
          f.style.transform = `translate3d(${r.left - 6}px, ${r.top - 6}px, 0)`;
          f.style.width = `${r.width + 12}px`;
          f.style.height = `${r.height + 12}px`;
        } else {
          f.style.opacity = "0";
        }
      }
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);
    document.documentElement.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={focus} className="focus-frame" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}