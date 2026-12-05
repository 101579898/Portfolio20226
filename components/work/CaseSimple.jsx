// A calmer case study layout, after the project pages of clean portfolio templates:
// a big picture, a short overview row (role, year, tools), then a few short sections,
// each with a small label and heading on the left and the words on the right.
// Used when a project has layout: "simple" in data/site.js; everything is drawn from
// the same project entry as the full CaseStudy, just less of it.
import { asset } from "@/lib/asset";
import PhoneCarousel from "./PhoneCarousel";
import { CaseTitle } from "./CaseParts";

const url = (href) => (/^https?:/.test(href) ? href : asset(href));
const pad = (n) => String(n).padStart(2, "0");

function Links({ links }) {
  if (!links?.length) return null;
  return (
    <div className="case-links">
      {links.map((l, i) => (
        <a key={l.href} className={`btn ${i ? "" : "primary"}`} href={url(l.href)} target="_blank" rel="noreferrer">
          {l.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

// One section: label and heading on the left, content on the right.
function Part({ id, n, label, title, children }) {
  return (
    <section className="cs-part" aria-labelledby={id}>
      <div className="cs-part-head">
        <p className="cs-label">{pad(n)} / {label}</p>
        <CaseTitle id={id}>{title}</CaseTitle>
      </div>
      <div className="cs-part-body">{children}</div>
    </section>
  );
}

export default function CaseSimple({ project: p, titleId }) {
  const id = (s) => `${p.slug}-${s}`;
  const maya = p.personas?.[0];
  const steps = p.process || [];
  let n = 0;
  return (
    <article className="case cs" style={{ "--hue": p.hue }}>
      <header className="cs-top">
        <p className="pill">{[p.type, p.year].filter(Boolean).join(" · ")}</p>
        <h1 className="display" id={titleId}>{p.title}</h1>
        <p className="lede">{p.summary}</p>
        {p.shows ? <p className="case-shows"><span aria-hidden="true">✦ </span>{p.shows}</p> : null}
        <Links links={p.links} />
      </header>

      {p.showcase ? (
        <figure className="case-shot case-showcase cs-hero">
          <img src={asset(p.showcase.src)} alt={p.showcase.alt || ""} />
          {p.showcase.tag ? <span className="tag" aria-hidden="true">{p.showcase.tag}</span> : null}
        </figure>
      ) : null}

      <dl className="cs-overview">
        {p.role ? <div><dt>Role</dt><dd>{p.role}</dd></div> : null}
        {p.year ? <div><dt>Year</dt><dd>{p.year}</dd></div> : null}
        {p.tools?.length ? <div><dt>Tools</dt><dd>{p.tools.join(", ")}</dd></div> : null}
      </dl>

      {p.why ? (
        <Part id={id("why")} n={++n} label="The problem" title={p.why.title}>
          <p className="cs-lead">{p.why.lead}</p>
          {p.why.cards?.length ? (
            <ul className="cs-points">
              {p.why.cards.map((c) => (
                <li key={c.title}><strong>{c.title}</strong> {c.text}</li>
              ))}
            </ul>
          ) : null}
        </Part>
      ) : null}

      {maya ? (
        <Part id={id("user")} n={++n} label="Who it's for" title={maya.name}>
          <p className="cs-meta">{maya.meta.join(" · ")}</p>
          <blockquote className="persona-quote">“{maya.quote}”</blockquote>
          {maya.lists?.at(-1) ? (
            <>
              <h3 className="cs-sub">{maya.lists.at(-1).title}</h3>
              <ul className="cs-list">{maya.lists.at(-1).items.map((x) => <li key={x}>{x}</li>)}</ul>
            </>
          ) : null}
        </Part>
      ) : null}

      {steps.length ? (
        <Part id={id("process")} n={++n} label="How I made it" title={p.processTitle || "The process"}>
          <ol className="cs-steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span aria-hidden="true">{pad(i + 1)}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.short || s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          {steps.find((s) => s.image && !s.tall) ? (() => {
            const s = steps.find((x) => x.image && !x.tall);
            return (
              <figure className="case-shot cs-figure">
                <img src={asset(s.image)} alt={s.alt || ""} loading="lazy" />
                {s.tag ? <span className="tag" aria-hidden="true">{s.tag}</span> : null}
              </figure>
            );
          })() : null}
        </Part>
      ) : null}

      {p.screens?.versions?.length ? (
        <section className="cs-screens" aria-labelledby={id("scr")}>
          <div className="cs-part-head">
            <p className="cs-label">{pad(++n)} / The app</p>
            <CaseTitle id={id("scr")}>{p.screens.title}</CaseTitle>
          </div>
          {p.screens.versions.map((v, i) => (
            <div key={v.label} className={`case-version ${i ? "is-older" : ""}`}>
              <div className="case-version-head">
                <span className="case-version-tag">{v.label}</span>
              </div>
              <PhoneCarousel items={v.items} label={`${p.screens.title}: ${v.label}`} status={v.status} />
            </div>
          ))}
        </section>
      ) : null}

      {p.palette ? (
        <Part id={id("pal")} n={++n} label="Look and feel" title={p.palette.title}>
          <ul className="cs-swatches">
            {p.palette.colors.map((c) => (
              <li key={c.hex}>
                <span style={{ background: c.hex }} aria-hidden="true" />
                <strong>{c.name}</strong>
                <code>{c.hex}</code>
              </li>
            ))}
          </ul>
        </Part>
      ) : null}

      {p.outcome ? (
        <section className="case-outcome" aria-labelledby={id("out")}>
          <CaseTitle id={id("out")}>The outcome</CaseTitle>
          <p>{p.outcome}</p>
          <Links links={p.links} />
        </section>
      ) : null}
    </article>
  );
}
