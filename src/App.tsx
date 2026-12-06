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
const caseNotes: Record<string, [string,string,string,string]> = {
  "falsification-paper": [
    "Curiosity · Courage",
    "Can code-aware hints reduce the cost of finding specification violations?",
    "Investigated code-derived guidance, fine-tuning, candidate editing and oracle diagnostics using controlled ARCH-COMP experiments.",
    "Negative results narrowed the research question to candidate selection and initialization; end-to-end improvement remains unconfirmed."
  ],
  "sil-hackathon": [
    "Curiosity · Courage",
    "When does a backup controller fail to recover safely?",
    "The pipeline combines CARLA fault injection, GP-guided sampling and deterministic safety monitoring.",
    "149 graded runs informed the boundary analysis; all 13 tested drift cases triggered late or missed switches. Simulation only."
  ],
  "cloud-validation": [
    "Collaboration · Curiosity",
    "How can engineers reproduce failures caused by execution context?",
    "The prototype connects telemetry, evidence capsules, replay, hypothesis tracking and approval-gated verification.",
    "Local emulated-contention demo: 82/82 consumed messages match during replay. Actual AWS deployment is pending."
  ],
  "vla-scheduler": [
    "Curiosity",
    "When should an autonomous system spend compute on understanding the scene versus acting?",
    "Study a fast–slow architecture with adaptive refresh, action and fallback decisions under a compute budget.",
    "Closed-loop delay evaluation against fixed-rate baselines is planned; no benchmark scores yet."
  ],
  "alpha-2026": [
    "Curiosity · Courage",
    "Does the world model actually predict the future?",
    "Evaluated the sequence path and identified that the decoder reconstructed past observations rather than producing future predictions; proposed a loss correction.",
    "Evaluated waypoint predictions with ADE and FDE. The proposed correction was not immediately integrated into the main notebook."
  ],
  "uav-fuzzing": [
    "Curiosity · Collaboration",
    "How does UAV fail-safe behavior change when navigation signals become unreliable?",
    "Designed wireless-security test scenarios and studied GNU Radio, HackRF, PX4 and Gazebo environments with KUSE.",
    "Analyzed communication loss versus GPS disruption; behavior depends on the aircraft and available sensors. No live jamming success is claimed."
  ],
  "can-ids-experience": [
    "Curiosity · Collaboration",
    "Can intrusion detection generalize across vehicles?",
    "Collected real Audi A7 CAN traffic and developed a Dual-TCN detector with robust scaling and vehicle-independent features.",
    "Compared against a UIDS baseline; first-authored a KSAE conference paper. See the linked repository."
  ],
  "virtual-autorace-2025": [
    "Courage · Collaboration",
    "How should navigation handle crossing or multiplying lanes?",
    "Led a four-person team, built camera calibration and bird’s-eye-view processing, and proposed lane-centerline via-points after identifying limitations of costmap obstacles.",
    "Traced stalls to the planner and compared alternatives. The proposed via-point design was not integrated before the final."
  ],
  "seame-2025": [
    "Collaboration · Courage",
    "How can a camera-only scale car follow lanes and slow down in a protection zone?",
    "Led a four-person team, developed PID alternatives, and helped extend a teammate’s lighter pipeline for the final race.",
    "The team completed the course, passed the child-protection zone and placed 12th of 24."
  ]
};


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
        <nav className="nav" aria-label="Main navigation"><a className="wordmark" href="#top">YC<span>✳</span></a><div><a href="#about">Story</a><a href="#values">Values</a><a href="#work">Research</a><a href="#contact">Contact</a><a href={profile.contact.linkedin}>LinkedIn ↗</a><a href="/academic/">Academic version ↗</a></div></nav>
        <header className="mast" id="top">
          <div className="hero-meta"><span>ENGINEERING / RESEARCH / 2026</span><span>{profile.location} · {profile.nameKo}</span></div>
          <div className="hero-grid"><div><p className="eyebrow">HELLO, I'M {profile.name.toUpperCase()}</p><h1>Driven by<br/>curiosity.<br/><em>Unafraid of<br/>failure.</em></h1></div><div className="hero-side"><span className="asterisk" aria-hidden="true">✳</span><p>Automobile & IT Convergence undergraduate at Kookmin University. I study how autonomous systems fail, how to find those failures efficiently, and how to turn them into reproducible engineering evidence.</p><a className="cta" href="#work">Explore my work ↘</a><p className="hero-links"><a href={profile.contact.github}>GitHub ↗</a> · <a href={profile.contact.linkedin}>LinkedIn ↗</a></p></div></div>
          <div className="hero-foot">AUTOMOTIVE CYBERSECURITY <span> / </span> AUTONOMOUS SYSTEMS <span> / </span> AI-DRIVEN VERIFICATION</div>
        </header>
        <section id="about" className="story" aria-labelledby="about-heading">
          <div className="section-label"><span>01 / THE ORIGIN</span><span>PERSONAL BACKGROUND</span></div>
          <div className="spread"><div><h2 id="about-heading">One machine.<br/>Many minds.</h2><p className="lead">What fascinates me about automobiles is the collective effort behind every machine.</p><p>Every vehicle reflects an engineering philosophy. Mechanical engineers, software developers and technicians bring different expertise together to turn a shared vision into reality.</p><p>During a university CAD course, my team designed and built a small autonomous vehicle. I contributed to sensor placement, hardware integration and embedded control software for motor operation, steering, obstacle detection and line following.</p><p>Gear-case design constraints, Bluetooth communication issues and recurring motor failures taught me to look beyond individual components and consider how the entire system behaves. That shared effort is also what draws me to Formula 1.</p></div>
          <figure className="origin-figure"><svg viewBox="0 0 420 330" role="img" aria-label="Conceptual diagram of the CAD vehicle control architecture"><g fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="112" y="35" width="196" height="258" rx="20"/><rect x="73" y="60" width="39" height="68" rx="8"/><rect x="308" y="60" width="39" height="68" rx="8"/><rect x="73" y="215" width="39" height="68" rx="8"/><rect x="308" y="215" width="39" height="68" rx="8"/><rect x="158" y="120" width="104" height="65"/><rect x="160" y="47" width="100" height="34"/><rect x="160" y="230" width="100" height="42"/><path d="M210 81V120 M210 185V230 M112 95H158V145 M262 145H308V95"/><circle cx="185" cy="64" r="8"/><circle cx="235" cy="64" r="8"/><path strokeDasharray="4 5" d="M20 64H160 M262 154H398 M20 251H160"/></g><g fill="currentColor" fontSize="10" fontFamily="monospace"><text x="20" y="55">SENSORS</text><text x="275" y="145">CONTROL</text><text x="20" y="242">DRIVETRAIN</text><text x="210" y="145" textAnchor="middle">ARDUINO</text><text x="210" y="162" textAnchor="middle">CONTROL LOGIC</text><text x="210" y="254" textAnchor="middle">MOTOR / GEARS</text></g></svg><figcaption>FIG. 01 — UNIVERSITY CAD PROJECT / CONCEPTUAL SYSTEM DIAGRAM</figcaption><div className="origin-tags">CAD · Arduino · Embedded C/C++ · Sensors · Bluetooth</div></figure></div><div className="origin-evidence" id="origin-evidence"><div><span>DESIGN DECISION</span><p>Proposed a shared mounting plate for the front ultrasonic and line-following sensors, and explored integrating multiple modules on one Arduino.</p></div><div><span>ITERATION</span><p>Separated Bluetooth handling and driving functions, introduced servo steering, and revised the control loop to allow manual/autonomous mode switching.</p></div><div><span>LIMITATION & LESSON</span><p>Investigated recurring motor damage and Bluetooth issues. The motor failure cause was not conclusively identified in my notes. Integration and debugging matter as much as initial design.</p></div></div>
        </section>
        <section id="values" className="philosophy" aria-labelledby="philosophy-heading"><div className="section-label"><span>02 / THE SHIFT</span><span>ENGINEERING PHILOSOPHY</span></div><div className="spread"><h2 id="philosophy-heading">Success is an outcome,<br/><em>not a starting point.</em></h2><div><p>Early in my academic journey, I often chose problems with promising outcomes. Research taught me that prioritizing success can limit the depth of exploration.</p><p>Today, I would rather pursue a question I genuinely want to answer than one that simply promises an impressive result. I want to spend my life asking difficult questions, embracing uncertainty and building meaningful things with others.</p></div></div><div className="principles"><div><span>01 / BUILD TOGETHER</span><h3>Collaboration</h3><p>No one builds a vehicle alone. I value the different perspectives and expertise needed to turn a shared vision into a working system.</p><a href="#origin-evidence">CAD vehicle — hardware and software integration ↓</a></div><div><span>02 / EMBRACE UNCERTAINTY</span><h3>Courage</h3><p>I choose meaningful challenges even when success is uncertain. A failed experiment is a reason to examine my assumptions, not to hide the evidence.</p><a href="#entry-virtual-autorace-2025" onClick={() => {setFilter("All"); setOpenId("virtual-autorace-2025");}}>MORAI — reconsidering a navigation design ↓</a></div><div><span>03 / SEEK ANSWERS</span><h3>Curiosity</h3><p>I pursue questions I genuinely want to answer, rather than topics chosen merely to look impressive. Curiosity keeps me exploring when progress is slow.</p><a href="#entry-alpha-2026" onClick={() => {setFilter("All"); setOpenId("alpha-2026");}}>World model — questioning its predictions ↓</a></div></div></section>
        <section className="research-intro" id="work"><div className="section-label"><span>03 / THE PRESENT</span><span>SELECTED WORK & EXPERIENCE</span></div><h2>Engineering for<br/>the <em>unexpected.</em></h2><div className="spread"><p className="lead">How can we build intelligent systems that remain trustworthy when things go wrong?</p><div><p>My research connects three questions: how to detect threats in vehicle networks, how to expose unsafe autonomous-system behavior, and how to reproduce failures so engineers can investigate them. I distinguish demonstrated results from hypotheses and work in progress.</p><p>I am pursuing a B.S. in Automobile & IT Convergence at Kookmin University and seeking research or software engineering internships.</p></div></div></section>

        <section className="featured" aria-labelledby="featured-heading">
          <div className="section-label"><span>SELECTED RESEARCH</span><span>PROBLEM / EVIDENCE / LIMITS</span></div>
          <h2 id="featured-heading">Research in focus.</h2>
          <div className="featured-grid">
            {[
              {id:"falsification-paper",number:"01",metric:"14/20 vs 6/20",caption:"GP vs original Laya · v6",status:"Ongoing research"},
              {id:"sil-hackathon",number:"02",metric:"149 runs",caption:"Graded simulation boundary analysis",status:"Hackathon submission"},
              {id:"cloud-validation",number:"03",metric:"82/82",caption:"Consumed messages matched in local replay",status:"Local prototype"},
              {id:"can-ids-experience",number:"04",metric:"First author",caption:"KSAE 2026 Spring Conference",status:"Conference publication"}
            ].map(item => {
              const entry = profile.entries.find(e => e.id === item.id);
              if (!entry) return null;
              return <article className="featured-card" key={item.id}>
                <div className="card-top"><span>{item.number} / {item.status}</span></div>
                <h3>{entry.title}</h3>
                <p>{caseNotes[item.id]?.[1]}</p>
                <div className="featured-metric">{item.metric}</div><p className="card-sub">{item.caption}</p>
                <p className="featured-evidence">{caseNotes[item.id]?.[3]}</p>
                <div className="featured-links"><a href={`#entry-${item.id}`} onClick={() => {setFilter("All");setOpenId(item.id);}}>Case study ↓</a>{entry.links[0] && <a href={entry.links[0].href}>Evidence ↗</a>}</div>
              </article>;
            })}
          </div>
        </section>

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
    <li id={`entry-${entry.id}`} className={`card type-${entry.type.toLowerCase()}`}>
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
      {caseNotes[entry.id] && <div className="case-summary"><span>{caseNotes[entry.id][0]}</span><p>{caseNotes[entry.id][1]}</p></div>}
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
        {open ? "Close case study" : "Read case study"}
      </button>
      {open ? (
        <div className="detail" id={panelId}>
          {caseNotes[entry.id] && <div className="case-notes"><h5>Engineering decision & my contribution</h5><p>{caseNotes[entry.id][2]}</p><h5>Evaluation, outcome & limitations</h5><p>{caseNotes[entry.id][3]}</p><h5>Technical context</h5></div>}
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
