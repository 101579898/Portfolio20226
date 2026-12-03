"use client";

// Chapter 03: About (after the Gallery), on one screen. Left: the profile card and skills. Right: who Kiara
// is, her design philosophy, a pixel message box that opens to tell where that passion
// comes from, and one click to open her resume. (Education, experience and awards live
// on the resume, not here.)
import { useState } from "react";
import Reveal from "./Reveal";
import Decode from "./Decode";
import PixelArt from "./PixelArt";
import { profile, skills } from "@/data/site";
import { asset } from "@/lib/asset";

const MAX = 10;

function Window({ title, className = "", children }) {
  return (
    <div className={`win lit ${className}`}>
      <div className="win-bar" aria-hidden="true">
        <span>{title}</span>
        <i /><i /><i />
      </div>
      <div className="win-body">{children}</div>
    </div>
  );
}

export default function Profile() {
  const [open, setOpen] = useState(false);

  return (
    <section className="chapter profile" id="about" aria-labelledby="about-title">
      <div className="chapter-head">
        <Decode text="About / Profile" />
        <Decode text="Chapter 03" />
      </div>

      <div className="profile-grid">
        <div className="profile-story">
          <Reveal as="h2" id="about-title" className="display">
            <span className="about-hi">Hi! I'm {profile.shortName}.</span>
            <span className="about-sub">An interaction designer from {profile.location}.</span>
          </Reveal>
          <Reveal as="p" className="lede" delay={80}>{profile.bio}</Reveal>

          {profile.story ? (
            <Reveal delay={140}>
              <div className={`story-box ${open ? "is-open" : ""}`}>
                <button type="button" className="story-toggle" aria-expanded={open} aria-controls="about-story" onClick={() => setOpen((o) => !o)}>
                  <span>{open ? "Where it comes from" : "Where does that come from?"}</span>
                  <span className="story-caret" aria-hidden="true" />
                </button>
                <div className="story-body" id="about-story" hidden={!open}>
                  <p>{profile.story}</p>
                </div>
              </div>
            </Reveal>
          ) : null}

          <Reveal className="about-actions" delay={200}>
            {profile.resume ? (
              <a className="btn primary" href={asset(profile.resume)} target="_blank" rel="noreferrer">
                Open my resume <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            <a className="btn" href="#work">See my work <span aria-hidden="true">↑</span></a>
            <a className="btn text" href="#contact">Start a conversation</a>
          </Reveal>
          <p className="about-seeking">
            <span className="seeking-dot" aria-hidden="true" />
            {profile.seeking}
          </p>
        </div>

        <div className="profile-side">
          <div className="id-card">
            <Window title="kiara.profile">
              <div className="id-portrait">
                {profile.photo ? (
                  <>
                    <img src={asset(profile.photo)} alt={profile.photoAlt || `Portrait of ${profile.name}`} draggable="false" />
                    <span className="tag" style={{ top: "8px", left: "8px" }} aria-hidden="true">kiara_01 0.99</span>
                  </>
                ) : (
                  <PixelArt src="/img/lily.svg" className="portrait-art" tags={[{ text: "kiara_01 0.99", style: { top: "8px", left: "8px" } }]} />
                )}
              </div>
              <dl className="callouts">
                <div><dt>[ Designer ]</dt><dd>{profile.name}</dd></div>
                <div><dt>[ Class ]</dt><dd>{profile.role}</dd></div>
                <div><dt>[ Origin ]</dt><dd>{profile.location}</dd></div>
              </dl>
            </Window>
          </div>

          <div className="stats" id="skills" role="group" aria-labelledby="skills-title">
            <div className="stats-head">
              <h3 id="skills-title" className="deco">Skills</h3>
              <span className="label">Player stats</span>
            </div>
            <ul className="xp-list">
              {skills.map((skill) => (
                <li key={skill.name} className="xp-row" title={skill.note}>
                  <span className="xp-tile" aria-hidden="true">{skill.short}</span>
                  <div className="xp-main">
                    <div className="xp-top">
                      <strong>{skill.name}</strong>
                      <span className="xp-level" aria-hidden="true">LV {String(skill.level).padStart(2, "0")}</span>
                    </div>
                    <div className="xp-bar" role="img" aria-label={`${skill.name}: level ${skill.level} of ${MAX}`}>
                      <span className="xp-fill" style={{ transform: `scaleX(${skill.level / MAX})` }} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
