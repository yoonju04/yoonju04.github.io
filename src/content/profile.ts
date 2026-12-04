/**
 * All public site copy lives in this file.
 *
 * Contact placeholders
 * --------------------
 * email and phone are filled from the resume. Values that are empty or
 * start with REPLACE_WITH_ are hidden on the site.
 *
 *   email: "you@example.com",
 *   phone: "+1 000 000 0000",
 *
 * Optional line outside work
 * --------------------------
 * personal is one short sentence about interests outside work.
 * Leave it empty until you actually want one. Do not invent a hobby.
 *
 *   personal: "One true sentence about something outside the lab.",
 *
 * Adding a job or internship
 * --------------------------
 * Copy an entry, set type to "Experience", and use only dates and a
 * role that are on the resume.
 *
 * Do not add
 * ----------
 * - Westcliff University, anywhere
 * - Accuracy or F1 numbers for the CAN IDS work until they are confirmed
 * - A claim that the Alpha world model was built by her (it is an evaluation)
 * - The Virtual Autorace final-round outcome
 * - CAN feature counts, training sets, or accuracy figures while the resume
 *   and the CAN_IDS repository still disagree
 * - Hackathon or paper results, run counts, or significance tests
 * - Links to private repositories (VLA, Laya_article) or to cloud_based
 */

export type EntryType = "Experience" | "Project" | "Education" | "Publication";

export interface TimelineLink {
  label: string;
  href: string;
}

export interface TimelineEntry {
  id: string;
  type: EntryType;
  /** Year header this card sits under. */
  year: number;
  /** ISO-like key. Newest first within a year. Not shown on the page. */
  sort: string;
  dateLabel: string;
  title: string;
  subtitle: string;
  body: string[];
  tech: string[];
  links: TimelineLink[];
}

export interface Profile {
  name: string;
  nameKo: string;
  location: string;
  summary: string;
  about: string[];
  /** Empty until a real outside-work line exists. See the file comment. */
  personal: string;
  tools: string[];
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
  };
  entries: TimelineEntry[];
}

const PLACEHOLDER = /^REPLACE_WITH_/i;

export function isPlaceholder(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length === 0 || PLACEHOLDER.test(trimmed);
}

export interface ContactLink {
  label: string;
  href: string;
}

export function contactLinks(profile: Profile): ContactLink[] {
  const { email, phone, github, linkedin } = profile.contact;
  const links: ContactLink[] = [];
  if (!isPlaceholder(email)) {
    links.push({ label: email.trim(), href: `mailto:${email.trim()}` });
  }
  if (!isPlaceholder(phone)) {
    links.push({
      label: phone.trim(),
      href: `tel:${phone.trim().replace(/[^\d+]/g, "")}`,
    });
  }
  links.push({ label: "GitHub", href: github });
  links.push({ label: "LinkedIn", href: linkedin });
  return links;
}

export interface YearGroup {
  year: number;
  entries: TimelineEntry[];
}

export function groupByYear(
  entries: TimelineEntry[],
  type: EntryType | "All",
): YearGroup[] {
  const filtered =
    type === "All" ? entries : entries.filter((entry) => entry.type === type);
  const years = [...new Set(filtered.map((entry) => entry.year))].sort(
    (a, b) => b - a,
  );
  return years.map((year) => ({
    year,
    entries: filtered
      .filter((entry) => entry.year === year)
      .sort((a, b) => (a.sort < b.sort ? 1 : a.sort > b.sort ? -1 : 0)),
  }));
}

export function presentTypes(entries: TimelineEntry[]): EntryType[] {
  const order: EntryType[] = [
    "Experience",
    "Project",
    "Education",
    "Publication",
  ];
  return order.filter((type) => entries.some((entry) => entry.type === type));
}

