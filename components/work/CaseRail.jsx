"use client";

// The case study's guide: a slim column on the left that stays in view while you read.
// It lists every part of the case study, numbered; a thin line fills as you go, the part
// you're reading glows, and any part can be jumped to. On phones and tablets it becomes a
// small "where am I" button at the bottom that opens the same list. The parts are read
// from the page itself, so each project lists only what it actually has.
import { useEffect, useRef, useState } from "react";
import { scrollToId } from "@/lib/scroll";

const pad = (n) => String(n).padStart(2, "0");
const STAR = "M50 0 Q53 47 100 50 Q53 53 50 100 Q47 53 0 50 Q47 47 50 0 Z";

export default function CaseRail() {
  const [parts, setParts] = useState([]);
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const list = useRef(null);

  useEffect(() => {
    const article = document.querySelector(".case-page article.case");
    if (!article) return;
    const found = [...article.children].filter((el) => el.matches("section"));
    setParts(
      found.map((el, i) => {
        if (!el.id) el.id = `part-${pad(i + 1)}`;
        const h = el.querySelector("h2");
        return { id: el.id, label: (h?.querySelector(".case-tab-text") || h)?.textContent.trim() || `Part ${i + 1}` };
      })
    );

    let raf = 0;
    function update() {
      raf = 0;
      const line = innerHeight * 0.4;
      let pos = -1;
      found.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        if (r.top <= line) pos = i + Math.min(0.999, (line - r.top) / Math.max(r.height, 1));
      });
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) pos = found.length - 1;
      const now = Math.max(0, Math.floor(pos));
      setCurrent(now);
      // the line fills down to the part you're reading
      list.current?.style.setProperty("--fill", Math.max(0, Math.min(1, (pos + 0.5) / found.length)).toFixed(3));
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

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };
  const items = (cls) =>
    parts.map((p, i) => (
      <li key={p.id} className={i < current ? "is-past" : undefined}>
        <a href={`#${p.id}`} onClick={(e) => go(e, p.id)} aria-current={i === current ? "true" : undefined} className={cls}>
          <i>{pad(i + 1)}</i> <span>{p.label}</span>
        </a>
      </li>
    ));

  return (
    <aside className="case-rail-col">
      {parts.length > 1 ? (
        <>
          <nav className="case-rail" aria-label="Parts of this case study">
            <p className="label case-rail-title">Case file</p>
            <ol ref={list}>{items()}</ol>
          </nav>

          <div className={`case-rail-mini ${open ? "is-open" : ""}`}>
            <button type="button" className="case-rail-now" aria-expanded={open} aria-controls="case-rail-list" onClick={() => setOpen((o) => !o)}>
              <svg viewBox="0 0 100 100" aria-hidden="true"><path d={STAR} /></svg>
              <span><i>{pad(current + 1)}/{pad(parts.length)}</i> {parts[current]?.label}</span>
              <span className="sr-only">: show all parts</span>
            </button>
            <ol id="case-rail-list" className="case-rail-list" hidden={!open}>{items()}</ol>
          </div>
        </>
      ) : null}
    </aside>
  );
}
