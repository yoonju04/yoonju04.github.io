import { useState } from "react";
import {
  contactLinks,
  groupByYear,
  presentTypes,
  profile,
  type EntryType,
  type TimelineEntry,
} from "./content/profile.ts";

type Filter = EntryType | "All";

function App() {
  const [filter, setFilter] = useState<Filter>("All");
  const [openId, setOpenId] = useState<string | null>(null);
  const types = presentTypes(profile.entries);
  const groups = groupByYear(profile.entries, filter);
  const links = contactLinks(profile);

  function toggle(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <>
      <a className="skip" href="#about">
        Skip to about
      </a>
      <div className="page">
        <nav className="nav" aria-label="Main navigation"><a className="wordmark" href="#top">YC<span>✳</span></a><div><a href="#about">Story</a><a href="#work">Work</a><a href="#contact">Contact</a></div></nav>
        <header className="mast" id="top">
          <div className="hero-meta"><span>ENGINEERING / RESEARCH / 2026</span><span>{profile.location} · {profile.nameKo}</span></div>
          <div className="hero-grid"><div><p className="eyebrow">HELLO, I'M {profile.name.toUpperCase()}</p><h1>Driven by<br/>curiosity.<br/><em>Unafraid of<br/>failure.</em></h1></div><div className="hero-side"><span className="asterisk" aria-hidden="true">✳</span><p>I started by building a small autonomous vehicle. Today, I explore how complex intelligent systems fail—and how we can make them more trustworthy.</p><a className="cta" href="#work">Explore my work ↘</a></div></div>
          <div className="hero-foot">AUTOMOTIVE CYBERSECURITY <span> / </span> AUTONOMOUS SYSTEMS <span> / </span> AI-DRIVEN VERIFICATION</div>
        </header>
        <section id="about" className="story" aria-labelledby="about-heading">
          <div className="section-label"><span>01 / THE ORIGIN</span><span>PERSONAL BACKGROUND</span></div>
          <div className="spread"><div><h2 id="about-heading">One machine.<br/>Many minds.</h2><p className="lead">What fascinates me about automobiles is the collective effort behind every machine.</p><p>Every vehicle reflects an engineering philosophy. Mechanical engineers, software developers and technicians bring different expertise together to turn a shared vision into reality.</p><p>During a university CAD course, my team designed and built a small autonomous vehicle. I contributed to sensor placement, hardware integration and embedded control software for motor operation, steering, obstacle detection and line following.</p><p>Gear-case design constraints, Bluetooth communication issues and recurring motor failures taught me to look beyond individual components and consider how the entire system behaves. That shared effort is also what draws me to Formula 1.</p></div>
          <figure className="origin-figure"><svg viewBox="0 0 420 330" role="img" aria-label="Conceptual diagram of the CAD vehicle control architecture"><g fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="112" y="35" width="196" height="258" rx="20"/><rect x="73" y="60" width="39" height="68" rx="8"/><rect x="308" y="60" width="39" height="68" rx="8"/><rect x="73" y="215" width="39" height="68" rx="8"/><rect x="308" y="215" width="39" height="68" rx="8"/><rect x="158" y="120" width="104" height="65"/><rect x="160" y="47" width="100" height="34"/><rect x="160" y="230" width="100" height="42"/><path d="M210 81V120 M210 185V230 M112 95H158V145 M262 145H308V95"/><circle cx="185" cy="64" r="8"/><circle cx="235" cy="64" r="8"/><path strokeDasharray="4 5" d="M20 64H160 M262 154H398 M20 251H160"/></g><g fill="currentColor" fontSize="10" fontFamily="monospace"><text x="20" y="55">SENSORS</text><text x="275" y="145">CONTROL</text><text x="20" y="242">DRIVETRAIN</text><text x="210" y="145" textAnchor="middle">ARDUINO</text><text x="210" y="162" textAnchor="middle">CONTROL LOGIC</text><text x="210" y="254" textAnchor="middle">MOTOR / GEARS</text></g></svg><figcaption>FIG. 01 — UNIVERSITY CAD PROJECT / CONCEPTUAL SYSTEM DIAGRAM</figcaption><div className="origin-tags">CAD · Arduino · Embedded C/C++ · Sensors · Bluetooth</div></figure></div>
        </section>
        <section className="philosophy" aria-labelledby="philosophy-heading"><div className="section-label"><span>02 / THE SHIFT</span><span>ENGINEERING PHILOSOPHY</span></div><div className="spread"><h2 id="philosophy-heading">Success is an outcome,<br/><em>not a starting point.</em></h2><div><p>Early in my academic journey, I often chose problems with promising outcomes. Research taught me that prioritizing success can limit the depth of exploration.</p><p>Today, I would rather pursue a question I genuinely want to answer than one that simply promises an impressive result. I want to spend my life asking difficult questions, embracing uncertainty and building meaningful things with others.</p></div></div><div className="principles"><div><span>01</span><h3>Curiosity</h3><p>Ask questions that matter.</p></div><div><span>02</span><h3>Courage</h3><p>Risk failure in pursuit of understanding.</p></div><div><span>03</span><h3>Collaboration</h3><p>Build what no one could build alone.</p></div></div></section>
        <section className="research-intro" id="work"><div className="section-label"><span>03 / THE PRESENT</span><span>SELECTED WORK & EXPERIENCE</span></div><h2>Engineering for<br/>the <em>unexpected.</em></h2><div className="spread"><p className="lead">How can we build intelligent systems that remain trustworthy when things go wrong?</p><div><p>My work explores this question across automotive cybersecurity, autonomous driving and AI-assisted verification. The projects below are different attempts to understand failure, challenge assumptions and build more dependable systems.</p><p>I am pursuing a B.S. in Automobile & IT Convergence at Kookmin University and seeking research or software engineering internships.</p></div></div></section>

        <section className="timeline" aria-labelledby="timeline-heading">
          <div className="timeline-head">
            <h2 id="timeline-heading">Project index / timeline</h2>
            <div className="filters" role="group" aria-label="Filter timeline">
              <FilterButton
                label="All"
                pressed={filter === "All"}
                onClick={() => setFilter("All")}
              />
              {types.map((type) => (
                <FilterButton
                  key={type}
                  label={type}
                  pressed={filter === type}
                  onClick={() => setFilter(type)}
                />
              ))}
            </div>
          </div>

          {groups.length === 0 ? (
            <p className="empty">No entries in this category.</p>
          ) : (
            groups.map((group) => (
              <div className="year-block" key={group.year}>
                <h3 className="year">{group.year}</h3>
                <ol className="entries">
                  {group.entries.map((entry) => (
                    <EntryCard
                      key={entry.id}
                      entry={entry}
                      open={openId === entry.id}
                      onToggle={() => toggle(entry.id)}
                    />
                  ))}
                </ol>
              </div>
            ))
          )}
        </section>

        <footer className="colophon" id="contact"><div className="section-label"><span>04 / CONTACT</span><span>LET’S BUILD SOMETHING</span></div><h2>Let’s connect.</h2><p className="tools"><span>Technical toolkit</span>{profile.tools.join(" · ")}</p><p className="meta">{links.map(link => <a key={link.href} href={link.href}>{link.label} ↗</a>)}</p>
          <p>
            {profile.name}
            <span aria-hidden="true"> · </span>
            {profile.nameKo}
            <span aria-hidden="true"> · </span>
            {profile.location}
          </p>
        </footer>
      </div>
    </>
  );
}

