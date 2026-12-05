// Extra case study parts, each drawn from a project's entry in data/site.js and left
// out when the project has none: section titles framed like a little screen tab,
// a longer story (why / chapters), who it's for, personas, a before-and-after
// journey, the goals, and sources.

// A file-like name for the tab, e.g. "Why I made it" -> "why_i_made_it.txt"
const fileName = (t) => `${String(t).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "")}.txt`;

// Section title: a small numbered label ("02 / The story"; the number comes from the
// page, see work.css), then the title in a little screen tab with a soft glow.
export function CaseTitle({ id, children, label, kicker }) {
  return (
    <h2 className="case-h case-title" id={id}>
      <span className="case-kicker" aria-hidden="true">{kicker || children}</span>
      <span className="case-tab">
        <span className="case-tab-bar" aria-hidden="true">
          <i /><i /><i />
          <span>{label || fileName(children)}</span>
        </span>
        <span className="case-tab-text">{children}</span>
      </span>
    </h2>
  );
}

// A longer piece of story: a lead line, paragraphs, stat tiles and/or cards.
export function Chapter({ id, chapter: c, big = false }) {
  return (
    <section className={`case-block case-chapter ${big ? "is-big" : ""} ${c.paragraphs?.length ? "has-prose" : ""}`} aria-labelledby={id}>
      {/* heading and opening statement on the left, the story beside them. They share
          their own box so the heading only stays in view beside the story, never over the
          cards below it */}
      <div className="case-chapter-main">
        <div className="case-chapter-head">
          <CaseTitle id={id} kicker={c.eyebrow}>{c.title}</CaseTitle>
          {c.lead ? <p className="case-lead">{c.lead}</p> : null}
        </div>
        {c.paragraphs?.length ? (
          <div className="case-prose">
            {c.paragraphs.map((t) => <p key={t.slice(0, 40)}>{t}</p>)}
          </div>
        ) : null}
      </div>
      {c.stats?.length ? (
        <div className="case-chapter-extra">
          <ul className="case-stats">
            {c.stats.map((s) => (
              <li key={s.value} className="lit">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
          {c.statsNote ? <p className="case-note">{c.statsNote}</p> : null}
        </div>
      ) : null}
      {c.cards?.length ? (
        <div className="case-chapter-extra">
          {c.cardsTitle ? <h3 className="case-sub">{c.cardsTitle}</h3> : null}
          <ul className="case-cards">
            {c.cards.map((k, i) => (
              <li key={k.title} className="lit">
                <span className="case-card-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3>{k.title}</h3>
                <p>{k.text}</p>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

export function Audience({ id, audience: a }) {
  return (
    <section className="case-block" aria-labelledby={id}>
      <CaseTitle id={id}>{a.title || "Who it's for"}</CaseTitle>
      <div className="case-groups">
        {a.groups.map((g) => (
          <div key={g.title} className="case-group lit">
            <h3>{g.title}</h3>
            <ul className="case-list">{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

// User profiles, shown as little profile windows (like Kiara's own on About).
export function Personas({ id, personas, note }) {
  return (
    <section className="case-block" aria-labelledby={id}>
      <CaseTitle id={id} label="user_profiles.exe">{personas.length > 1 ? "User profiles" : "User profile"}</CaseTitle>
      {note ? <p className="case-note">{note}</p> : null}
      <div className="personas">
        {personas.map((u, i) => (
          <article key={u.name} className={`persona win lit ${i ? "is-small" : ""}`} aria-label={`User profile: ${u.name}`}>
            <div className="win-bar" aria-hidden="true">
              <span>{`user_0${i + 1}.profile`}</span>
              <i /><i /><i />
            </div>
            <div className="win-body persona-body">
              <header className="persona-head">
                <span className="persona-avatar" aria-hidden="true">{u.initials}</span>
                <div>
                  <h3>{u.name}</h3>
                  <p className="persona-meta">{u.meta.join(" · ")}</p>
                </div>
              </header>
              <blockquote className="persona-quote">“{u.quote}”</blockquote>
              <p className="persona-bio">{u.bio}</p>
              <div className="persona-lists">
                {u.lists.map((l) => (
                  <div key={l.title}>
                    <h4>[ {l.title} ]</h4>
                    <ul>{l.items.map((x) => <li key={x}>{x}</li>)}</ul>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

// A user's evening, step by step: how it goes now, and with the app.
export function Journey({ id, journey: j }) {
  return (
    <section className="case-block" aria-labelledby={id}>
      <CaseTitle id={id} label="user_journey.log">{j.title}</CaseTitle>
      {j.text ? <p className="case-lead is-small">{j.text}</p> : null}
      <div className="case-journey-key" aria-hidden="true">
        <span className="is-before">Without the app</span>
        <span className="is-after">With Cafe Finder</span>
      </div>
      <ol className="case-journey">
        {j.steps.map((s) => (
          <li key={s.title}>
            <div className="case-journey-when">
              <span>{s.time}</span>
              <h3>{s.title}</h3>
            </div>
            <p className="case-journey-before"><span className="sr-only">Without the app: </span>{s.before}</p>
            <p className="case-journey-after"><span className="sr-only">With Cafe Finder: </span>{s.after}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Goals({ id, goals: g }) {
  return (
    <section className="case-block" aria-labelledby={id}>
      <CaseTitle id={id}>{g.title}</CaseTitle>
      {g.text ? <p className="case-lead is-small">{g.text}</p> : null}
      <div className="case-groups is-three">
        {g.groups.map((x) => (
          <div key={x.title} className="case-group lit">
            <h3>{x.title}</h3>
            <ul className="case-list">{x.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Sources({ id, sources }) {
  return (
    <section className="case-sources" aria-labelledby={id}>
      <h2 id={id}>Sources</h2>
      <ol>{sources.map((s) => <li key={s.slice(0, 40)}>{s}</li>)}</ol>
    </section>
  );
}
