"use client";

// Chapter 02: Selected work, laid out like a digital album (after the album interface
// Kiara used as inspiration). One project is featured: its artwork large, then its name,
// a short description, a couple of quiet pills and the way into the case study. Beside
// it, a soft panel lists the selected projects as small cards; picking one brings it
// into the feature (GSAP Flip moves the raised card, the feature crossfades).
// The artwork waits as a navy-and-lavender dithered print and decodes dot by dot when
// pointed at or focused (DitherLayer); on touch screens it decodes as it scrolls in.
// Projects appear here when they have section: "gallery" in data/site.js.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import Reveal from "../Reveal";
import Decode from "../Decode";
import PhoneFrame from "../PhoneFrame";
import DitherLayer from "./DitherLayer";
import { asset } from "@/lib/asset";
import { projects } from "@/data/site";

gsap.registerPlugin(Flip);

const shown = projects.filter((p) => p.section === "gallery");
const url = (href) => (/^https?:/.test(href) ? href : asset(href));
const thumb = (p) => p.art || p.image || p.screen;

function Art({ p, on }) {
  return p.screen ? (
    <PhoneFrame src={p.screen} size="clamp(190px, 16vw, 240px)">
      <DitherLayer src={p.screen} on={on} align="top" />
    </PhoneFrame>
  ) : (
    <div className="wk-card">
      <img src={asset(p.art || p.image)} alt="" draggable="false" />
      <DitherLayer src={p.art || p.image} on={on} />
    </div>
  );
}

export default function Gallery() {
  const [cur, setCur] = useState(0);
  const [hover, setHover] = useState(false);
  const [seen, setSeen] = useState(false);
  const feature = useRef(null);
  const list = useRef(null);
  const flip = useRef(null);
  const p = shown[cur];
  const live = p.links?.find((l) => /^Open/.test(l.label));
  const other = p.links?.find((l) => l !== live);
  const pills = [p.year, p.shows?.split(":")[0]].filter(Boolean);

  // touch screens have no hover: decode as the feature scrolls into view
  useEffect(() => {
    if (window.matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.5 });
    io.observe(feature.current);
    return () => io.disconnect();
  }, []);

  function pick(i) {
    if (i === cur) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    flip.current = reduce ? null : Flip.getState(list.current.querySelectorAll(".wk-item"));
    if (reduce) return setCur(i);
    gsap.to(feature.current.querySelectorAll(".wk-fade"), {
      opacity: 0,
      y: 10,
      duration: 0.28,
      ease: "power2.in",
      stagger: 0.04,
      onComplete: () => setCur(i),
    });
  }

  useLayoutEffect(() => {
    if (!flip.current) return;
    Flip.from(flip.current, { duration: 0.7, ease: "power3.inOut" });
    flip.current = null;
    gsap.fromTo(feature.current.querySelectorAll(".wk-fade"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.07 });
  }, [cur]);

  return (
    <section className="chapter gallery wk-section" id="work" aria-labelledby="gallery-title">
      <div className="chapter-head">
        <Decode text="Work / Gallery" />
        <Decode text="Chapter 02" />
      </div>
      <div className="wk-head">
        <Reveal as="h2" id="gallery-title" className="display">Selected work.</Reveal>
        <p className="wk-intro">Picked to show what I can build, and what I care about.</p>
      </div>

      <Reveal className="wk">
        <div
          className={`wk-feature ${hover ? "is-active" : ""}`}
          ref={feature}
          id="wk-feature"
          style={{ "--hue": p.hue }}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setHover(false)}
          onFocus={() => setHover(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHover(false)}
        >
          <Link className="wk-art wk-fade" href={`/work/${p.slug}/`} tabIndex={-1} aria-hidden="true">
            <Art key={p.slug} p={p} on={hover || seen} />
          </Link>
          <div className="wk-info">
            <p className="wk-type wk-fade">{p.type}</p>
            <h3 className="wk-title wk-fade">{p.galleryTitle || p.title}</h3>
            <p className="wk-desc wk-fade">{p.gallerySummary || p.summary}</p>
            {pills.length ? (
              <ul className="wk-pills wk-fade" aria-label="Details">
                {pills.map((t) => <li key={t}>{t}</li>)}
              </ul>
            ) : null}
            <div className="wk-actions wk-fade">
              <Link className="btn primary" href={`/work/${p.slug}/`}>
                View case study <span aria-hidden="true">→</span>
              </Link>
              {live || other ? (
                <a className="btn text" href={url((live || other).href)} target="_blank" rel="noreferrer">
                  {(live || other).label} <span aria-hidden="true">↗</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <nav className="wk-side" aria-label="Selected projects">
          <p className="wk-side-title">In this collection</p>
          <ul ref={list}>
            {shown.map((q, i) => (
              <li key={q.slug} className={`wk-item ${i === cur ? "is-on" : ""}`} data-flip-id={q.slug}>
                <button type="button" aria-pressed={i === cur} aria-controls="wk-feature" onClick={() => pick(i)}>
                  <img src={asset(thumb(q))} alt="" loading="lazy" />
                  <span>
                    <small>{q.type}</small>
                    <strong>{q.short || q.galleryTitle || q.title}</strong>
                  </span>
                  <i aria-hidden="true">›</i>
                </button>
              </li>
            ))}
          </ul>
          <a className="wk-more" href="#working-on">
            Still in the works <span aria-hidden="true">↓</span>
          </a>
        </nav>
      </Reveal>
    </section>
  );
}
