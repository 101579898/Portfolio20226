// Kiwi's pixels on a 30 x 30 grid (drawn at twice that detail, see kiwiPixelHD): her original kitten inside a glowing star, drawn
// from maths. Used for the little companion on screen (KiwiArt.jsx) and for the back
// of every card (cardback.js).
export const N = 30;
export const K = {
  tip: "#fffaf0",
  glow: "#eee6c4",
  edge: "#c8c793",
  rim: "#dcb1c2",
  fur: "#a88bb0",
  furDark: "#7c5f8c",
  stripe: "#523560",
  muzzle: "#ecd3de",
  ear: "#dcb1c2",
  nose: "#b8728f",
  ink: "#17101f",
};

const M = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const bayer = (x, y) => (M[(((y % 4) + 4) % 4) * 4 + (((x % 4) + 4) % 4)] + 0.5) / 16;

const star = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
  const r = i % 2 ? 7.6 : 14;
  return [15 + Math.cos(a) * r, 15.8 + Math.sin(a) * r];
});

// Distance to the star's outline: negative = inside.
function toStar(x, y) {
  let inside = false;
  let d = 99;
  for (let i = 0, j = 9; i < 10; j = i++) {
    const [ax, ay] = star[i];
    const [bx, by] = star[j];
    if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside;
    const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2)));
    d = Math.min(d, Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)));
  }
  return (inside ? -d : d) - 0.9; // rounded
}

// The kitten and her star (no eyes, nose or mouth: see below).
export function kiwiPixel(px, py) {
  const x = px + 0.5;
  const y = py + 0.5;
  const face = Math.hypot((x - 15) / 6.9, (y - 16.6) / 5.9);
  const ex = Math.abs(x - 15);
  const ear = y >= 8 && y < 13 && ex > 2.4 && ex < 6.8 && ex - 4.7 < (y - 8) * 0.55 && 4.7 - ex < (y - 8) * 0.62;
  if (ear && face > 0.86) return y > 10 && Math.abs(ex - 4.7) < 0.9 ? K.ear : K.furDark;
  if (face < 1) {
    if (Math.hypot((x - 15) / 3, (y - 19.3) / 2.1) < 1) return K.muzzle;
    if (y < 14 && (ex < 0.6 || (Math.abs(ex - 2.5) < 0.6 && y < 13))) return K.stripe; // forehead
    if (ex > 5.2 && (py === 17 || py === 19)) return K.stripe; // cheeks
    return face > 0.86 ? K.furDark : K.fur;
  }
  const d = toStar(x, y);
  if (d > 0) return null;
  if (d > -1) return K.rim;
  if (d > -2) return K.edge;
  return Math.hypot(x - 15, y - 15.8) > 9.5 ? K.tip : K.glow;
}

// ---- The detailed Kiwi: the same kitten and star, drawn at twice the detail (HD
// pixels to one grid square) with soft rounded light from the top-left, so she looks
// puffy and a little 3D. Shading is dithered so it still reads as pixel art.
export const HD = 2;
const STAR = ["#a98fb9", "#d4aec4", "#ecdcc0", "#f7efd6", "#fffaf0", "#ffffff"];
const FUR = ["#5f4672", "#7c5f8c", "#957aa3", "#a88bb0", "#c2a6c8", "#dcc8e2"];
const MUZ = ["#cdb0c4", "#ecd3de", "#f8e8ef"];
const LIGHT = (() => {
  const v = [-0.55, -0.75, 0.75];
  const n = Math.hypot(...v);
  return v.map((a) => a / n);
})();
function ramp(cols, s, x, y, dither = 0.5) {
  const t = Math.max(0, Math.min(0.999, s)) * (cols.length - 1);
  const i = Math.floor(t);
  return cols[Math.min(cols.length - 1, i + (t - i > 0.5 + (bayer(x, y) - 0.5) * dither ? 1 : 0))];
}
function normal(f, x, y) {
  const e = 0.35;
  const v = [(f(x - e, y) - f(x + e, y)) / (2 * e), (f(x, y - e) - f(x, y + e)) / (2 * e), 1];
  const n = Math.hypot(...v);
  return v.map((a) => a / n);
}
function light(n) {
  const dif = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
  const h = [LIGHT[0], LIGHT[1], LIGHT[2] + 1];
  const spec = Math.pow(Math.max(0, (n[0] * h[0] + n[1] * h[1] + n[2] * h[2]) / Math.hypot(...h)), 40);
  return [dif, spec];
}
const starHeight = (x, y) => Math.sqrt(Math.max(0, -toStar(x, y))) * 2.2;
const faceHeight = (x, y) => Math.sqrt(Math.max(0, 1 - Math.hypot((x - 15) / 6.9, (y - 16.6) / 5.9) ** 2)) * 3.2;

