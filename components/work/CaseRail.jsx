"use client";

// The case study's guide, in the same language as the star rail on the home page: a thin
// line down the right edge with one stop per part of the case study, and the star riding
// to the part you're reading (its name shows beside it). Every stop jumps to its part.
// On phones and tablets it becomes a small "where am I" button at the bottom that opens
// the list. The parts are read from the page itself, so each project lists only what it has.
import { useEffect, useRef, useState } from "react";
import { scrollToId } from "@/lib/scroll";

const pad = (n) => String(n).padStart(2, "0");

export default function CaseRail() {
  const [parts, setParts] = useState([]);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const star = useRef(null);
  const els = useRef([]);

  useEffect(() => {
    const article = document.querySelector(".case-page article.case");
    if (!article) return;
    const found = [...article.children].filter((el) => el.matches("section, .case-scene, .cs-part"));
    els.current = found;
    setParts(
      found.map((el, i) => {
        if (!el.id) el.id = `part-${pad(i + 1)}`;
        const h = el.querySelector("h2");
        const label = el.matches(".case-scene") ? "Overview" : (h?.querySelector(".case-tab-text") || h)?.textContent.trim() || `Part ${i + 1}`;
        return { id: el.id, label };
      })
    );

    let raf = 0;
    function update() {
      raf = 0;
      const line = innerHeight * 0.42;
      let pos = 0;
      found.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        if (r.top <= line) pos = i + Math.min(0.999, (line - r.top) / Math.max(r.height, 1));
      });
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) pos = found.length - 1;
      if (star.current) star.current.style.transform = `translateY(${(Math.min(pos, found.length - 1) / Math.max(1, found.length - 1)) * 100}%)`;
      setCurrent(Math.min(found.length - 1, Math.floor(pos)));
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  if (parts.length < 2) return null;

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <nav className="star-rail case-rail" aria-label="Parts of this case study" style={{ "--n": parts.length }}>
        <span className="star-rail-track" aria-hidden="true">
          <span className="star-rail-mover" ref={star}>
            <svg viewBox="0 0 100 100"><path d="M50 0 Q53 47 100 50 Q53 53 50 100 Q47 53 0 50 Q47 47 50 0 Z" /></svg>
          </span>
        </span>
        {parts.map((p, i) => (
          <a key={p.id} href={`#${p.id}`} onClick={(e) => go(e, p.id)} aria-current={i === current ? "true" : undefined} className={i < current ? "is-past" : undefined}>
            <span className="star-rail-label" key={i === current ? `now-${i}` : p.id}><i>{pad(i + 1)}</i> {p.label}</span>
          </a>
        ))}
      </nav>

      <div className={`case-rail-mini ${open ? "is-open" : ""}`}>
        <button type="button" className="case-rail-now" aria-expanded={open} aria-controls="case-rail-list" onClick={() => setOpen((o) => !o)}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0 Q53 47 100 50 Q53 53 50 100 Q47 53 0 50 Q47 47 50 0 Z" /></svg>
          <span><i>{pad(current + 1)}/{pad(parts.length)}</i> {parts[current]?.label}</span>
          <span className="sr-only">: show all parts</span>
        </button>
        <ol id="case-rail-list" className="case-rail-list" hidden={!open}>
          {parts.map((p, i) => (
            <li key={p.id}>
              <a href={`#${p.id}`} onClick={(e) => go(e, p.id)} aria-current={i === current ? "true" : undefined}>
                <i>{pad(i + 1)}</i> {p.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
