// A project's case study, drawn entirely from its entry in data/site.js.
// Used both when a card opens into a project and on the project's own page.
// Any part with no content is left out. Screens (tall steps, the coded screens) are
// shown inside a phone; the coded screens swipe sideways inside one phone. The longer
// story parts (why, personas, journey, chapters...) live in CaseParts.jsx.
import { asset } from "@/lib/asset";
import PhoneFrame from "../PhoneFrame";
import PhoneCarousel from "./PhoneCarousel";
import { CaseTitle, Chapter, Audience, Personas, Journey, Goals, Sources } from "./CaseParts";
import CaseSimple from "./CaseSimple";

const url = (href) => (/^https?:/.test(href) ? href : asset(href));
const id = (p, s) => `${p.slug}-${s}`;

function Links({ project }) {
  if (!project.links?.length) return null;
  return (
    <div className="case-links">
      {project.links.map((l, i) => (
        <a key={l.href} className={`btn ${i ? "" : "primary"}`} href={url(l.href)} target="_blank" rel="noreferrer">
          {l.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

export default function CaseStudy({ project: p, titleId }) {
  // a calmer, template-like layout for projects that ask for it
  if (p.layout === "simple") return <CaseSimple project={p} titleId={titleId} />;
  return (
    <article className="case" style={{ "--hue": p.hue }}>
      <header className="case-top">
        <p className="pill">{[p.type, p.year].filter(Boolean).join(" · ")}</p>
        <h1 className="display" id={titleId}>{p.title}</h1>
        <p className="lede">{p.intro || p.summary}</p>
        {p.shows ? <p className="case-shows"><span aria-hidden="true">✦ </span>{p.shows}</p> : null}
      </header>

      <div className="case-scene">
        <figure className={`case-hero ${p.screen ? "is-phone" : ""}`} data-hero>
          {p.screen ? <PhoneFrame src={p.screen} alt={p.alt || ""} size="clamp(200px, 22vw, 290px)" lazy={false} /> : <img src={asset(p.art || p.image)} alt={p.alt || ""} />}
        </figure>
        <div className="case-side left">
          {p.role ? (
            <section className="case-panel lit" data-in aria-labelledby={id(p, "role")}>
              <h2 id={id(p, "role")}>My role</h2>
              <p>{p.role}</p>
            </section>
          ) : null}
          {p.responsibilities?.length ? (
            <section className="case-panel lit" data-in aria-labelledby={id(p, "resp")}>
              <h2 id={id(p, "resp")}>What I did</h2>
              <ul className="case-list">
                {p.responsibilities.map((r) => <li key={r}>{r}</li>)}
              </ul>
            </section>
          ) : null}
        </div>
        <div className="case-side right">
          {p.objective ? (
            <section className="case-panel lit" data-in aria-labelledby={id(p, "goal")}>
              <h2 id={id(p, "goal")}>{p.objectiveTitle || "The problem"}</h2>
              <p>{p.objective}</p>
            </section>
          ) : null}
          {p.tools?.length ? (
            <section className="case-panel lit" data-in aria-labelledby={id(p, "tools")}>
              <h2 id={id(p, "tools")}>Tools</h2>
              <ul className="chips">{p.tools.map((t) => <li key={t}>{t}</li>)}</ul>
            </section>
          ) : null}
          <div data-in><Links project={p} /></div>
        </div>
      </div>

      {/* a wide look at the app, framed like the pixel pictures (bloom_09) */}
      {p.showcase ? (
        <figure className="case-shot case-showcase" data-in>
          <img src={asset(p.showcase.src)} alt={p.showcase.alt || ""} loading="lazy" />
          {p.showcase.tag ? <span className="tag" aria-hidden="true">{p.showcase.tag}</span> : null}
        </figure>
      ) : null}

      {/* the story first: why it was made, and who it's for */}
      {p.why ? <Chapter id={id(p, "why")} chapter={p.why} big /> : null}
      {p.audience ? <Audience id={id(p, "aud")} audience={p.audience} /> : null}
      {p.personas?.length ? <Personas id={id(p, "users")} personas={p.personas} note={p.personasNote} /> : null}
      {p.journey ? <Journey id={id(p, "journey")} journey={p.journey} /> : null}
      {p.goals ? <Goals id={id(p, "goals")} goals={p.goals} /> : null}

      {p.process?.length ? (
        <section className="case-block" aria-labelledby={id(p, "process")}>
          <CaseTitle id={id(p, "process")}>{p.processTitle || "The process"}</CaseTitle>
          <ol className="case-steps">
            {p.process.map((s, i) => (s.tall ? null : (
              <li key={s.title} className={!s.image ? "no-image" : undefined}>
                <div>
                  <span className="case-step-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                {s.image ? (
                  <figure className="case-shot">
                    <img src={asset(s.image)} alt={s.alt || ""} loading="lazy" />
                    {s.tag ? <span className="tag" aria-hidden="true">{s.tag}</span> : null}
                  </figure>
                ) : null}
              </li>
            )))}
          </ol>
          {/* steps that are phone screens share one phone you can click or swipe through */}
          {p.process.some((s) => s.tall) ? (
            <div className="case-step-phones">
              <PhoneCarousel
                items={p.process.filter((s) => s.tall)}
                label={`${p.processTitle || "The process"}: screens`}
                first={p.process.findIndex((s) => s.tall) + 1}
                total={p.process.length}
              />
            </div>
          ) : null}
        </section>
      ) : null}

      {p.chapters?.map((c, i) => <Chapter key={c.title} id={id(p, `ch${i}`)} chapter={c} />)}

      {p.palette ? (
        <section className="case-block case-palette" aria-labelledby={id(p, "pal")}>
          <div>
            <CaseTitle id={id(p, "pal")}>{p.palette.title}</CaseTitle>
            <p>{p.palette.text}</p>
            {p.palette.credit ? <small>{p.palette.credit}</small> : null}
          </div>
          <ul>
            {p.palette.colors.map((c) => (
              <li key={c.hex}>
                <span style={{ background: c.hex }} aria-hidden="true" />
                <strong>{c.name}</strong>
                <code>{c.hex}</code>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {p.screens?.items?.length || p.screens?.versions?.length ? (
        <section className="case-block" aria-labelledby={id(p, "scr")}>
          <CaseTitle id={id(p, "scr")}>{p.screens.title}</CaseTitle>
          {p.screens.versions?.length ? (
            // each version of the app gets its own phone, newest first
            p.screens.versions.map((v, i) => (
              <div key={v.label} className={`case-version ${i ? "is-older" : ""}`}>
                <div className="case-version-head">
                  <span className="case-version-tag">{v.label}</span>
                  {v.text ? <p>{v.text}</p> : null}
                </div>
                <PhoneCarousel items={v.items} label={`${p.screens.title}: ${v.label}`} status={v.status} />
              </div>
            ))
          ) : (
            <PhoneCarousel items={p.screens.items} label={p.screens.title} status={p.screens.status} />
          )}
        </section>
      ) : null}

      {p.results?.length ? (
        <section className="case-block" aria-labelledby={id(p, "res")}>
          <CaseTitle id={id(p, "res")}>{p.resultsTitle || "What I did"}</CaseTitle>
          <ul className="case-results">
            {p.results.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </section>
      ) : null}

      {p.decisions?.length ? (
        <section className="case-block" aria-labelledby={id(p, "dec")}>
          <CaseTitle id={id(p, "dec")}>Design decisions</CaseTitle>
          <ul className="case-decisions">
            {p.decisions.map((d) => (
              <li key={d.title} className="lit">
                <h3 className="deco">{d.title}</h3>
                <p>{d.text}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {p.gallery?.length ? (
        <section className="case-block" aria-labelledby={id(p, "gal")}>
          <CaseTitle id={id(p, "gal")}>{p.galleryTitle || "Gallery"}</CaseTitle>
          <ul className="case-gallery">
            {p.gallery.map((g) => (
              <li key={g.src}><img src={asset(g.src)} alt={g.alt} loading="lazy" /></li>
            ))}
          </ul>
        </section>
      ) : null}

      {p.outcome ? (
        <section className="case-outcome" aria-labelledby={id(p, "out")}>
          <CaseTitle id={id(p, "out")}>The outcome</CaseTitle>
          <p>{p.outcome}</p>
          <Links project={p} />
        </section>
      ) : null}
      {p.sources?.length ? <Sources id={id(p, "src")} sources={p.sources} /> : null}
    </article>
  );
}
