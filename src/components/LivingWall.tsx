"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// The parts of the page that sit behind the wall
const SELECTOR =
  "#about .glass, #skills .glass, #education .glass, #experience .glass, #projects .glass, #contact .glass";
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789%=@#&<>{};/+*";
const FONT = "14px ui-monospace, Consolas, monospace";
const FADED = 0.22; // how strong the wall stays after you leave a part (1 is solid)

type Block = {
  el: Element;
  open: number; // 0 closed, 1 fully open (size of the hole)
  want: number; // where open is heading
  strength: number; // how strong the wall is
  strengthWant: number;
  hx: number; // hole centre inside the block
  hy: number;
  idle: number; // seconds since it closed
  seed: number;
  seen: boolean; // has been opened at least once
  auto: boolean; // opened by itself on phones
};

type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; c: string };

const mod = (n: number, m: number) => ((n % m) + m) % m;

export default function LivingWall() {
  const ref = useRef<HTMLCanvasElement>(null);
  const path = usePathname();

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const root = document.documentElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (calm) root.classList.add("walls-off");
    const off = () => root.classList.contains("walls-off");

    // Rows of messy letters, made once
    const makeRow = () => {
      let s = "";
      for (let i = 0; i < 500; i++) s += CHARS[Math.floor(Math.random() * CHARS.length)];
      return s;
    };
    const rows = Array.from({ length: 80 }, makeRow);

    // Small tile that draws TV scanlines
    const tile = document.createElement("canvas");
    tile.width = 4;
    tile.height = 6;
    const tctx = tile.getContext("2d");
    if (tctx) {
      tctx.fillStyle = "rgba(255,255,255,0.8)";
      tctx.fillRect(0, 0, 4, 2);
      tctx.fillStyle = "rgba(155,123,182,0.4)";
      tctx.fillRect(0, 2, 4, 2);
    }
    const scan = ctx.createPattern(tile, "repeat");

    const blocks = new Map<Element, Block>();
    const sparks: Spark[] = [];
    let seedCount = 0;
    let vw = 0;
    let vh = 0;
    let cw = 8.4;
    let raf = 0;
    let prev = performance.now();
    let twinkle = 0;
    let px = -1;
    let py = -1;
    let active: Block | null = null;
    let hover: Block | null = null;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = window.innerWidth;
      vh = window.innerHeight;
      cv.width = vw * dpr;
      cv.height = vh * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = FONT;
      cw = ctx.measureText("M").width || 8.4;
    };

    // Find new parts, forget parts that left the page
    const refresh = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (!blocks.has(el)) {
          blocks.set(el, {
            el, open: 0, want: 0, strength: 1, strengthWant: 1, hx: 0, hy: 0,
            idle: 0, seed: seedCount++, seen: false, auto: false,
          });
        }
      });
      blocks.forEach((_, el) => {
        if (!el.isConnected) blocks.delete(el);
      });
      root.classList.toggle("has-walls", blocks.size > 0);
    };

    // Sparkles
    const burst = (x: number, y: number) => {
      for (let i = 0; i < 18; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = 60 + Math.random() * 180;
        sparks.push({
          x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
          life: 0.7, max: 0.7, c: i % 2 ? "#ffd27a" : "#f9c6dd",
        });
      }
    };

    const closeBlock = (b: Block) => {
      b.want = 0;
      b.idle = 0;
      if (active === b) active = null;
    };
    const openBlock = (b: Block, x: number, y: number) => {
      const r = b.el.getBoundingClientRect();
      b.hx = x - r.left;
      b.hy = y - r.top;
      b.want = 1;
      b.strengthWant = 1;
      b.seen = true;
      burst(x, y);
      if (active && active !== b) closeBlock(active);
      active = b;
    };

    const blockOf = (target: EventTarget | null) => {
      const el = target instanceof Element ? target.closest(SELECTOR) : null;
      return el ? blocks.get(el) : undefined;
    };

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
    };
    // First click only opens the part. It does not press the button under it
    const onClick = (e: MouseEvent) => {
      if (off()) return;
      const b = blockOf(e.target);
      if (b && b.want === 0) {
        e.preventDefault();
        e.stopPropagation();
        openBlock(b, e.clientX, e.clientY);
      }
    };
    // Keyboard users: tabbing into a covered part opens it
    const onFocus = (e: FocusEvent) => {
      if (off()) return;
      const b = blockOf(e.target);
      if (b && b.want === 0) {
        const r = b.el.getBoundingClientRect();
        openBlock(b, r.left + r.width / 2, r.top + Math.min(r.height / 2, 80));
      }
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      ctx.clearRect(0, 0, vw, vh);
      if (off()) return;

      hover = null;
      const closed: { x: number; y: number; w: number; h: number }[] = [];

      blocks.forEach((b) => {
        const r = b.el.getBoundingClientRect();
        const inView = r.bottom > 0 && r.top < vh && r.width > 0;
        if (px >= r.left && px <= r.right && py >= r.top && py <= r.bottom) hover = b;

        // Phones: each part opens by itself when it comes into view
        if (touch && !b.auto && inView && r.top < vh * 0.85) {
          b.auto = true;
          b.seen = true;
          b.hx = r.width / 2;
          b.hy = Math.min(r.height / 2, 90);
          b.want = 1;
          b.strengthWant = 1;
        }

        b.open += (b.want - b.open) * Math.min(1, dt * (b.want ? 3.2 : 5));
        if (Math.abs(b.want - b.open) < 0.004) b.open = b.want;
        // After it closes and rests a moment, the wall becomes light and faded
        if (b.seen && b.want === 0 && b.open === 0) {
          b.idle += dt;
          if (b.idle > 0.7) b.strengthWant = FADED;
        }
        b.strength += (b.strengthWant - b.strength) * Math.min(1, dt * 2.5);

        if (b.open >= 1 || !inView) return;

        const { left: x, top: y, width: w, height: h } = r;
        const rad = b.open * Math.hypot(Math.max(b.hx, w - b.hx), Math.max(b.hy, h - b.hy)) * 1.02;
        const cx = x + b.hx;
        const cy = y + b.hy;

        // 1) the wall, with a round hole in it
        ctx.save();
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(x, y, w, h, 24);
        else ctx.rect(x, y, w, h);
        ctx.clip();
        if (rad > 0) {
          ctx.beginPath();
          ctx.rect(x - 2, y - 2, w + 4, h + 4);
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.clip("evenodd");
        }
        ctx.globalAlpha = b.strength;
        ctx.fillStyle = "#2d1646";
        ctx.fillRect(x, y, w, h);

        // 2) living letters: every row slides, in turn left and right
        ctx.globalAlpha = 0.1 + 0.5 * b.strength;
        ctx.fillStyle = "#c8b1d6";
        ctx.font = FONT;
        ctx.textAlign = "left";
        const cols = Math.ceil(w / cw) + 2;
        for (let row = 0, ry = y + 14; ry < y + h + 14; row++, ry += 18) {
          const dir = row % 2 ? 1 : -1;
          const shift = (now / 1000) * (10 + ((row * 7) % 24)) * dir + b.seed * 37;
          const start = Math.floor(mod(shift / cw, 150));
          const text = rows[(row + b.seed) % rows.length].slice(start, start + cols);
          ctx.fillText(text, x - mod(shift, cw), ry);
        }
        ctx.restore();

        // 3) TV scanlines in the hole while it opens and closes
        if (b.open > 0.01 && b.open < 0.99 && scan) {
          ctx.save();
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(x, y, w, h, 24);
          else ctx.rect(x, y, w, h);
          ctx.clip();
          // the rim
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.arc(cx, cy, Math.max(rad - 44, 0), 0, Math.PI * 2, true);
          ctx.save();
          ctx.clip();
          ctx.globalAlpha = 0.85;
          ctx.fillStyle = scan;
          ctx.fillRect(x, y, w, h);
          ctx.restore();
          // soft lines over the picture inside the hole
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(rad - 44, 0), 0, Math.PI * 2);
          ctx.clip();
          ctx.globalAlpha = 0.25 * (1 - b.open);
          ctx.fillStyle = scan;
          ctx.fillRect(x, y, w, h);
          ctx.restore();
          // bright pink edge
          ctx.save();
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = "#f9c6dd";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        if (b.want === 0 && b.strength > 0.5) closed.push({ x, y, w, h });
      });

      // moving to another part covers the one that was open
      if (active && hover && hover !== active) closeBlock(active);

      // hint on a covered part
      const hb = hover as Block | null;
      if (hb && hb.want === 0 && hb.strength > 0.5 && !touch) {
        const r = hb.el.getBoundingClientRect();
        ctx.save();
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = "#ffd27a";
        ctx.font = "600 13px ui-monospace, Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillText("CLICK TO REVEAL", r.left + r.width / 2, r.top + r.height / 2);
        ctx.restore();
      }

      // random twinkles on covered parts
      twinkle -= dt;
      if (twinkle <= 0 && closed.length > 0) {
        twinkle = 0.14;
        const c = closed[Math.floor(Math.random() * closed.length)];
        sparks.push({
          x: c.x + Math.random() * c.w, y: c.y + Math.random() * c.h,
          vx: 0, vy: 0, life: 0.6, max: 0.6, c: Math.random() > 0.5 ? "#ffd27a" : "#ffffff",
        });
      }

      // sparkles
      ctx.textAlign = "center";
      ctx.font = "16px sans-serif";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= dt;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vx *= 0.93;
        s.vy *= 0.93;
        ctx.globalAlpha = s.life / s.max;
        ctx.fillStyle = s.c;
        ctx.fillText("✦", s.x, s.y);
      }
      ctx.globalAlpha = 1;
    };

    size();
    refresh();
    const poll = window.setInterval(refresh, 800);
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("click", onClick, true);
    window.addEventListener("focusin", onFocus);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(poll);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("focusin", onFocus);
    };
  }, [path]);

  return (
    <>
      <canvas
        ref={ref}
        aria-hidden="true"
        style={{ position: "fixed", inset: 0, zIndex: 30, pointerEvents: "none" }}
      />
      {/* Turns the walls off for people who just want to read */}
      <button
        type="button"
        className="wall-toggle"
        onClick={() => document.documentElement.classList.toggle("walls-off")}
      >
        <span className="wt-on">Walls: on</span>
        <span className="wt-off">Walls: off</span>
      </button>
    </>
  );
}