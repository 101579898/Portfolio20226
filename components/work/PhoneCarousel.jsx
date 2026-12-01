"use client";

// A phone that holds several screens: swipe or scroll sideways inside it (or use the
// arrows and dots) to move between them. The caption beside it follows the screen.
//   items – [{ title, text, image, alt }]
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

export default function PhoneCarousel({ items, label = "Screens" }) {
  const track = useRef(null);
  const [at, setAt] = useState(0);

  // Which screen is showing, from the track's scroll position.
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setAt(Math.round(t.scrollLeft / Math.max(1, t.clientWidth))));
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      t.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  function go(i) {
    const t = track.current;
    const to = Math.max(0, Math.min(items.length - 1, i));
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollTo({ left: to * t.clientWidth, behavior: calm ? "auto" : "smooth" });
    setAt(to);
  }

  const now = items[at] || items[0];
  return (
    <div className="carousel" role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="phone carousel-phone is-tall-screen">
        <div className="phone-screen">
          <div
            className="carousel-track"
            ref={track}
            tabIndex={0}
            aria-label={`${label}: swipe or use the arrow keys`}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1); }
              if (e.key === "ArrowLeft") { e.preventDefault(); go(at - 1); }
            }}
          >
            {items.map((x, i) => (
              <img key={x.title} src={asset(x.image)} alt={x.alt || x.title} loading="lazy" draggable="false" aria-hidden={i !== at} />
            ))}
          </div>
        </div>
        <span className="phone-island" aria-hidden="true" />
      </div>
      <div className="carousel-text">
        <p className="carousel-count" aria-hidden="true">{String(at + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</p>
        <h3 aria-live="polite">{now.title}</h3>
        <p>{now.text}</p>
        <div className="carousel-controls">
          <button type="button" className="round" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous screen">‹</button>
          <span className="carousel-dots">
            {items.map((x, i) => (
              <button key={x.title} type="button" className={i === at ? "is-on" : ""} onClick={() => go(i)} aria-label={`Show ${x.title}`} aria-current={i === at ? "true" : undefined} />
            ))}
          </span>
          <button type="button" className="round" onClick={() => go(at + 1)} disabled={at === items.length - 1} aria-label="Next screen">›</button>
        </div>
        <p className="carousel-hint" aria-hidden="true">Swipe inside the phone, or use the arrows</p>
      </div>
    </div>
  );
}
