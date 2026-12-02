"use client";

// A phone that holds several screens: swipe or scroll sideways inside it (or use the
// arrows and dots) to move between them. The arrows glide the screen over with a soft
// ease, and the words beside it slide and fade in from the same side.
//   items – [{ title, text, image, alt }]
//   first – the number of the first item (so steps can read 03, 04)
//   total – the number to count up to (defaults to the number of items)
//   status – colour of a status bar above the screens, so the notch sits on it
//            (for screenshots taken without the phone's own status bar)
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

const pad = (n) => String(n).padStart(2, "0");
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function PhoneCarousel({ items, label = "Screens", first = 1, total, status }) {
  const track = useRef(null);
  const glide = useRef(0);
  const [at, setAt] = useState(0);
  const [dir, setDir] = useState(1);

  // Which screen is showing, from the track's scroll position (swipes and trackpads).
  useEffect(() => {
    const t = track.current;
    if (!t) return;
    let raf = 0;
    const onScroll = () => {
      if (glide.current) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const i = Math.round(t.scrollLeft / Math.max(1, t.clientWidth));
        setAt((old) => {
          if (i !== old) setDir(i > old ? 1 : -1);
          return i;
        });
      });
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      t.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      cancelAnimationFrame(glide.current);
    };
  }, []);

  function go(i) {
    const t = track.current;
    const to = Math.max(0, Math.min(items.length - 1, i));
    if (to === at) return;
    setDir(to > at ? 1 : -1);
    setAt(to);
    const end = to * t.clientWidth;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      t.scrollLeft = end;
      return;
    }
    // our own glide, so it eases in and out the same in every browser
    cancelAnimationFrame(glide.current);
    const start = t.scrollLeft;
    const t0 = performance.now();
    const ms = 650;
    t.style.scrollSnapType = "none";
    const step = (now) => {
      const k = Math.min(1, (now - t0) / ms);
      t.scrollLeft = start + (end - start) * ease(k);
      if (k < 1) glide.current = requestAnimationFrame(step);
      else {
        glide.current = 0;
        t.style.scrollSnapType = "";
      }
    };
    glide.current = requestAnimationFrame(step);
  }

  const now = items[at] || items[0];
  return (
    <div className="carousel" role="group" aria-roledescription="carousel" aria-label={label}>
      <div className={`phone carousel-phone is-tall-screen ${status ? "has-status" : ""}`} style={status ? { "--status": status } : undefined}>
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
        <div key={at} className={`carousel-copy ${dir > 0 ? "from-right" : "from-left"}`}>
          <p className="carousel-count" aria-hidden="true">{pad(first + at)} / {pad(total || first + items.length - 1)}</p>
          <h3 aria-live="polite">{now.title}</h3>
          <p>{now.text}</p>
        </div>
        <div className="carousel-controls">
          <button type="button" className="round" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous">‹</button>
          <span className="carousel-dots">
            {items.map((x, i) => (
              <button key={x.title} type="button" className={i === at ? "is-on" : ""} onClick={() => go(i)} aria-label={`Show ${x.title}`} aria-current={i === at ? "true" : undefined} />
            ))}
          </span>
          <button type="button" className="round" onClick={() => go(at + 1)} disabled={at === items.length - 1} aria-label="Next">›</button>
        </div>
        <p className="carousel-hint" aria-hidden="true">Swipe inside the phone, or use the arrows</p>
      </div>
    </div>
  );
}
