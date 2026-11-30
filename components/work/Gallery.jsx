"use client";

// Chapter 03: the Gallery, a small digital archive of finished work. It is shown straight
// away with no pack to open, so anyone (recruiters especially) can see the work and click
// through to its case study. Each project is a "specimen": clean on its own, and pointing
// at it rebuilds the picture out of pink-lit pixels (PixelHover) inside a selection box.
// Projects appear here when they have section: "gallery" in data/site.js. A project with
// a phone screenshot (screen) is shown in a phone; otherwise its art (or image) is shown.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Reveal from "../Reveal";
import Decode from "../Decode";
import PhoneFrame from "../PhoneFrame";
import PixelHover from "./PixelHover";
import { asset } from "@/lib/asset";
import { projects } from "@/data/site";

const shown = projects.filter((p) => p.section === "gallery");
const pad = (n) => String(n).padStart(2, "0");

function Specimen({ p, n }) {
  const root = useRef(null);
  const [active, setActive] = useState(false);
  const [from, setFrom] = useState(null);
  const [coords, setCoords] = useState("X: 050.0  Y: 050.0");

  // Touch screens have no hover: play the effect once as the project scrolls into view.
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    let t = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setFrom({ x: 0.5, y: 0.3 });
        setActive(true);
        t = setTimeout(() => setActive(false), 1900);
      },
      { threshold: 0.6 }
    );
    io.observe(root.current);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);

  function point(e) {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    setCoords(`X: ${(x * 100).toFixed(1).padStart(5, "0")}  Y: ${(y * 100).toFixed(1).padStart(5, "0")}`);
    if (!active) setFrom({ x, y });
  }

  const picture = p.screen ? (
    <PhoneFrame src={p.screen} size="clamp(200px, 18vw, 250px)">
      <PixelHover src={p.screen} active={active} from={from} />
    </PhoneFrame>
  ) : (
    <div className="specimen-art">
      <img src={asset(p.art || p.image)} alt="" loading="lazy" draggable="false" />
      <PixelHover src={p.art || p.image} active={active} from={from} />
    </div>
  );

  return (
    <Reveal className="specimen" delay={n * 120}>
      <Link
        ref={root}
        className={`specimen-link ${active ? "is-active" : ""}`}
        style={{ "--hue": p.hue }}
        href={`/work/${p.slug}/`}
        aria-label={`${p.title}: open the project`}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          point(e);
          setActive(true);
        }}
        onPointerMove={point}
        onPointerLeave={(e) => e.pointerType === "mouse" && setActive(false)}
        onFocus={() => {
          setFrom({ x: 0.5, y: 0.4 });
          setActive(true);
        }}
        onBlur={() => setActive(false)}
      >
        <div className="specimen-stage" aria-hidden="true">
          <span className="specimen-tag">Specimen {pad(n + 1)}<br />{p.type}</span>
          <span className="specimen-coords">{coords}<br />Z: {pad(n + 1)}</span>
          <div className="specimen-frame">
            {picture}
            <span className="handles">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</span>
          </div>
          <span className="specimen-name">{p.short || p.title}</span>
        </div>
        <div className="specimen-text">
          <p className="specimen-meta">No. {pad(n + 1)} · {p.year}</p>
          <h3>{p.title}</h3>
          <p>{p.summary}</p>
          <span className="specimen-cta">Open the project <span aria-hidden="true">→</span></span>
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
        <Decode text="Chapter 03" />
      </div>
      <Reveal as="h2" id="gallery-title" className="display center">Selected work.</Reveal>
      <p className="gallery-sub" aria-hidden="true">Digital work archive · {pad(shown.length)} specimens</p>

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
