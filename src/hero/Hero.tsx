import type { CSSProperties } from "react";
import type { Profile } from "../content/profile.ts";
import { FloatingVehicle } from "./FloatingVehicle.tsx";
import "./hero.css";

interface StarSpec {
  size: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  delay: string;
  glow?: boolean;
  desk?: boolean;
  color?: string;
}

const stars: StarSpec[] = [
  { size: 96, top: "11%", left: "58%", delay: "0s", glow: true, desk: true },
  { size: 86, top: "7%", right: "12%", delay: "0.45s", glow: true, desk: true },
  { size: 52, top: "24%", left: "62%", delay: "1.15s", glow: true, color: "#b9c8ff", desk: true },
  { size: 104, top: "58%", left: "48%", delay: "0.7s", glow: true },
  { size: 30, top: "18%", left: "74%", delay: "1.55s", desk: true },
  { size: 18, top: "36%", left: "78%", delay: "0.25s", desk: true },
  { size: 24, top: "14%", left: "84%", delay: "1.9s", desk: true },
  { size: 72, top: "44%", right: "7%", delay: "1.25s", glow: true, desk: true },
  { size: 16, top: "68%", left: "60%", delay: "0.55s" },
  { size: 46, top: "74%", left: "42%", delay: "1.7s", glow: true },
  { size: 44, top: "6%", left: "3%", delay: "0.85s", glow: true, desk: true },
  { size: 16, top: "10%", left: "32%", delay: "1.35s", desk: true },
  { size: 28, bottom: "10%", left: "4%", delay: "0.35s" },
  { size: 58, bottom: "15%", right: "22%", delay: "2.05s", glow: true },
  { size: 14, top: "48%", left: "40%", delay: "1s", desk: true },
  { size: 22, top: "82%", left: "66%", delay: "0.5s" },
  { size: 18, top: "32%", right: "20%", delay: "1.65s", desk: true },
  { size: 34, top: "4%", left: "40%", delay: "2.3s", color: "#e7fffb", desk: true },
  { size: 15, top: "56%", right: "16%", delay: "0.15s" },
  { size: 32, bottom: "24%", left: "54%", delay: "1.45s", glow: true },
];

export function Hero({ profile }: { profile: Profile }) {
  return (
    <header className="poster-hero" id="top">
      <nav className="nav" aria-label="Main navigation">
        <a className="wordmark" href="#top">
          YC<span>✳</span>
        </a>
        <div>
          <a href="#about">Story</a>
          <a href="#values">Values</a>
          <a href="#work">Research</a>
          <a href="#contact">Contact</a>
          <a href={profile.contact.linkedin}>LinkedIn ↗</a>
          <a href="/academic/">Academic version ↗</a>
        </div>
      </nav>

      <div className="poster-grid">
        <div className="hero-text">
          <div className="badge">AUTONOMOUS · SIMULATOR</div>
          <h1>
            YOONJU<span>04</span>
          </h1>
          <p className="hero-motto">Driven by curiosity. Unafraid of failure.</p>
          <p className="hero-person">
            {profile.name} · {profile.nameKo}
          </p>
          <p>
            Automotive IT student at Kookmin University. Autonomous driving, vehicle
            security, and VLA research — how these systems fail, and how to turn those
            failures into evidence.
          </p>
          <p className="sr-only">
            A forest-green pickup hovers above its chassis, with a roof LiDAR casting
            scan lines onto glowing rings.
          </p>
          <a className="poster-cta" href="#work">
            Explore the work
          </a>
          <p className="hero-links">
            <a href={profile.contact.github}>GitHub ↗</a>
            <a href={profile.contact.linkedin}>LinkedIn ↗</a>
          </p>
        </div>

        <div className="sim-stage">
          <div className="glow-blob" aria-hidden="true" />
          <div className="orbit-ring" aria-hidden="true" />
          <div className="orbit-ring orbit-ring-outer" aria-hidden="true" />
          <FloatingVehicle />
        </div>
      </div>

      <div className="globes" aria-hidden="true">
        <Globe stroke="#e8f4ff" size={48} />
        <Globe stroke="#1e4bff" size={40} />
        <Globe stroke="#1fe0d4" size={46} />
      </div>

      {stars.map((star, index) => (
        <Star key={index} star={star} />
      ))}

      <p className="poster-foot">
        <span>Automotive cybersecurity</span>
        <span className="dot" aria-hidden="true">
          ·
        </span>
        <span>Autonomous systems</span>
        <span className="dot" aria-hidden="true">
          ·
        </span>
        <span>AI-driven verification</span>
      </p>
    </header>
  );
}

function Star({ star }: { star: StarSpec }) {
  const style: CSSProperties = {
    width: star.size,
    height: star.size,
    top: star.top,
    left: star.left,
    right: star.right,
    bottom: star.bottom,
    animationDelay: star.delay,
    color: star.color ?? "var(--cyan)",
  };
  const className = ["star4", star.glow ? "glow" : "", star.desk ? "desk" : ""]
    .filter(Boolean)
    .join(" ");
  return (
    <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden="true">
      <polygon
        className="star-bloom"
        points="50,0 57,41 100,50 57,59 50,100 43,59 0,50 43,41"
      />
      <polygon points="50,3 51.1,47.4 97,50 51.1,52.6 50,97 48.9,52.6 3,50 48.9,47.4" />
      <polygon className="star-core" points="50,41 53,47.6 59,50 53,52.4 50,59 47,52.4 41,50 47,47.6" />
    </svg>
  );
}

function Globe({ stroke, size }: { stroke: string; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke={stroke} strokeWidth="2">
      <circle cx="32" cy="32" r="28" />
      <ellipse cx="32" cy="32" rx="14" ry="28" />
      <ellipse cx="32" cy="32" rx="28" ry="12" />
      <line x1="4" y1="32" x2="60" y2="32" />
    </svg>
  );
}
