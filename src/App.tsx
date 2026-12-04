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
        <header className="mast">
          <p className="ko">{profile.nameKo}</p>
          <h1>{profile.name}</h1>
          <p className="meta">
            <span>{profile.location}</span>
            {links.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </p>
          <p className="summary">{profile.summary}</p>
        </header>

        <section id="about" className="about" aria-labelledby="about-heading">
          <h2 id="about-heading">About</h2>
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {profile.personal.trim() !== "" ? (
            <p className="personal">{profile.personal}</p>
          ) : null}
          <p className="tools">
            <span>Tools</span>
            {profile.tools.join("  ·  ")}
          </p>
        </section>

        <section className="timeline" aria-labelledby="timeline-heading">
          <div className="timeline-head">
            <h2 id="timeline-heading">▸ Timeline</h2>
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

        <footer className="colophon">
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
