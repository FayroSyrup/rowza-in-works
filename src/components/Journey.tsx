"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/data/site";

// One long S shaped path from the top to the bottom
const PATH =
  "M 500 10 C 500 180 900 160 900 400 S 100 540 100 740 S 900 900 900 1100 S 100 1280 100 1400 S 500 1480 500 1490";

// x and y are percentages of the box
const cards = [
  { label: "About me", note: "The human behind the code", href: "/#about", x: 4, y: 11 },
  { label: "Skills", note: "What I work with", href: "/#skills", x: 58, y: 33 },
  { label: "Education", note: "Where I study", href: "/#education", x: 4, y: 47 },
  { label: "Projects", note: "Things I have built", href: "/#projects", x: 4, y: 57 },
  { label: "Experience", note: "Where I have practised", href: "/#experience", x: 58, y: 69 },
  { label: "Contact", note: "Let us talk", href: "/#contact", x: 4, y: 70 },
];

export default function Journey() {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const b = box.current;
    const p = path.current;
    const d = dot.current;
    if (!b || !p || !d) return;

    const len = p.getTotalLength();
    p.style.strokeDasharray = String(len);

    // How far the visitor has scrolled through the box decides how much path is drawn
    const update = () => {
      const r = b.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.7 - r.top) / r.height));
      p.style.strokeDashoffset = String(len * (1 - progress));
      const pt = p.getPointAtLength(len * progress);
      d.setAttribute("cx", String(pt.x));
      d.setAttribute("cy", String(pt.y));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const word = {
    fontSize: 170,
    fontWeight: 900,
    fill: "url(#wordFill)",
    style: { fontFamily: "var(--font-heading), sans-serif" },
  } as const;

  return (
    <section id="journey" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h2 className="sr-only">Where are you going?</h2>
      <div ref={box} className="relative mx-auto w-full" style={{ aspectRatio: "1000 / 1500" }}>
        <svg viewBox="0 0 1000 1500" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="wordFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#381e4d" />
              <stop offset="1" stopColor="#9b7bb6" />
            </linearGradient>
          </defs>

          {/* Faint dotted track, then the bright path that draws itself */}
          <path d={PATH} fill="none" stroke="rgba(108,70,138,0.25)" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
          <path ref={path} d={PATH} fill="none" stroke="#e58fb8" strokeWidth="6" strokeLinecap="round" />
          <circle ref={dot} r="14" fill="#ffd27a" stroke="#fff" strokeWidth="4" cx="500" cy="10" />

          <text x="940" y="300" textAnchor="end" {...word}>WHERE</text>
          <text x="60" y="640" {...word}>ARE</text>
          <text x="940" y="1000" textAnchor="end" {...word}>YOU</text>
          <text x="60" y="1330" {...word}>GOING?</text>
        </svg>

        {cards.map((c) => (
          <Link
            key={c.label}
            href={c.href}
            className="glass absolute block w-[34%] rounded-2xl p-2 transition hover:-translate-y-1 sm:p-4"
            style={{ left: `${c.x}%`, top: `${c.y}%` }}
          >
            <span className="block text-[11px] font-semibold sm:text-base">{c.label}</span>
            <span className="hidden text-xs opacity-80 sm:block">{c.note}</span>
          </Link>
        ))}

        <a
          href={site.resume}
          download
          className="glass absolute block w-[34%] rounded-2xl p-2 transition hover:-translate-y-1 sm:p-4"
          style={{ left: "58%", top: "91%" }}
        >
          <span className="block text-[11px] font-semibold sm:text-base">Resume</span>
          <span className="hidden text-xs opacity-80 sm:block">Download the PDF</span>
        </a>
      </div>
    </section>
  );
}