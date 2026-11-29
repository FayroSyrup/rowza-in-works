"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/data/site";

// The plane is 1200 x 900 units. The camera looks at a point and zooms in or out.
const W = 1200;
const H = 900;

const words = [
  { text: "WHERE", x: 860, y: 170 },
  { text: "ARE", x: 270, y: 380 },
  { text: "YOU", x: 640, y: 600 },
  { text: "GOING?", x: 400, y: 790 },
];

// Links to the sections, placed around the words
const cards = [
  { label: "About me", note: "The human behind the code", href: "/#about", x: 40, y: 90 },
  { label: "Skills", note: "What I work with", href: "/#skills", x: 500, y: 300 },
  { label: "Education", note: "Where I study", href: "/#education", x: 60, y: 490 },
  { label: "Projects", note: "Things I have built", href: "/#projects", x: 880, y: 380 },
  { label: "Experience", note: "Where I have practised", href: "/#experience", x: 880, y: 600 },
  { label: "Contact", note: "Let us talk", href: "/#contact", x: 820, y: 790 },
];

// Camera shots. p is how far you have scrolled (0 to 1).
// fit is how many plane units fit across the screen. No fit means see the whole plane.
type Shot = { p: number; cx: number; cy: number; fit?: number };
const shots: Shot[] = [
  { p: 0.0, cx: 600, cy: 450 },
  { p: 0.1, cx: 600, cy: 450 },
  { p: 0.26, cx: 860, cy: 170, fit: 760 }, // WHERE
  { p: 0.36, cx: 860, cy: 170, fit: 760 },
  { p: 0.52, cx: 640, cy: 600, fit: 520 }, // YOU, lower left
  { p: 0.6, cx: 640, cy: 600, fit: 520 },
  { p: 0.74, cx: 270, cy: 380, fit: 520 }, // ARE
  { p: 0.8, cx: 270, cy: 380, fit: 520 },
  { p: 0.9, cx: 400, cy: 790, fit: 900 }, // GOING?
  { p: 0.94, cx: 400, cy: 790, fit: 900 },
  { p: 1.0, cx: 600, cy: 450 },
];

export default function Journey() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const sec = section.current;
    const st = stage.current;
    const pl = plane.current;
    const br = bar.current;
    const hn = hint.current;
    if (!sec || !st || !pl || !br || !hn) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = () => {
      const vw = st.clientWidth;
      const vh = st.clientHeight;
      const r = sec.getBoundingClientRect();
      const total = Math.max(r.height - vh, 1);
      const p = calm ? 0 : Math.min(1, Math.max(0, -r.top / total));

      const base = Math.min(vw / W, vh / H);
      const scaleOf = (s: Shot) => (s.fit ? vw / s.fit : base);

      // Find the two shots we are between
      let i = 0;
      while (i < shots.length - 2 && p > shots[i + 1].p) i++;
      const a = shots[i];
      const b = shots[i + 1];
      const t = b.p === a.p ? 0 : Math.min(1, Math.max(0, (p - a.p) / (b.p - a.p)));
      const e = t * t * (3 - 2 * t); // smooth start and stop

      const cx = a.cx + (b.cx - a.cx) * e;
      const cy = a.cy + (b.cy - a.cy) * e;
      // Zoom in log steps. When the camera travels, it zooms out a little on the way
      const moved = a.cx !== b.cx || a.cy !== b.cy;
      const la = Math.log(scaleOf(a));
      const lb = Math.log(scaleOf(b));
      const s = Math.max(Math.exp(la + (lb - la) * e - (moved ? 0.45 * Math.sin(Math.PI * e) : 0)), base);

      pl.style.transform = `translate(${vw / 2 - cx * s}px, ${vh / 2 - cy * s}px) scale(${s})`;
      br.style.transform = `scaleX(${p})`;
      hn.style.opacity = String(Math.max(0, 1 - p * 8));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const wordStyle = (x: number, y: number): React.CSSProperties => ({
    position: "absolute",
    left: x,
    top: y,
    transform: "translate(-50%, -50%)",
    whiteSpace: "nowrap",
    fontSize: 170,
    fontWeight: 900,
    lineHeight: 1,
    fontFamily: "var(--font-heading), sans-serif",
    background: "linear-gradient(135deg, #381e4d, #9b7bb6 60%, #e58fb8)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
    filter: "drop-shadow(0 8px 24px rgba(108,70,138,0.25))",
  });

  return (
    <section id="journey" ref={section} className="journey" aria-label="Where are you going?">
      <div ref={stage} className="journey-stage">
        <h2 className="sr-only">Where are you going?</h2>

        <div ref={plane} className="journey-plane" style={{ width: W, height: H }}>
          {words.map((w) => (
            <span key={w.text} aria-hidden="true" style={wordStyle(w.x, w.y)}>
              {w.text}
            </span>
          ))}

          {cards.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className="glass absolute block rounded-2xl p-4"
              style={{ left: c.x, top: c.y, width: 260 }}
            >
              <span className="block text-xl font-semibold">{c.label}</span>
              <span className="block text-sm opacity-80">{c.note}</span>
            </Link>
          ))}

          <a
            href={site.resume}
            download
            className="glass absolute block rounded-2xl p-4"
            style={{ left: 60, top: 660, width: 260 }}
          >
            <span className="block text-xl font-semibold">Resume</span>
            <span className="block text-sm opacity-80">Download the PDF</span>
          </a>
        </div>

        <p ref={hint} className="journey-hint">
          Scroll to explore
        </p>
        <div className="journey-bar">
          <div ref={bar} />
        </div>
      </div>
    </section>
  );
}