"use client";

// The Gallery's pixel veil, in the same look as the bloom_09 lotus on Contact: at rest
// the picture is covered by chunky, solid lavender pixels made from the picture itself,
// shaded in a few flat steps like pixel art.
// The longer and more the visitor moves over it, the more the pixels pull apart and
// scatter outward from the pointer, uncovering the real work underneath. Moving away
// lets them drift back together.
// Touch screens: the pixels part on their own as the project scrolls into view, and stay
// apart, so the work is always visible there. Reduced motion shows the clean picture.
// It draws only while something changes.
//   src     – the picture under the veil (the same one shown underneath)
//   active  – true while the visitor points at (or focuses) the project
//   from    – where the pointer is, as { x, y } from 0 to 1
//   push    – grows as the pointer moves; each step parts the pixels a little more
//   reveal  – part them fully and keep them parted (touch screens)
import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

const CELL = 7; // one pixel square, in screen pixels
const GROW = 0.32; // how far the pixels part per second of simply pointing
const MOVE = 1.6; // how far they part per full width of pointer movement
const BACK = 0.55; // how fast they come back together per second

export default function PixelHover({ src, active, from, push = 0, reveal = false }) {
  const canvas = useRef(null);
  const mask = useRef(null);
  const s = useRef({ p: 0, raf: 0, cells: null, cols: 0, rows: 0, w: 0, h: 0, fx: 0.5, fy: 0.45, last: 0, push: 0, on: false, off: false, hold: 0 });

  // Sample the picture once per size, one colour per square.
  useEffect(() => {
    const c = canvas.current;
    const st = s.current;
    if (!c) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      st.off = true;
      return;
    }
    let gone = false;
    const img = new Image();
    img.decoding = "async";
    img.src = asset(src);
    const measure = () => {
      const r = c.parentElement.getBoundingClientRect();
      st.w = Math.max(1, Math.round(r.width));
      st.h = Math.max(1, Math.round(r.height));
      st.cols = Math.ceil(st.w / CELL);
      st.rows = Math.ceil(st.h / CELL);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      c.width = st.w * dpr;
      c.height = st.h * dpr;
      c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
      if (mask.current) {
        mask.current.width = st.w * dpr;
        mask.current.height = st.h * dpr;
      }
      if (!img.naturalWidth) return;
      const t = document.createElement("canvas");
      t.width = st.cols;
      t.height = st.rows;
      const g = t.getContext("2d", { willReadFrequently: true });
      const k = Math.max(st.cols / img.naturalWidth, st.rows / img.naturalHeight);
      g.drawImage(img, (st.cols - img.naturalWidth * k) / 2, 0, img.naturalWidth * k, img.naturalHeight * k);
      const d = g.getImageData(0, 0, st.cols, st.rows).data;
      // Like the bloom_09 lotus: the subject (lines, edges, photos, darker areas) becomes
      // a shape of solid lavender pixels on black, and flat light backgrounds drop out.
      // The shape is shaded in a few flat steps, pale lilac at the top to deeper violet
      // at the bottom, the way the lotus is lit.
      const lums = new Float32Array(st.cols * st.rows);
      for (let i = 0; i < lums.length; i++) lums[i] = (0.3 * d[i * 4] + 0.59 * d[i * 4 + 1] + 0.11 * d[i * 4 + 2]) / 255;
      const STEPS = 5;
      const dark = [92, 74, 140];
      const light = [212, 198, 242];
      st.cells = new Array(lums.length);
      for (let y = 0; y < st.rows; y++) {
        for (let x = 0; x < st.cols; x++) {
          const i = y * st.cols + x;
          let edge = 0;
          for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const j = (Math.min(st.rows - 1, Math.max(0, y + ay))) * st.cols + Math.min(st.cols - 1, Math.max(0, x + ax));
            edge = Math.max(edge, Math.abs(lums[i] - lums[j]));
          }
          const v = Math.min(1, Math.max(0, (1 - lums[i]) * 1.15 - 0.08 + edge * 2.4));
          if (v < 0.16) { st.cells[i] = { lum: 0 }; continue; }
          const t = (0.45 + 0.55 * v) * (1 - 0.5 * (y / st.rows)) + 0.2 * (1 - y / st.rows);
          const q = Math.round(Math.min(1, t) * (STEPS - 1)) / (STEPS - 1);
          const mix = (k) => Math.round(dark[k] + (light[k] - dark[k]) * q);
          st.cells[i] = { lum: 1, c: `rgb(${mix(0)},${mix(1)},${mix(2)})` };
        }
      }
      draw();
    };
    img.onload = () => !gone && measure();
    const ro = new ResizeObserver(() => !gone && measure());
    ro.observe(c.parentElement);
    return () => {
      gone = true;
      ro.disconnect();
      cancelAnimationFrame(st.raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  function draw() {
    const st = s.current;
    const c = canvas.current;
    if (!c || !st.cells) return;
    const g = c.getContext("2d");
    g.clearRect(0, 0, st.w, st.h);
    const p = st.p;
    c.style.setProperty("--veil-glow", (1 - p * 0.6).toFixed(2));
    // the glow is costly to redraw; it goes while the pixels are moving apart
    if ((p > 0.02) !== (c.dataset.parting === "1")) c.dataset.parting = p > 0.02 ? "1" : "0";
    if (p >= 0.999) return;
    // The specimen look: black behind the glowing pixels, fading as they part.
    const m = mask.current;
    if (m) {
      const mg = m.getContext("2d");
      mg.setTransform(1, 0, 0, 1, 0, 0);
      mg.clearRect(0, 0, m.width, m.height);
      mg.globalAlpha = Math.max(0, 1 - p * 1.4);
      mg.fillStyle = "#050308";
      mg.fillRect(0, 0, m.width, m.height);
    }
    const fx = st.fx * st.cols;
    const fy = st.fy * st.rows;
    const far = Math.hypot(Math.max(fx, st.cols - fx), Math.max(fy, st.rows - fy)) || 1;
    for (let y = 0; y < st.rows; y++) {
      for (let x = 0; x < st.cols; x++) {
        const cell = st.cells[y * st.cols + x];
        if (!cell.lum) continue;
        const dx = x - fx;
        const dy = y - fy;
        const dist = Math.hypot(dx, dy) / far;
        // nearer the pointer parts first; a little jitter so it breaks up like pixels
        const jit = ((x * 73 + y * 151) % 17) / 17;
        const sep = Math.min(1, Math.max(0, (p * 1.9 - dist * 0.9 - jit * 0.25) / 0.6));
        if (sep >= 0.98) continue;
        const size = CELL * (1 - sep * 0.82);
        const push = sep * sep * 26;
        const len = Math.hypot(dx, dy) || 1;
        g.globalAlpha = 1 - sep * 0.9;
        g.fillStyle = cell.c;
        g.fillRect(x * CELL + (CELL - size) / 2 + (dx / len) * push, y * CELL + (CELL - size) / 2 + (dy / len) * push, size, size);
      }
    }
    g.globalAlpha = 1;
  }

  function tick(now) {
    const st = s.current;
    const dt = Math.min(64, now - (st.last || now)) / 1000;
    st.last = now;
    const before = st.p;
    if (st.hold) st.p = Math.min(1, st.p + dt * 0.7);
    else if (st.on) st.p = Math.min(1, st.p + dt * GROW);
    else st.p = Math.max(0, st.p - dt * BACK);
    draw();
    const moving = st.on || st.hold ? st.p < 1 : st.p > 0;
    st.raf = moving || st.p !== before ? requestAnimationFrame(tick) : 0;
  }
  const wake = () => {
    const st = s.current;
    if (st.off || st.raf) return;
    st.last = 0;
    st.raf = requestAnimationFrame(tick);
  };

  // pointing at it, or not
  useEffect(() => {
    const st = s.current;
    st.on = !!active;
    if (from) {
      st.fx = from.x;
      st.fy = from.y;
    }
    wake();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, from]);

  // every movement parts the pixels a bit more
  useEffect(() => {
    const st = s.current;
    const step = push - st.push;
    st.push = push;
    if (step > 0 && st.on) {
      st.p = Math.min(1, st.p + step * MOVE);
      wake();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [push]);

  // touch screens: part on their own, and stay parted
  useEffect(() => {
    if (!reveal) return;
    s.current.hold = 1;
    wake();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reveal]);

  return (
    <>
      <canvas ref={mask} className="pixel-mask" aria-hidden="true" />
      <canvas ref={canvas} className="pixel-hover" aria-hidden="true" />
    </>
  );
}