// One HD pixel (0 to N * HD - 1), or null outside her.
export function kiwiPixelHD(px, py) {
  const x = (px + 0.5) / HD;
  const y = (py + 0.5) / HD;
  const base = kiwiPixel(Math.floor(x), Math.floor(y));
  if (!base || base === K.stripe || base === K.ear) return base;
  if (base === K.muzzle) return ramp(MUZ, light(normal(faceHeight, x, y))[0] * 1.1 - 0.1, px, py);
  if (base === K.fur || base === K.furDark) {
    const [d, s] = light(normal(faceHeight, x, y));
    return s > 0.6 ? FUR[5] : ramp(FUR, d * 1.05 - 0.05 - (base === K.furDark ? 0.18 : 0), px, py);
  }
  const [d, s] = light(normal(starHeight, x, y));
  return s > 0.55 ? "#ffffff" : ramp(STAR, d * 0.95 + 0.04, px, py, 0.7);
}

// Her features, as [x, y, width, height, colour] in grid squares (HD pixels are 0.5).
const P = 1 / HD;
const px = (list) => list.map(([x, y, w, h, c]) => [x * P, y * P, w * P, h * P, c]);
// round glossy eyes with a sparkle, in HD pixels
function eye(X, Y) {
  const out = [];
  for (let dy = -4; dy <= 3; dy++) {
    const xs = [];
    for (let dx = -3; dx <= 3; dx++) if ((dx / 3.4) ** 2 + ((dy + 0.5) / 4.1) ** 2 <= 1) xs.push(dx);
    if (xs.length) out.push([X + xs[0], Y + dy, xs.length, 1, dy >= 2 ? "#3a2c63" : K.ink]);
  }
  out.push([X - 2, Y - 3, 2, 2, "#ffffff"], [X + 1, Y + 1, 1, 1, "#ffffff"], [X, Y + 2, 1, 1, "#b9b3ff"]);
  return px(out);
}
export const EYES = [eye(23, 32), eye(37, 32)];
// happy, closed eyes: little arches
export const ASLEEP = [21, 35].map((x) => px([[x, 33, 1, 1, K.ink], [x + 1, 32, 1, 1, K.ink], [x + 2, 31, 1, 1, K.ink], [x + 3, 32, 1, 1, K.ink], [x + 4, 33, 1, 1, K.ink]]));
export const NOSE = px([[29, 36, 2, 1, K.nose], [29, 37, 2, 1, "#9e5d7b"]]);
export const CHEEKS = px([[19, 38, 3, 1, "rgba(255,150,190,.55)"], [38, 38, 3, 1, "rgba(255,150,190,.55)"]]);
// a little "w" kitty smile
export const MOUTH = px([[26, 38, 1, 1, K.ink], [27, 39, 2, 1, K.ink], [29, 38, 2, 1, K.ink], [31, 39, 2, 1, K.ink], [33, 38, 1, 1, K.ink]]);
// happy: a small open smile
export const SMILE = px([[26, 38, 8, 1, K.ink], [27, 39, 1, 1, K.ink], [28, 39, 4, 1, K.nose], [32, 39, 1, 1, K.ink], [28, 40, 4, 1, K.ink]]);

// The glow around her, as scattered pixels: [colour, opacity] or null.
export function auraPixel(px, py) {
  const d = toStar(px + 0.5, py + 0.5);
  if (d <= 0 || d > 6) return null;
  const p = 1 - d / 6;
  if (p * p * 0.95 < bayer(px, py)) return null;
  return [d < 2 ? "#a9a4f2" : d < 4 ? "#6a63f0" : "#7c679e", 0.14 + p * 0.4];
}

// Paints Kiwi on a 2D canvas, one unit per grid square (no aura).
export function paintKiwi(g) {
  for (let y = 0; y < N * HD; y++)
    for (let x = 0; x < N * HD; x++) {
      const c = kiwiPixelHD(x, y);
      if (!c) continue;
      g.fillStyle = c;
      g.fillRect(x * P, y * P, P, P);
    }
  for (const [x, y, w, h, c] of [...EYES.flat(), ...NOSE, ...CHEEKS, ...MOUTH]) {
    g.fillStyle = c;
    g.fillRect(x, y, w, h);
  }
}
