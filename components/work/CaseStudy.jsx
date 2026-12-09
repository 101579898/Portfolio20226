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
import CaseCarousel from "./CaseCarousel";
import Reveal from "../Reveal";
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
  // the whole collection, finished work first, with this file raised among them
  const files = [...projects.filter((q) => q.section !== "working"), ...projects.filter((q) => q.section === "working")].filter((q) => q.art || q.image);
  return (
    <article className="case" style={{ "--hue": p.hue }}>
      {/* the opening, laid out like a digital album (Kiara's album-interface inspiration):
          the project's cover and name in one soft panel, the collection beside it with this
          file raised, then the facts as a row of small cards and the challenge. Only what
          the project's data has is shown. */}
      <header className="alb">
        <div className="alb-main">
          <div className="dash-bar" aria-hidden="true">
            <i /><i /><i />
            <span>{p.slug.replace(/-/g, "_")}.case</span>
            <b>File {pad(num)} / {pad(groupSize)}</b>
          </div>
          <div className="alb-top">
            <figure className={`alb-cover ${p.showcase ? "is-showcase" : p.screen ? "is-phone" : ""}`} data-hero>
              {p.showcase ? (
                <img src={asset(p.showcase.src)} alt={p.showcase.alt || ""} />
              ) : p.screen ? (
                <PhoneFrame src={p.screen} alt={p.alt || ""} size="clamp(170px, 15vw, 230px)" lazy={false} />
              ) : (
                <img src={asset(p.art || p.image)} alt={p.alt || ""} />
              )}
              {p.showcase?.tag ? <span className="tag" aria-hidden="true">{p.showcase.tag}</span> : null}
            </figure>
            <div className="alb-id">
              <p className="alb-kicker">
                {status ? <em className={`dash-status is-${status.kind}`}>{status.label}</em> : null}
                <span>Case file {pad(num)}</span>
              </p>
              <h1 className="display" id={titleId}>{p.title}</h1>
              {p.year || p.type ? <p className="alb-sub">{[p.type, p.year].filter(Boolean).join(" · ")}</p> : null}
              <p className="alb-desc">{p.summary || p.intro}</p>
              {p.shows ? <p className="case-shows"><span aria-hidden="true">✦ </span>{p.shows}</p> : null}
              {p.links?.length ? (
                <div className="case-links">
                  <a className="btn primary" href={url(p.links[0].href)} target="_blank" rel="noreferrer">
                    {p.links[0].label} <span aria-hidden="true">↗</span>
                  </a>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {files.length > 1 ? (
          <nav className="alb-side" aria-label="Case files">
            <p className="alb-side-title">Select a file</p>
            <ul>
              {files.map((q, i) => (
                <li key={q.slug} className={q.slug === p.slug ? "is-here" : undefined}>
                  <Link href={`/work/${q.slug}/`} aria-current={q.slug === p.slug ? "page" : undefined}>
                    <b aria-hidden="true">{q.slug === p.slug ? "▸" : pad(i + 1)}</b>
                    <img src={asset(q.art || q.image)} alt="" loading="lazy" />
                    <span><small>{q.slug === p.slug ? "Now viewing" : q.type}</small><strong>{q.short || q.title}</strong></span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>

      {/* the dashboard: the facts as small information windows, then the challenge and
          the project's links (only the ones that exist) */}
      {facts.length ? (
        <dl className="alb-facts">
          {facts.map(([k, v], i) => (
            <div key={k} className={`alb-fact ${k === "Tools" || k === "My role" ? "is-wide" : ""}`}>
              <dt><i aria-hidden="true" /><span aria-hidden="true">{pad(i + 1)}</span> {k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {challenge || p.links?.length || p.gallery?.length ? (
        <div className="alb-row">
          {challenge ? (
            <div className="alb-win alb-challenge">
              <p className="alb-win-bar"><i aria-hidden="true" />{p.objectiveTitle || "The challenge"}</p>
              <p className="alb-challenge-text">{challenge}</p>
            </div>
          ) : null}
          {p.links?.length || p.gallery?.length ? (
            <nav className="alb-win alb-links" aria-label="Project links">
              <p className="alb-win-bar"><i aria-hidden="true" />Links</p>
              <ul>
                {p.links?.map((l) => (
                  <li key={l.href}>
                    <a href={url(l.href)} target="_blank" rel="noreferrer">{l.label} <span aria-hidden="true">↗</span></a>
                  </li>
                ))}
                {p.gallery?.length ? (
                  <li><a href={`#${id(p, "gal")}`}>{p.galleryHeading || "Gallery"} · {p.gallery.length} pictures <span aria-hidden="true">↓</span></a></li>
                ) : null}
              </ul>
            </nav>
          ) : null}
        </div>
      ) : null}

      {/* a quiet line between the file and the story below it */}
      <Reveal className="dash-load" aria-hidden="true">
        <span>Loading case file</span><i /><span className="dash-load-done">Ready</span>
      </Reveal>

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
          <CaseTitle id={id(p, "gal")}>{p.galleryHeading || "Gallery"}</CaseTitle>
          <CaseCarousel items={p.gallery} label={p.galleryHeading || "Gallery"} />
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
