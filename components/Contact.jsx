"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import Decode from "./Decode";
import Signature from "./Signature";
import Waves from "./Waves";
import MiniPlayer from "./MiniPlayer";
import { profile } from "@/data/site";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  }

  return (
    <section className="chapter contact" id="contact" aria-labelledby="contact-title">
      <Reveal className="chapter-head">
        <Decode text="Contact / Transmission" />
        <Decode text="Chapter 05" />
      </Reveal>

      <Reveal as="h2" id="contact-title" className="display huge">
        Let's work together.
      </Reveal>
      <div className="contact-row">
        <div className="contact-main">
          <Reveal as="p" className="lede" delay={80}>{profile.seeking}</Reveal>
          <Reveal className="contact-actions" delay={140}>
            <a className="btn primary" href={`mailto:${profile.email}`}>✦ Email me</a>
            <button className="btn" onClick={copyEmail}>
              {copied ? "Copied!" : "Copy email address"}
            </button>
            <span className="sr-only" role="status">{copied ? "Email address copied" : ""}</span>
          </Reveal>
        </div>
        <Reveal className="contact-art" delay={200}>
          <MiniPlayer />
        </Reveal>
      </div>

      <Reveal as="dl" className="contact-links" delay={200}>
        <div>
          <dt>[ EMAIL ]</dt>
          <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
        </div>
        <div>
          <dt>[ LINKEDIN ]</dt>
          <dd><a href={profile.linkedin.url} target="_blank" rel="noreferrer">{profile.linkedin.label}</a></dd>
        </div>
        <div>
          <dt>[ GITHUB ]</dt>
          <dd><a href={profile.github.url} target="_blank" rel="noreferrer">{profile.github.label}</a></dd>
        </div>
      </Reveal>

      {/* the signal waves from the first version, flowing behind the signature */}
      <div className="contact-sign">
        <Waves />
        <Signature name={profile.name} />
        <p className="contact-creed">Clear, accessible, and friendly to real people.</p>
      </div>

      <footer className="footer">
        <span>© 2026 {profile.name}</span>
        <span>Designed and built in digi-space</span>
      </footer>
    </section>
  );
}
