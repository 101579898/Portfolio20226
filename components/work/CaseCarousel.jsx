"use client";

// A project's gallery as a centred strip, like the "album details" row in Kiara's
// album-interface inspiration: the current picture in the middle, its neighbours
// faded at the sides, arrows (and the arrow keys) to move, and a small caption bar
// underneath with the picture's description. Clicking a side picture brings it in.
//   items – [{ src, alt }]   label – the gallery's name, for screen readers
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

export default function CaseCarousel({ items, label }) {
  const [cur, setCur] = useState(0);
  const [x, setX] = useState(0);
  const track = useRef(null);
  const view = useRef(null);
  const go = (i) => setCur(Math.max(0, Math.min(items.length - 1, i)));

  // slide the strip so the current picture sits in the middle
  useEffect(() => {
    function place() {
      const li = track.current.children[cur];
      if (!li) return;
      setX(view.current.clientWidth / 2 - (li.offsetLeft + li.offsetWidth / 2));
    }
    place();
    const ro = new ResizeObserver(place);
    ro.observe(view.current);
    const imgs = [...track.current.querySelectorAll("img")];
    imgs.forEach((im) => im.addEventListener("load", place));
    return () => {
      ro.disconnect();
      imgs.forEach((im) => im.removeEventListener("load", place));
    };
  }, [cur]);

  function keys(e) {
    if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
  }

  return (
    <div className="ccar" role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={keys}>
      <div className="ccar-view" ref={view}>
        <ul className="ccar-track" ref={track} style={{ transform: `translateX(${x}px)` }}>
          {items.map((g, i) => (
            <li key={g.src} className={i === cur ? "is-on" : undefined} aria-hidden={i !== cur}>
              <button type="button" tabIndex={-1} onClick={() => go(i)} aria-label={i === cur ? undefined : `Show picture ${i + 1}`}>
                <img src={asset(g.src)} alt={i === cur ? g.alt : ""} loading="lazy" draggable="false" />
              </button>
            </li>
          ))}
        </ul>
        {items.length > 1 ? (
          <>
            <button type="button" className="ccar-arrow is-prev" onClick={() => go(cur - 1)} disabled={cur === 0} aria-label="Previous picture">‹</button>
            <button type="button" className="ccar-arrow is-next" onClick={() => go(cur + 1)} disabled={cur === items.length - 1} aria-label="Next picture">›</button>
          </>
        ) : null}
      </div>
      <div className="ccar-bar">
        <p aria-live="polite">{items[cur].alt}</p>
        <span aria-hidden="true">{String(cur + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
      </div>
    </div>
  );
}
