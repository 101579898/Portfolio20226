"use client";

// A picture that arrives like a file being decoded: it waits as a coarse two-tone
// (navy and lavender) dithered print, and when it scrolls into view the dots get finer
// step by step until the real image fades through in full colour. Pointing at it or
// focusing it decodes it again and types its caption in. The real image is always in
// the page with its alt text, so nothing depends on the effect; with reduced motion it
// is simply shown in colour.
//
// Adapted from Dither Card by ham7a311 (MIT): github.com/ham7a311/Vitrine
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

const STEPS = [8, 6, 4, 3, 2]; // cell sizes, coarse to fine
const INK = [20, 16, 40]; // deep navy
const PAPER = [214, 200, 242]; // soft lavender

// Atkinson dithering: grey values in, a 1-bit mask out
function dither(gray, w, h) {
  const g = Float32Array.from(gray);
  const out = new Uint8Array(w * h);
  const spread = [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const dark = g[i] < 128;
      out[i] = dark ? 1 : 0;
      const err = (g[i] - (dark ? 0 : 255)) / 8;
      for (const [dx, dy] of spread) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < w && ny < h) g[ny * w + nx] += err;
      }
    }
  }
  return out;
}

function makePrint(img, cell, W, H) {
  const w = Math.ceil(W / cell), h = Math.ceil(H / cell);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d", { willReadFrequently: true });
  x.drawImage(img, 0, 0, w, h);
  const px = x.getImageData(0, 0, w, h);
  const gray = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const r = px.data[i * 4], g = px.data[i * 4 + 1], b = px.data[i * 4 + 2];
    // a little extra contrast so line drawings and screenshots read as clear prints
    gray[i] = Math.max(0, Math.min(255, (0.299 * r + 0.587 * g + 0.114 * b - 128) * 1.15 + 128));
  }
  const mask = dither(gray, w, h);
  for (let i = 0; i < w * h; i++) px.data.set(mask[i] ? INK : PAPER, i * 4), (px.data[i * 4 + 3] = 255);
  x.putImageData(px, 0, 0);
  return c;
}

export default function DitherImage({ src, alt, caption, tag }) {
  const box = useRef(null);
  const canvas = useRef(null);
  const prints = useRef([]);
  const [step, setStep] = useState(0); // 0..STEPS.length (the last means full colour)
  const [want, setWant] = useState(false); // decoded, or decoding
  const [run, setRun] = useState(0); // bumps on every replay
  const [typed, setTyped] = useState(0);
  const [hover, setHover] = useState(false);
  const [still, setStill] = useState(false);

  const paint = (i) => {
    const cv = canvas.current, p = prints.current[i];
    if (!cv || !p) return;
    cv.width = p.width;
    cv.height = p.height;
    cv.getContext("2d").drawImage(p, 0, 0);
  };

  // build every print once, so stepping is instant
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduced);
    if (reduced) return;
    let alive = true;
    const img = new Image();
    img.onload = () => {
      if (!alive) return;
      const W = img.naturalWidth, H = img.naturalHeight;
      prints.current = STEPS.map((c) => makePrint(img, c * Math.max(1, W / 760), W, H));
      paint(0);
    };
    img.src = asset(src);
    return () => {
      alive = false;
    };
  }, [src]);

  // decode once it is properly in view
  useEffect(() => {
    if (still) return;
    const el = box.current;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setWant(true), io.disconnect()), { threshold: 0.55 });
    io.observe(el);
    return () => io.disconnect();
  }, [still]);

  // step the print finer (or coarser when replaying)
  useEffect(() => {
    if (still || !want) return;
    const id = setInterval(() => {
      setStep((s) => {
        const n = Math.min(STEPS.length, s + 1);
        if (n < STEPS.length) paint(n);
        if (n === STEPS.length) clearInterval(id);
        return n;
      });
    }, 150);
    return () => clearInterval(id);
  }, [want, run, still]);

  // pointing at it or focusing it replays the decode and types the caption
  const replay = () => {
    setHover(true);
    if (still || !prints.current.length) return;
    setStep(0);
    paint(0);
    setWant(true);
    setRun((r) => r + 1);
  };
  useEffect(() => {
    if (!hover) return setTyped(caption.length);
    if (still) return setTyped(caption.length);
    setTyped(0);
    const id = setInterval(() => setTyped((t) => (t >= caption.length ? (clearInterval(id), t) : t + 1)), 18);
    return () => clearInterval(id);
  }, [hover, caption, still]);

  const done = still || step >= STEPS.length;
  return (
    <figure
      ref={box}
      className={`case-shot dither ${done ? "is-done" : ""} ${hover ? "is-hover" : ""}`}
      tabIndex={0}
      onPointerEnter={(e) => e.pointerType === "mouse" && replay()}
      onPointerLeave={() => setHover(false)}
      onFocus={replay}
      onBlur={() => setHover(false)}
    >
      <div className="dither-frame">
        <img className="dither-colour" src={asset(src)} alt={alt} loading="lazy" />
        {still ? null : <canvas ref={canvas} className="dither-print" aria-hidden="true" />}
        <span className="dither-steps" aria-hidden="true">{done ? "Decoded · colour" : `1-bit · ${STEPS[step]}px`}</span>
        {tag ? <span className="tag" aria-hidden="true">{tag}</span> : null}
      </div>
      <figcaption className="dither-cap">
        <span className="sr-only">{caption}</span>
        <span aria-hidden="true">
          {caption.slice(0, typed)}
          {hover && typed < caption.length ? <i className="dither-caret" /> : null}
        </span>
      </figcaption>
    </figure>
  );
}