function FilterButton({
  label,
  pressed,
  onClick,
}: {
  label: string;
  pressed: boolean;
  onClick: () => void;
}) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick}>
      {label}
    </button>
  );
}

function EntryCard({
  entry,
  open,
  onToggle,
}: {
  entry: TimelineEntry;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `${entry.id}-preview`;
  return (
    <li className={`card type-${entry.type.toLowerCase()}`}>
      <div className="card-top">
        <span className="tag">{entry.type}</span>
        <span className="dates">{entry.dateLabel}</span>
      </div>
      <h4
        className={
          /[\uac00-\ud7af]/.test(entry.title)
            ? "card-title has-ko"
            : "card-title"
        }
      >
        {entry.title}
      </h4>
      <p className="card-sub">{entry.subtitle}</p>
      <button
        type="button"
        className="preview"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className="preview-mark" aria-hidden="true">
          {open ? "–" : "+"}
        </span>
        {open ? "Close" : "Preview"}
      </button>
      {open ? (
        <div className="detail" id={panelId}>
          {entry.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {entry.tech.length > 0 ? (
            <ul className="tech">
              {entry.tech.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          {entry.links.length > 0 ? (
            <p className="links">
              {entry.links.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                  <span aria-hidden="true"> ↗</span>
                </a>
              ))}
            </p>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

export default App;
