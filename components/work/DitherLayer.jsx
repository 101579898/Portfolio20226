"use client";

// The Selected Works preview's veil: the picture waits as a coarse two-tone (navy and
// lavender) dithered print. Pointing at the project (or focusing it) decodes it: the dots
// get finer step by step until the real picture shows through in full colour; moving away
// lets it drop back to the print. Touch screens decode it once as it scrolls into view.
// The real picture is always underneath, so nothing depends on the effect, and reduced
// motion simply shows the picture.
//   src    the picture under the veil (the same one shown underneath)
//   on     true while it should be decoded
//   align  "top" for phone screens (they are cropped from the top), else centred
//
// Adapted from Dither Card by ham7a311 (MIT): github.com/ham7a311/Vitrine
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

export const STEPS = [9, 6, 4, 3, 2]; // dot size in screen pixels, coarse to fine
const INK = [20, 16, 40]; // deep navy
const PAPER = [214, 200, 242]; // soft lavender

// Atkinson dithering: grey values in, a 1-bit mask out
function dither(gray, w, h) {
  const out = new Uint8Array(w * h);
  const spread = [[1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const dark = gray[i] < 128;
      out[i] = dark ? 1 : 0;
      const err = (gray[i] - (dark ? 0 : 255)) / 8;
      for (const [dx, dy] of spread) {
        const nx = x + dx, ny = y + dy;
        if (nx >= 0 && nx < w && ny < h) gray[ny * w + nx] += err;
      }
    }
  }
  return out;
}

// one print: the picture drawn to cover w x h (like object-fit: cover), then dithered
function print(img, w, h, align) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d", { willReadFrequently: true });
  const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * k, dh = img.naturalHeight * k;
  x.drawImage(img, (w - dw) / 2, align === "top" ? 0 : (h - dh) / 2, dw, dh);
  const px = x.getImageData(0, 0, w, h);
  const gray = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const v = 0.299 * px.data[i * 4] + 0.587 * px.data[i * 4 + 1] + 0.114 * px.data[i * 4 + 2];
    // darken the mid-tones so light app screens still leave plenty of dots
    gray[i] = 255 * Math.pow(v / 255, 1.8);
  }
  const mask = dither(gray, w, h);
  for (let i = 0; i < w * h; i++) {
    px.data.set(mask[i] ? PAPER : INK, i * 4); // a negative: darks glow lavender on navy
    px.data[i * 4 + 3] = 255;
  }
  x.putImageData(px, 0, 0);
  return c;
}

export default function DitherLayer({ src, on, align = "center", onStep }) {
  const canvas = useRef(null);
  const prints = useRef([]);
  const [step, setStep] = useState(0); // 0..STEPS.length (the last is full colour)
  const [off, setOff] = useState(false);

  const paint = (i) => {
    const cv = canvas.current, p = prints.current[i];
    if (!cv || !p) return;
    cv.width = p.width;
    cv.height = p.height;
    cv.getContext("2d").drawImage(p, 0, 0);
  };

  // build one print per dot size, at the size the picture is shown
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setOff(true);
    let alive = true;
    const img = new Image();
    img.onload = () => {
      const cv = canvas.current;
      if (!alive || !cv) return;
      const W = cv.clientWidth || 300, H = cv.clientHeight || 300;
      prints.current = STEPS.map((d) => print(img, Math.max(8, Math.round(W / d)), Math.max(8, Math.round(H / d)), align));
      paint(0);
    };
    img.src = asset(src);
    return () => {
      alive = false;
    };
  }, [src, align]);

  // step finer while on, coarser while off
  useEffect(() => {
    if (off) return;
    const id = setInterval(() => {
      setStep((s) => {
        const n = on ? Math.min(STEPS.length, s + 1) : Math.max(0, s - 1);
        if (n < STEPS.length) paint(n);
        if (n === s) clearInterval(id);
        return n;
      });
    }, on ? 120 : 70);
    return () => clearInterval(id);
  }, [on, off]);

  useEffect(() => onStep?.(off ? STEPS.length : step), [step, off, onStep]);

  if (off) return null;
  return <canvas ref={canvas} className={`dither-layer ${step >= STEPS.length ? "is-clear" : ""}`} aria-hidden="true" />;
}
