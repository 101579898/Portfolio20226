"use client";

// The Gallery's hover effect: the picture slowly rebuilds itself out of small pink-lit
// pixel squares, spreading out from where the pointer is, like a digital scan. It never
// covers more than part of the picture, so the work stays recognisable underneath.
// On touch screens it plays once when the picture scrolls into view. Off in static mode
// and for reduced motion. It only draws while it is changing, so it costs nothing at rest.
//   src     – the picture to rebuild (the same one shown underneath)
//   active  – true while the visitor points at (or focuses) the project
import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

const CELL = 7; // size of one pixel square, in screen pixels
const COVER = 0.58; // the most of the picture the squares ever cover
const IN = 1500; // ms to build up
const OUT = 700; // ms to fade away

// 4 x 4 ordered dither, so the squares appear in a scattered, even pattern.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

export default function PixelHover({ src, active, from }) {
  const canvas = useRef(null);
  const state = useRef({ p: 0, goal: 0, raf: 0, cells: null, cols: 0, rows: 0, w: 0, h: 0, fx: 0.5, fy: 0.5, last: 0 });

  // Sample the picture once, at one colour per square.
  useEffect(() => {
    const c = canvas.current;
    if (!c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = state.current;
    let gone = false;
    const img = new Image();
    img.decoding = "async";
    img.src = asset(src);
    const measure = () => {
      const r = c.parentElement.getBoundingClientRect();
      s.w = Math.max(1, Math.round(r.width));
      s.h = Math.max(1, Math.round(r.height));
      s.cols = Math.ceil(s.w / CELL);
      s.rows = Math.ceil(s.h / CELL);
      c.width = s.w;
      c.height = s.h;
      if (!img.naturalWidth) return;
      // draw the picture the way it is shown (cover, from the top) into a tiny canvas
      const t = document.createElement("canvas");
      t.width = s.cols;
      t.height = s.rows;
      const g = t.getContext("2d", { willReadFrequently: true });
      const scale = Math.max(s.cols / img.naturalWidth, s.rows / img.naturalHeight);
      const dw = img.naturalWidth * scale;
      const dh = img.naturalHeight * scale;
      g.drawImage(img, (s.cols - dw) / 2, 0, dw, dh);
      s.cells = g.getImageData(0, 0, s.cols, s.rows).data;
      draw();
    };
    img.onload = () => !gone && measure();
    const ro = new ResizeObserver(() => !gone && measure());
    ro.observe(c.parentElement);
    return () => {
      gone = true;
      ro.disconnect();
      cancelAnimationFrame(s.raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  function draw() {
    const s = state.current;
    const c = canvas.current;
    if (!c || !s.cells) return;
    const g = c.getContext("2d", { willReadFrequently: false });
    g.clearRect(0, 0, s.w, s.h);
    if (s.p <= 0.001) return;
    const reach = s.p * COVER;
    const fx = s.fx * s.cols;
    const fy = s.fy * s.rows;
    const far = Math.hypot(Math.max(fx, s.cols - fx), Math.max(fy, s.rows - fy)) || 1;
    for (let y = 0; y < s.rows; y++) {
      for (let x = 0; x < s.cols; x++) {
        // nearer the pointer first, scattered by the dither
        const d = Math.hypot(x - fx, y - fy) / far;
        const t = d * 0.62 + BAYER[(y & 3) * 4 + (x & 3)] * 0.38;
        if (t > reach) continue;
        const edge = Math.min(1, (reach - t) / 0.14); // new squares start as dots and grow
        const i = (y * s.cols + x) * 4;
        const lum = (0.3 * s.cells[i] + 0.59 * s.cells[i + 1] + 0.11 * s.cells[i + 2]) / 255;
        // the picture's own colour, lit by the pink light (lighter parts glow paler)
        const k = 0.5 + lum * 0.55;
        const r = Math.min(255, s.cells[i] * 0.4 + 255 * 0.62 * k);
        const gg = Math.min(255, s.cells[i + 1] * 0.4 + 96 * 0.62 * k + 60 * lum * lum);
        const b = Math.min(255, s.cells[i + 2] * 0.4 + 214 * 0.62 * k);
        g.globalAlpha = 0.5 + edge * 0.32;
        g.fillStyle = `rgb(${r | 0},${gg | 0},${b | 0})`;
        const size = 1.5 + (CELL - 3) * edge;
        const o = (CELL - size) / 2;
        g.fillRect(x * CELL + o, y * CELL + o, size, size);
      }
    }
    g.globalAlpha = 1;
  }

  function tick(now) {
    const s = state.current;
    const dt = Math.min(64, now - (s.last || now));
    s.last = now;
    const step = dt / (s.goal > s.p ? IN : OUT);
    s.p = s.goal > s.p ? Math.min(s.goal, s.p + step) : Math.max(s.goal, s.p - step);
    draw();
    if (s.p !== s.goal) s.raf = requestAnimationFrame(tick);
    else s.raf = 0;
  }

  // Start or reverse whenever the visitor points at or away from the project.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = state.current;
    s.goal = active ? 1 : 0;
    if (from) {
      s.fx = from.x;
      s.fy = from.y;
    }
    if (!s.raf) {
      s.last = 0;
      s.raf = requestAnimationFrame(tick);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, from]);

  return <canvas ref={canvas} className="pixel-hover" aria-hidden="true" />;
}
