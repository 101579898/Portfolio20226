"use client";

// Chapter 02: the Gallery, a small digital archive of finished work. It is shown straight
// away with no pack to open, so anyone (recruiters especially) can see the work and click
// through to its case study. Each project is a "specimen" in a square: its picture waits
// as a navy-and-lavender dithered print, and pointing at it (or focusing it) decodes it
// dot by dot into full colour (DitherLayer), inside a selection box.
// Projects appear here when they have section: "gallery" in data/site.js. A web app
// (screen) stands in a phone; anything else sits on a card the same height, so the two
// squares match. galleryTitle / gallerySummary keep both sides the same length.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Reveal from "../Reveal";
import Decode from "../Decode";
import PhoneFrame from "../PhoneFrame";
import DitherLayer, { STEPS } from "./DitherLayer";
import { asset } from "@/lib/asset";
import { projects } from "@/data/site";

const shown = projects.filter((p) => p.section === "gallery");
const pad = (n) => String(n).padStart(2, "0");

function Specimen({ p, n }) {
  const root = useRef(null);
  const [active, setActive] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [step, setStep] = useState(0);
  const [coords, setCoords] = useState({ x: "042.8", y: "119.3" });

  // Touch screens have no hover: the pixels part as the project scrolls into view.
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setReveal(true);
      },
      { threshold: 0.55 }
    );
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  function point(e) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.querySelector(".specimen-tile").getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    setCoords({ x: (x * 100).toFixed(1).padStart(5, "0"), y: (y * 140).toFixed(1).padStart(5, "0") });
  }

  const subject = p.screen ? (
    <PhoneFrame src={p.screen}>
      <DitherLayer src={p.screen} on={active || reveal} align="top" onStep={setStep} />
    </PhoneFrame>
  ) : (
    <div className="tile-card">
      <img src={asset(p.art || p.image)} alt="" loading="lazy" draggable="false" />
      <DitherLayer src={p.art || p.image} on={active || reveal} onStep={setStep} />
    </div>
  );

  return (
    <Reveal className="specimen" delay={n * 120}>
      <Link
        ref={root}
        className={`specimen-link ${active ? "is-active" : ""}`}
        style={{ "--hue": p.hue }}
        href={`/work/${p.slug}/`}
        aria-label={`${p.title}: open the case study`}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          point(e);
          setActive(true);
        }}
        onPointerMove={point}
        onPointerLeave={(e) => e.pointerType === "mouse" && setActive(false)}
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
      >
        <div className="specimen-tile" aria-hidden="true">
          <div className="tile-stage">{subject}</div>
          <span className="tile-lines" />
          <span className="tile-star t1">*</span>
          <span className="tile-star t2">*</span>
          <span className="specimen-tag">Specimen {pad(n + 1)}<br />{p.archive || p.type}</span>
          <span className="tag specimen-track">{`${p.slug.split("-")[0]}_${pad(n + 1)} ${[0.97, 0.94, 0.96][n % 3]}`}</span>
          <span className={`dither-badge ${step >= STEPS.length ? "is-clear" : ""}`}>{step >= STEPS.length ? "Decoded · colour" : `1-bit · ${STEPS[step]}px`}</span>
          <span className="specimen-coords">X: {coords.x}{"   "}Y: {coords.y}</span>
          <span className="tile-name">{p.short || p.galleryTitle || p.title}</span>
          <span className="handles">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</span>
        </div>
        <div className="specimen-text">
          <p className="specimen-meta">{[p.year, p.type].filter(Boolean).join(" · ")}</p>
          <h3>{p.galleryTitle || p.title}</h3>
          <p>{p.gallerySummary || p.summary}</p>
          {p.shows ? <p className="specimen-shows"><span aria-hidden="true">✦ </span>{p.shows.split(":")[0]}</p> : null}
          <span className="specimen-cta">View case study <span aria-hidden="true">↗</span></span>
        </div>
      </Link>
    </Reveal>
  );
}

export default function Gallery() {
  return (
    <section className="chapter gallery" id="work" aria-labelledby="gallery-title">
      <div className="chapter-head">
        <Decode text="Work / Gallery" />
        <Decode text="Chapter 02" />
      </div>
      <Reveal as="h2" id="gallery-title" className="display center">Selected work.</Reveal>
      <p className="gallery-sub" aria-hidden="true">Digital work archive · {pad(shown.length)} specimens</p>
      <p className="gallery-intro">Picked to show what I can build, and what I care about.</p>

      <div className="archive">
        <span className="archive-grid" aria-hidden="true" />
        <span className="archive-star s1" aria-hidden="true">*</span>
        <span className="archive-star s2" aria-hidden="true">*</span>
        <span className="archive-star s3" aria-hidden="true">*</span>
        <ul className="gallery-list">
          {shown.map((p, i) => (
            <li key={p.slug}>
              <Specimen p={p} n={i} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
