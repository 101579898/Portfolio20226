"use client";

// The STATIC switch in the corner, and the TV look of normal mode.
//   Static mode OFF (the default): the full animated site, seen through an old digital TV
//   (fine lines, light static, a soft roll, colour edges and a thin screen border).
//   Static mode ON: calm. Motion stops or becomes simple fades, and the TV look goes away,
//   for anyone who finds the movement too much. Devices set to reduce motion start in it.
// The choice is remembered on this device. Switching reloads the page in place, so every
// part of the site (3D star, smooth scrolling, cards) starts cleanly in the new mode.
// Styles: app/tv.css (the TV look) and app/calm.css (static mode).
import { useEffect, useRef, useState } from "react";

const SECTIONS = ["intro", "about", "work", "working-on", "music", "contact"];

// A square of TV snow, drawn once.
function snow() {
  const c = document.createElement("canvas");
  c.width = c.height = 192;
  const g = c.getContext("2d");
  const im = g.createImageData(192, 192);
  for (let i = 0; i < im.data.length; i += 4) {
    const v = Math.random();
    im.data[i] = v * 225;
    im.data[i + 1] = v * 228;
    im.data[i + 2] = 60 + v * 195;
    im.data[i + 3] = Math.random() * 255;
  }
  g.putImageData(im, 0, 0);
  return `url(${c.toDataURL()})`;
}

export default function Scanlines() {
  const tv = useRef(null);
  const [calm, setCalm] = useState(false);
  const [burst, setBurst] = useState(0);
  const [busy, setBusy] = useState(false);

  // layout.jsx has already set the mode on <html>, before the first paint.
  useEffect(() => {
    setCalm(document.documentElement.dataset.static === "on");
    tv.current.style.setProperty("--snow", snow());
    // Back from a switch: return to the same place, and play the TV coming on.
    try {
      const back = JSON.parse(sessionStorage.getItem("static-return") || "null");
      sessionStorage.removeItem("static-return");
      if (back) {
        const el = document.getElementById(back.id);
        const to = () => el && back.id !== "intro" && window.scrollTo(0, el.getBoundingClientRect().top + scrollY - back.top);
        to();
        setTimeout(to, 350);
        setTimeout(to, 900);
        if (back.tv) setBurst(1);
      }
    } catch {}
  }, []);

  function toggle() {
    if (busy) return;
    const next = !calm;
    setBusy(true);
    try {
      localStorage.setItem("static-mode", next ? "on" : "off");
      // Remember which chapter is on screen, so the page comes back to it.
      let id = "intro";
      let top = 0;
      for (const s of SECTIONS) {
        const el = document.getElementById(s);
        if (!el) continue;
        const t = el.getBoundingClientRect().top;
        if (t <= innerHeight * 0.35) {
          id = s;
          top = t;
        }
      }
      sessionStorage.setItem("static-return", JSON.stringify({ id, top, tv: !next }));
    } catch {}
    document.documentElement.classList.add("static-switching");
    setTimeout(() => location.reload(), 180);
  }

  return (
    <>
      <div className="scanlines" aria-hidden="true" />
      <div className="tv" ref={tv} aria-hidden="true">
        <span className="tv-snow" />
        <span className="tv-roll" />
        <span className="tv-lines" />
        <span className="tv-frame-glass" />
        <span className="tv-frame" />
        {burst ? (
          <span className="tv-burst" key={burst}>
            <span className="tv-osd">CH 03</span>
          </span>
        ) : null}
      </div>
      <button
        className={`static-switch ${calm ? "" : "off"}`}
        onClick={toggle}
        aria-pressed={calm}
        aria-label="Static mode: less motion"
        title={calm ? "Static mode is on: less motion. Switch off for the full animated site." : "Static mode: switch on for less motion"}
      >
        <span className="static-word" aria-hidden="true">STATIC</span> <span className="slot" aria-hidden="true"><span className="knob" /></span>
      </button>
    </>
  );
}
