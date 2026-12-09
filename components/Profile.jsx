"use client";

// Chapter 03: About. A calmer, editorial layout with one focus at a time:
//   left   Kiara's character card (Kiwi as her avatar, then Designer / Class / Origin)
//   right  the intro, the first line of her story as a quote (the rest opens below it),
//          one main button (resume) and two quieter links, and a small "looking for" line
//   under the card, a compact Digital Toolkit: tools grouped by kind, no levels. Hovering,
//          focusing or tapping a tile shows its note in the description line, like a game
//          inventory. (Phones: card, intro, then the toolkit.)
// (Education, experience and awards live on the resume, not here.)
import { useState } from "react";
import Reveal from "./Reveal";
import Decode from "./Decode";
import ToolIcon from "./ToolIcon";
import { profile, toolkit } from "@/data/site";
import { asset } from "@/lib/asset";

// The story's first sentence is the quote; the rest opens under it.
function splitStory(story = "") {
  const i = story.indexOf(". ");
  return i < 0 ? [story, ""] : [story.slice(0, i + 1), story.slice(i + 2)];
}

const allTools = toolkit.flatMap((g) => g.tools.map((t) => ({ ...t, group: g.group })));

export default function Profile() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const [quote, rest] = splitStory(profile.story);
  const shown = allTools.find((t) => t.name === active);
  let n = 0;

  return (
    <section className="chapter profile ab" id="about" aria-labelledby="about-title">
      <div className="chapter-head">
        <Decode text="About / Profile" />
        <Decode text="Chapter 03" />
      </div>

      <div className="ab-top">
        <Reveal className="ab-card">
          <div className="ab-avatar">
            <img src={asset(profile.photo)} alt={profile.photoAlt || `Portrait of ${profile.name}`} draggable="false" />
            <span className="tag" aria-hidden="true">kiara_01 0.99</span>
          </div>
          <div className="ab-name">
            <span className="ab-first">{profile.shortName}</span>
            <span className="label">Player 01</span>
          </div>
          <dl className="ab-plate">
            <div><dt>Designer</dt><dd>{profile.name}</dd></div>
            <div><dt>Class</dt><dd>{profile.role}</dd></div>
            <div><dt>Origin</dt><dd>{profile.location}</dd></div>
          </dl>
        </Reveal>

        <div className="ab-main">
          <Reveal as="h2" id="about-title" className="display ab-title">
            <span className="about-hi">Hi! I'm {profile.shortName}.</span>
            <span className="about-sub">An interaction designer from {profile.location}.</span>
          </Reveal>
          <Reveal as="p" className="ab-lede" delay={80}>{profile.bio}</Reveal>

          {profile.story ? (
            <Reveal delay={140}>
              <div className={`ab-story ${open ? "is-open" : ""}`}>
              <p className="ab-quote">“{quote}”</p>
              {rest ? (
                <>
                  <div className="ab-story-rest" id="about-story" hidden={!open}>
                    <p>{rest}</p>
                  </div>
                  <button type="button" className="ab-story-toggle" aria-expanded={open} aria-controls="about-story" onClick={() => setOpen((o) => !o)}>
                    {open ? "Close the story" : "Read the story"} <span aria-hidden="true">{open ? "−" : "+"}</span>
                  </button>
                </>
              ) : null}
              </div>
            </Reveal>
          ) : null}

          <Reveal className="ab-actions" delay={200}>
            {profile.resume ? (
              <a className="btn primary" href={asset(profile.resume)} target="_blank" rel="noreferrer">
                Open my resume <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            <a className="btn text" href="#work">See my work <span aria-hidden="true">↑</span></a>
            <a className="btn text" href="#contact">Start a conversation</a>
          </Reveal>
          <p className="ab-seeking">
            <span className="ab-dot" aria-hidden="true" />
            {profile.seeking}
          </p>
        </div>

        <Reveal className="ab-kit" id="skills" role="group" aria-labelledby="skills-title">
          <div className="ab-kit-head">
            <h3 id="skills-title" className="ab-kit-title">Digital Toolkit</h3>
            <span className="label">Abilities unlocked</span>
          </div>
          <div className="ab-groups" onMouseLeave={() => setActive(null)}>
            {toolkit.map((g) => (
              <div className="ab-group" key={g.group}>
                <p className="label ab-group-name">{g.group}</p>
                <ul className="ab-tiles">
                  {g.tools.map((t) => {
                    n += 1;
                    return (
                      <li key={t.name} style={{ "--i": n }}>
                        <button
                          type="button"
                          className={`ab-tile ${active === t.name ? "is-on" : ""}`}
                          onMouseEnter={() => setActive(t.name)}
                          onFocus={() => setActive(t.name)}
                          onClick={() => setActive(t.name)}
                        >
                          <span className="ab-tile-id" aria-hidden="true">{String(n).padStart(2, "0")}</span>
                          <span className="ab-icon"><ToolIcon icon={t.icon} /></span>
                          <span className="ab-tile-name">{t.name}</span>
                          <span className="sr-only">{t.note ? `: ${t.note}` : `: ${g.group}`}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          <p className="ab-desc" aria-hidden="true">
            <span className="ab-desc-arrow">▸</span>
            {shown ? (
              <>
                <strong>{shown.name}</strong>
                <span>{shown.note || `${shown.group} tool`}</span>
              </>
            ) : (
              <span>Hover or tap a tool to read about it.</span>
            )}
          </p>
        </Reveal>
      </div>

    </section>
  );
}
