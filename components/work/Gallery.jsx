// Chapter 03: the Gallery. Finished work, shown straight away with no pack to open, so
// anyone (recruiters especially) can see it and click through to the case study.
// Projects appear here when they have section: "gallery" in data/site.js. A project with
// a phone screenshot (screen) is shown in a phone; otherwise its art (or image) is framed.
import Link from "next/link";
import Reveal from "../Reveal";
import Decode from "../Decode";
import PhoneFrame from "../PhoneFrame";
import { asset } from "@/lib/asset";
import { projects } from "@/data/site";

const shown = projects.filter((p) => p.section === "gallery");

export default function Gallery() {
  return (
    <section className="chapter gallery" id="work" aria-labelledby="gallery-title">
      <div className="chapter-head">
        <Decode text="Work / Gallery" />
        <Decode text="Chapter 03" />
      </div>
      <Reveal as="h2" id="gallery-title" className="display center">Selected work.</Reveal>

      <ul className="gallery-list">
        {shown.map((p, i) => (
          <li key={p.slug}>
            <Reveal className="exhibit lit" delay={i * 120} style={{ "--hue": p.hue }}>
              <Link className="exhibit-link" href={`/work/${p.slug}/`} aria-label={`${p.title}: open the case study`}>
                <div className="exhibit-stage" aria-hidden="true">
                  {p.screen ? (
                    <PhoneFrame src={p.screen} size="clamp(190px, 17vw, 236px)" />
                  ) : (
                    <div className="exhibit-art">
                      <img src={asset(p.art || p.image)} alt="" loading="lazy" draggable="false" />
                    </div>
                  )}
                </div>
                <div className="exhibit-text">
                  <p className="pill">{[p.type, p.year].filter(Boolean).join(" · ")}</p>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  {p.tools?.length ? <ul className="chips">{p.tools.map((t) => <li key={t}>{t}</li>)}</ul> : null}
                  <span className="exhibit-cta">View the case study <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