export const profile: Profile = {
  name: "Yoonjoo Cheong",
  nameKo: "정윤주",
  location: "Irvine, CA",
  summary:
    "CAN intrusion detection, learning-based driving, and simulation-based falsification.",
  about: [
    "I can help a research lab or a hiring team with automotive CAN intrusion detection, machine learning for autonomous driving, and simulation-based falsification. That includes cross-vehicle CAN detection, evaluation of a camera–LiDAR driving world model, safety-aware scheduling for vision-language-action models, and a paper in progress on code-aware language-model hints for finding specification violations in fewer simulations.",
    "I am a B.S. student in Automobile & IT Convergence at Kookmin University (expected October 2028) and a member of KUSE, the automotive security club. I am in Irvine, CA, and I am looking for a research or software engineering internship in the United States.",
  ],
  personal: "",
  tools: [
    "Python",
    "C",
    "C++",
    "MATLAB",
    "Simulink",
    "PyTorch",
    "ROS 2",
    "OpenCV",
    "CAN",
    "Kvaser",
    "Linux",
    "Git",
  ],
  contact: {
    email: "yoonjuchloe0428@gmail.com",
    phone: "714-397-1399",
    github: "https://github.com/yoonju04",
    linkedin: "https://www.linkedin.com/in/chloe-cheong-4412883b5/",
  },
  entries: [
    {
      id: "falsification-paper",
      type: "Project",
      year: 2026,
      sort: "2026-12-31",
      dateLabel: "Oct 2026 – Present",
      title: "Code-Aware LLM Guidance for Simulation-Based Falsification",
      subtitle:
        "In progress · code-reading hints on a lightweight surrogate for ARCH-COMP falsification",
      body: [
        "A paper in progress, grown from an NVIDIA × Nebius hackathon project on the Physical AI track. That project is a CARLA software-in-the-loop pipeline that injects faults into an MPC lateral controller and searches for unsafe MPC-to-LQR handovers. Safety verdicts in the pipeline are made by code, not by a language model. The public hackathon repository is linked below.",
        "The paper asks whether hints from a small language model that has read the system code and the requirements help a lightweight surrogate find specification violations in fewer simulations. On ARCH-COMP falsification benchmarks, including Simulink automatic-transmission specifications, the design reads the requirements and the code once per specification. Those hints become features and prior lengthscales for a Gaussian-process surrogate. A later design fine-tunes the hint model by question family and uses it to propose edits to the inputs the search tries. The experiments are pre-registered against random search and the surrogate alone. Results are not ready to report.",
      ],
      tech: [
        "Python",
        "MATLAB",
        "Simulink",
        "Gaussian Processes",
        "CARLA",
        "MPC",
      ],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/yoonju04/SIL_HACKATHON",
        },
      ],
    },
    {
      id: "vla-scheduler",
      type: "Project",
      year: 2026,
      sort: "2026-12-30",
      dateLabel: "Sep 2026 – Present",
      title:
        "Safety-Aware Adaptive Scheduling for Vision-Language-Action Models",
      subtitle:
        "In progress · when to refresh the scene, replan, or keep the current action",
      body: [
        "Developing a joint scheduler for vision-language-action models. Given an estimated time-to-hazard and a compute budget, one decision chooses whether to refresh the scene model, recompute an action, or keep, replace, or fall back from the current trajectory.",
        "The stack under study is fast–slow: a slow understanding model exposes its key-value cache, a faster action model reads that cache, and a small decision module is meant to run only when risk is high. The evaluation plan applies measured compute delay to the vehicle in closed loop and compares against fixed-rate fast–slow baselines. No benchmark scores yet. The repository is private.",
      ],
      tech: ["Python", "PyTorch", "CARLA"],
      links: [],
    },
    {
      id: "alpha-2026",
      type: "Project",
      year: 2026,
      sort: "2026-06-15",
      dateLabel: "Jan 2026 – Jun 2026",
      title: "Camera–LiDAR Driving World Model",
      subtitle: "Kookmin Alpha Project 2026 · team of 4 · evaluation",
      body: [
        "Analyzed and evaluated an existing MUVO-style world model that predicts future camera and LiDAR frames from past sensor data and driving actions. The model was trained on about 75,600 CARLA frames. This was a four-person Kookmin University Alpha Project in the 2026-1 semester, 15 weeks, with the final report on 15 June 2026.",
        "Her part was the sequence path: fusion into the RSSM forward pass, trainer11 with truncated backpropagation through time, and a GRU waypoint head on the RSSM state, evaluated with ADE and FDE. On 30 April she found that the decoder never produced future predictions, so the model was reconstructing the past. She suggested a loss fix; the project write-up says that fix was not carried into the main notebook right away.",
      ],
      tech: ["Python", "PyTorch", "PyTorch Lightning", "CARLA"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ChaeYeonKim0204/Alpha-Project-2026",
        },
      ],
    },
    {
      id: "can-ids-experience",
      type: "Experience",
      year: 2026,
      sort: "2026-05-31",
      dateLabel: "Sep 2025 – May 2026",
      title: "Automotive CAN Bus Intrusion Detection",
      subtitle: "First author · Kookmin University, Seoul",
      body: [
        "Collected Audi A7 CAN traffic with Python and Kvaser, including denial-of-service, fuzzing, and spoofing attacks.",
        "Developed a Dual-TCN intrusion detector with robust scaling on vehicle-independent CAN features, aimed at detection that still holds on another vehicle. First-authored the paper in the KSAE 2026 Annual Spring Conference proceedings, with a comparison against a UIDS baseline.",
      ],
      tech: ["Python", "CAN", "Kvaser", "PyTorch"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/kha-2/CAN_IDS",
        },
      ],
    },
    {
      id: "ksae-2026",
      type: "Publication",
      year: 2026,
      sort: "2026-05-01",
      dateLabel: "Spring 2026",
      title:
        "교차 차량 일반화를 위한 Robust-Scaling 및 Dual-TCN 기반 CAN 침입 탐지 시스템",
      subtitle:
        "Robust-Scaling and Dual-TCN based CAN Intrusion Detection for Cross-Vehicle Generalization",
      body: [
        "Oral presentation, as first author, at the 2026 KSAE Annual Spring Conference. The paper is a CAN intrusion detector for cross-vehicle generalization, using robust scaling and a dual temporal convolutional network.",
        "Detection is packet-level, over normal traffic, denial of service, fuzzing, and spoofing. It is joint work. The code is in the linked repository.",
      ],
      tech: ["CAN", "PyTorch", "TCN", "Python"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/kha-2/CAN_IDS",
        },
      ],
    },
    {
      id: "virtual-autorace-2025",
      type: "Project",
      year: 2025,
      sort: "2025-08-18",
      dateLabel: "May 2025 – Aug 2025",
      title: "Autonomous Navigation in MORAI Simulation",
      subtitle: "2025 Virtual Autorace · Team Autonome · Team lead",
      body: [
        "Led a four-person team, Autonome, in the 2025 Virtual Autorace (MORAI · WeGo). Entry was 21 May 2025, with a preliminary presentation on 24 June and the contest window through 18 August. The stack was ROS Noetic on the team laptop, linked to the organizer’s MORAI simulator.",
        "She built the camera calibration and bird’s-eye-view pipeline, showed that treating lanes as costmap obstacles fails when lanes multiply or cross, and designed a lane-centerline to TEB via-points approach. That design was not integrated before the final. She also traced mid-run stalls to the planner rather than the map, and compared waypoint, A*, and SBPL alternatives.",
      ],
      tech: ["ROS", "SLAM", "AMCL", "TEB", "OpenCV", "Python"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ChaeYeonKim0204/Virtual-Autorace-2025",
        },
      ],
    },
    {
      id: "seame-2025",
      type: "Project",
      year: 2025,
      sort: "2025-07-18",
      dateLabel: "May 2025 – Jul 2025",
      title: "Autonomous Lane Following on a Scale Car",
      subtitle: "SEA:ME Hackathon 2025 · Team Autonome · Team lead",
      body: [
        "Led a four-person team, Autonome, at the 2025 SEA:ME Hackathon in Seoul, 16–18 July. She formed the team on 6–7 May. The stack was camera-only ROS 2 Humble on a PiRacer Pro (Raspberry Pi 4). The team completed the course, passed the child-protection zone, and finished 12th of 24.",
        "She developed PID lane-following nodes during the contest, including a DonkeyCar PID port, a histogram-and-PID lane node, and a C++ port. The final race node was based on a teammate’s lighter pipeline, which the team then extended. She co-led the child-protection-zone slowdown: many red pixels in the camera view trigger a speed reduction. Lane detection uses a white HSV mask, a trapezoid region of interest, Canny edges, and Hough lines.",
      ],
      tech: ["Python", "ROS 2", "OpenCV", "Raspberry Pi", "C++"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/ChaeYeonKim0204/seame-2025",
        },
      ],
    },
    {
      id: "kookmin",
      type: "Education",
      year: 2024,
      sort: "2024-01-01",
      dateLabel: "2024 – Oct 2028 (Expected)",
      title: "Kookmin University",
      subtitle: "B.S. Automobile & IT Convergence",
      body: [
        "Bachelor of Science in Automobile & IT Convergence at Kookmin University in Seoul, expected October 2028.",
        "Activity: KUSE (Automotive Security Club).",
      ],
      tech: [],
      links: [],
    },
  ],
};
