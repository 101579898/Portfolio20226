"use client";

// The playlist, small, in Contact where the bloom_09 lotus was: framed the same way,
// with a lavender CD that turns only while music plays, above Spotify's own compact
// player (play, pause and the current song). Nothing plays on its own, and nothing loads from Spotify until
// the bottom of the page is near. If Spotify can't load, a link opens it there.
import { useEffect, useRef, useState } from "react";
import { loadSpotify, spotifyUri } from "@/lib/spotify";
import { music } from "@/data/site";

export default function MiniPlayer() {
  const root = useRef(null);
  const host = useRef(null);
  const controller = useRef(null);
  const [status, setStatus] = useState("waiting"); // waiting | loading | ready | failed
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let gone = false;
    let timer = 0;

    function setUp() {
      setStatus("loading");
      timer = setTimeout(() => !gone && setStatus((s) => (s === "loading" ? "failed" : s)), 12000);
      loadSpotify()
        .then((api) => {
          if (gone || !host.current) return;
          // Spotify replaces this element with its player, so it must not belong to React.
          const slot = document.createElement("div");
          host.current.replaceChildren(slot);
          api.createController(slot, { uri: spotifyUri(music.url), width: "100%", height: 80 }, (c) => {
            if (gone) {
              c.destroy();
              return;
            }
            controller.current = c;
            const frame = host.current.querySelector("iframe");
            if (frame) frame.title = `Spotify playlist: ${music.title}`;
            c.addListener("ready", () => {
              clearTimeout(timer);
              if (!gone) setStatus("ready");
            });
            c.addListener("playback_update", ({ data }) => {
              if (gone) return;
              const on = !data.isPaused && !data.isBuffering;
              setPlaying(on);
              if (on) window.dispatchEvent(new Event("music:start"));
            });
          });
        })
        .catch(() => {
          clearTimeout(timer);
          if (!gone) setStatus("failed");
        });
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setUp();
      },
      { rootMargin: "500px 0px" }
    );
    io.observe(root.current);
    const hush = () => controller.current?.pause(); // the quote in the opening started playing
    window.addEventListener("quote:start", hush);
    return () => {
      gone = true;
      window.removeEventListener("quote:start", hush);
      clearTimeout(timer);
      io.disconnect();
      try {
        controller.current?.destroy();
      } catch {}
      controller.current = null;
    };
  }, []);

  return (
    <div className={`frame mini-player ${playing ? "is-playing" : ""} is-${status}`} id="playlist" ref={root} role="group" aria-label={`Music: ${music.title}`}>
      <span className="tag" aria-hidden="true">{playing ? "cd_09 playing" : "cd_09 0.96"}</span>
      <span className="mini-cd" aria-hidden="true"><i /></span>
      <div className="mini-body">
        <div className="mini-host" ref={host} />
        {status === "failed" ? (
          <a className="mini-fallback" href={music.url} target="_blank" rel="noreferrer">
            Open my playlist in Spotify <span aria-hidden="true">↗</span>
          </a>
        ) : status !== "ready" ? (
          <p className="mini-loading label">Tuning in…</p>
        ) : null}
      </div>
    </div>
  );
}
