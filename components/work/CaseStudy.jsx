// A project's case study, drawn entirely from its entry in data/site.js.
// Used both when a card opens into a project and on the project's own page.
// Any part with no content is left out. Screens (tall steps, the coded screens) are
// shown inside a phone; the coded screens swipe sideways inside one phone. The longer
// story parts (why, personas, journey, chapters...) live in CaseParts.jsx.
import Link from "next/link";
import { asset } from "@/lib/asset";
import PhoneFrame from "../PhoneFrame";
import PhoneCarousel from "./PhoneCarousel";
import { CaseTitle, Chapter, Audience, Personas, Journey, Goals, Sources } from "./CaseParts";
import CaseSimple from "./CaseSimple";
import DitherImage from "./DitherImage";
import { projects } from "@/data/site";

const pad = (n) => String(n).padStart(2, "0");
// A project's number within its own group (Gallery or Working On), as on its page.
const caseNumber = (p) => {
  const group = projects.filter((q) => (q.section === "working") === (p.section === "working"));
  return group.findIndex((q) => q.slug === p.slug) + 1;
};
// The challenge line is the first sentence of the project's problem or goal; the rest
// of it opens the overview.
function firstSentence(text = "") {
  const m = text.match(/^(.+?[.!?])\s+(.*)$/s);
  return m ? [m[1], m[2]] : [text, ""];
}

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
  const [challenge, challengeRest] = firstSentence(p.objective);
  const group = projects.filter((q) => (q.section === "working") === (p.section === "working"));
  const num = caseNumber(p);
  const groupSize = group.length;
  // a status only when the data says so: a live link, or a project still being worked on
  const live = p.links?.some((l) => /^Open/.test(l.label));
  const status = live ? { kind: "live", label: "Live" } : p.section === "working" ? { kind: "wip", label: "Working on" } : null;
  const facts = [
    ["Type", p.type],
    ["Year", p.year],
    ["My role", p.role],
    ["Tools", p.tools?.join(", ")],
  ].filter(([, v]) => v);
  // the other case files: this group first, then the rest
  const related = [...group, ...projects.filter((q) => !group.includes(q))].filter((q) => q.slug !== p.slug && (q.art || q.image)).slice(0, 3);
  return (
    <article className="case" style={{ "--hue": p.hue }}>
      {/* the opening: the project as a file in a digital workspace. One window holds the
          big preview and the project's name; small panels hold the facts; then the
          challenge and the other case files. Only what the project's data has is shown. */}
      <header className="dash">
        <div className="dash-bar" aria-hidden="true">
          <i /><i /><i />
          <span>{p.slug.replace(/-/g, "_")}.case</span>
          {status ? <em className={`dash-status is-${status.kind}`}>{status.label}</em> : null}
          <b>File {pad(num)} / {pad(groupSize)}</b>
        </div>
        <div className="dash-top">
          <figure className={`dash-preview ${p.showcase ? "is-showcase" : p.screen ? "is-phone" : ""}`} data-hero>
            {p.showcase ? (
              <img src={asset(p.showcase.src)} alt={p.showcase.alt || ""} />
            ) : p.screen ? (
              <PhoneFrame src={p.screen} alt={p.alt || ""} size="clamp(180px, 17vw, 250px)" lazy={false} />
            ) : (
              <img src={asset(p.art || p.image)} alt={p.alt || ""} />
            )}
            {p.showcase?.tag ? <span className="tag" aria-hidden="true">{p.showcase.tag}</span> : null}
          </figure>
          <div className="dash-id">
            <p className="label dash-kicker">
              Case file {pad(num)}
            </p>
            <h1 className="display" id={titleId}>{p.title}</h1>
            <p className="dash-desc">{p.summary || p.intro}</p>
            {p.shows ? <p className="case-shows"><span aria-hidden="true">✦ </span>{p.shows}</p> : null}
            <Links project={p} />
          </div>
        </div>

        {facts.length ? (
          <dl className="dash-facts" style={{ "--n": facts.length }}>
            {facts.map(([k, v], i) => (
              <div key={k} className={`dash-fact ${k === "Tools" || k === "My role" ? "is-wide" : ""}`}>
                <dt><span aria-hidden="true">{pad(i + 1)}</span> {k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {challenge || related.length ? (
          <div className="dash-bottom">
            {challenge ? (
              <div className="dash-challenge">
                <span className="label">{p.objectiveTitle || "The challenge"}</span>
                <p>{challenge}</p>
              </div>
            ) : null}
            {related.length ? (
              <nav className="dash-related" aria-label="Other case files">
                <span className="label">Other files</span>
                <ul>
                  {related.map((q) => (
                    <li key={q.slug}>
                      <Link href={`/work/${q.slug}/`}>
                        <img src={asset(q.art || q.image)} alt="" loading="lazy" />
                        <span><strong>{q.short || q.title}</strong><small>{q.type}</small></span>
                        <i aria-hidden="true">→</i>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}
          </div>
        ) : null}
      </header>

      {/* a quiet line between the file and the story below it */}
      <div className="dash-load" aria-hidden="true">
        <span>Opening case file</span><i /><span>{p.slug.replace(/-/g, "_")}.case</span>
      </div>

      {/* the overview: the longer introduction, the rest of the challenge, what I did */}
      <section className="case-block case-overview" aria-labelledby={id(p, "over")}>
        <CaseTitle id={id(p, "over")}>Overview</CaseTitle>
        <div className="case-overview-grid">
          <div className="case-prose">
            {p.intro && p.intro !== p.summary ? <p>{p.intro}</p> : null}
            {challengeRest ? <p>{challengeRest}</p> : null}
          </div>
          <div className="case-overview-side" data-in>
            {p.responsibilities?.length ? (
              <>
                <p className="label">What I did</p>
                <ul className="case-list">
                  {p.responsibilities.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </>
            ) : null}
          </div>
        </div>
      </section>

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
                {s.image && s.dither ? (
                  <DitherImage src={s.image} alt={s.alt || ""} caption={s.short || s.alt || ""} tag={s.tag} />
                ) : s.image ? (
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
