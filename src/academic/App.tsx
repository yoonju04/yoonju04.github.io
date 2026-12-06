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
  const types = presentTypes(profile.entries).filter(t => t !== "Publication" && t !== "Education");
  const groups = groupByYear(profile.entries.filter(e => e.type !== "Publication" && e.type !== "Education"), filter);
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
        <nav className="nav" aria-label="Main navigation"><a className="wordmark" href="#about">YC<span>✳</span></a><div><a href="#about">About</a><a href="#work">Research</a><a href="#projects">Projects</a><a href="#publications">Publications</a><a href="#resume">Resume</a><a href="#contact">Contact</a><a href="/">Story version ↗</a></div></nav>
        <header className="mast compact-about" id="about"><div className="section-label"><span>ABOUT ME</span><span>{profile.location} · {profile.nameKo}</span></div><h1>{profile.name}</h1><p className="lead">Automotive cybersecurity · Autonomous systems · AI-driven verification</p><p>I am an Automobile & IT Convergence undergraduate at Kookmin University. My research explores how intelligent vehicles fail, how to discover those failures, and how to make systems more trustworthy.</p><p className="meta"><a href="#resume">Resume ↓</a>{links.filter(link=>link.label==="GitHub"||link.label==="LinkedIn"||link.href.startsWith("mailto:")).map(link=><a key={link.href} href={link.href}>{link.label} ↗</a>)}</p><p className="motto">Driven by curiosity. <em>Unafraid of failure.</em></p></header>
        <section id="work" className="research-intro"><h2>Research interests</h2><div className="interest-grid"><div><h3>Automotive security</h3><p>CAN intrusion detection and cross-vehicle generalization.</p></div><div><h3>Autonomous systems</h3><p>Fault-tolerant control and risk-aware VLA scheduling.</p></div><div><h3>AI & verification</h3><p>Simulation-based falsification and reproducible failure analysis.</p></div></div></section>
        <section className="featured" aria-labelledby="featured-heading">
          <div className="section-label"><span>SELECTED RESEARCH</span><span>PROBLEM / EVIDENCE / LIMITS</span></div>
          <h2 id="featured-heading">Selected research</h2>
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

        <section id="projects" className="timeline" aria-labelledby="timeline-heading">
          <div className="timeline-head">
            <h2 id="timeline-heading">Projects & experience</h2>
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

        <section className="simple-section" id="publications"><h2>Publications</h2>{profile.entries.filter(e=>e.type==="Publication").map(e=><article key={e.id} className="publication"><h3>{e.subtitle}</h3><p>{e.dateLabel} · First author · KSAE Annual Spring Conference</p>{e.links.map(l=><a key={l.href} href={l.href}>{l.label} ↗</a>)}</article>)}</section>
        <section className="simple-section" id="values"><h2>Engineering philosophy</h2><p className="motto">Success is an outcome, not a starting point.</p><div className="interest-grid"><div><h3>Collaboration</h3><p>Build what no one could build alone.</p></div><div><h3>Courage</h3><p>Choose meaningful challenges over guaranteed outcomes.</p></div><div><h3>Curiosity</h3><p>Follow questions worth answering.</p></div></div><details className="origin-details"><summary>Where it began — my CAD vehicle project</summary><p>My team designed and built a small autonomous vehicle. I contributed to sensor placement, hardware integration, Arduino motor and steering control, obstacle detection, and manual/autonomous mode switching. Recurring motor damage remained unresolved in my notes. This experience taught me the value of integrating different disciplines.</p></details></section>
        <section className="simple-section" id="resume"><h2>Resume</h2><div className="resume-content"><h3>Education</h3><p>Kookmin University — B.S. Automobile & IT Convergence, expected October 2028.</p><p>Westcliff University — Exchange student (non-degree), through February 2027.</p><h3>Research experience</h3><p>Automotive CAN Bus Intrusion Detection — First author, September 2025–May 2026.</p><h3>Technical skills</h3><p>Python, C, C++, MATLAB · CAN, Kvaser, Simulink · PyTorch, ROS 2, Git, Linux · MPC, LQR</p><button className="preview" onClick={()=>window.print()}>Print / save page as PDF</button></div></section>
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
