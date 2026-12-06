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
 * - Unverified results, publication acceptance, or claims of production deployment
 * - Links to private repositories (VLA); public research results must retain their scope and limitations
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
    "Automotive cybersecurity, autonomous-system safety, and AI-assisted verification.",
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
      "id": "falsification-paper",
      "type": "Project",
      "year": 2026,
      "sort": "2026-12-05",
      "dateLabel": "Oct 2026 – Present",
      "title": "Laya — Code-Aware Falsification of Cyber-Physical Systems",
      "subtitle": "Research in progress · ARCH-COMP · controlled experiments and negative results",
      "body": [
        "Motivation — Simulation-based falsification can be expensive. This project asks whether code-aware language-model guidance can reduce the number of simulations needed to discover a specification violation.",
        "Approach — The repository implements Gaussian-process search, code-derived features and priors, family-specific fine-tuning, candidate editing, and matched-seed comparisons against uniform search and GP-only baselines. Protocols, scripts and raw results are documented by experiment version.",
        "Evidence — In v6, GP found counterexamples in 14/20 campaigns, uniform editing in 11/20, original Laya in 6/20 and fine-tuned Laya in 4/20. The v9 oracle analysis found that strong candidates existed in the edit menu, suggesting selection as a bottleneck; the oracle used 4,732 additional simulations outside the search budget.",
        "Limitations — v10 showed a promising initial-point ranking signal, but v11 did not establish an end-to-end efficiency improvement. Held-out confirmation remains pending; no superiority or publication acceptance is claimed."
      ],
      "tech": [
        "Python",
        "MATLAB",
        "Simulink",
        "Gaussian Processes",
        "Bayesian Optimization",
        "LLM Fine-tuning",
        "ARCH-COMP"
      ],
      "links": [
        {
          "label": "Code & experiment records",
          "href": "https://github.com/yoonju04/Laya_article"
        },
        {
          "label": "Research protocols",
          "href": "https://github.com/yoonju04/Laya_article/tree/main/research"
        }
      ]
    },
    {
      "id": "sil-hackathon",
      "type": "Project",
      "year": 2026,
      "sort": "2026-12-04",
      "dateLabel": "2026",
      "title": "Safety Validation of Fault-Tolerant Steering Controllers",
      "subtitle": "NVIDIA × Nebius Physical AI hackathon · simulation-based safety verification",
      "body": [
        "Motivation — A backup steering controller is useful only if the system switches in time and recovers safely. The project investigates when an MPC-to-LQR handover becomes unsafe under computation and output faults.",
        "Approach — The CARLA software-in-the-loop pipeline combines fault injection, scenario feasibility checks, GP-guided sampling, paired runs, deterministic safety monitors and video explanations. Language models propose tests and explain evidence; they never decide safety verdicts.",
        "Evidence — The boundary analysis covers 149 graded runs (119 earlier + 30 valid final-campaign runs). In the tested drift cases, 13/13 had late or missed switches. GP boundary-sign accuracy was 0.73 versus a 0.64 majority baseline (n = 22).",
        "Limitations — These are simulation results, not a real-vehicle safety guarantee or certification. Boundary classification accuracy is not proof of superior counterexample-search efficiency."
      ],
      "tech": [
        "CARLA",
        "Python",
        "MPC",
        "LQR",
        "Gaussian Processes",
        "Fault Injection",
        "Nemotron"
      ],
      "links": [
        {
          "label": "Code & results",
          "href": "https://github.com/yoonju04/SIL_HACKATHON"
        },
        {
          "label": "Architecture",
          "href": "https://github.com/yoonju04/SIL_HACKATHON/blob/main/docs/ARCHITECTURE.md"
        },
        {
          "label": "Final campaign",
          "href": "https://github.com/yoonju04/SIL_HACKATHON/tree/main/result/result_12"
        }
      ]
    },
    {
      "id": "cloud-validation",
      "type": "Project",
      "year": 2026,
      "sort": "2026-12-03",
      "dateLabel": "Dec 2026 – Present",
      "title": "Failure Evidence & Replay for Cloud SIL Validation",
      "subtitle": "Engineering prototype · local demonstration · AWS architecture design",
      "body": [
        "Motivation — A software-in-the-loop failure can depend on execution timing and stale inputs, making it difficult for developers to reproduce locally.",
        "Approach — The prototype packages telemetry and execution context into versioned evidence capsules, tracks diagnosis hypotheses, gates verification experiments on approval, and produces a developer handoff. The stack includes FastAPI, Next.js, esmini adapters, and AWS infrastructure designs.",
        "Evidence — In the documented emulated-contention scenario, the nominal local run passes and the contention run fails. Context replay reproduces the failure with 82/82 consumed messages matching; a fresh-message intervention passes, supporting the stale-input hypothesis in that scenario.",
        "Limitations — The contention workload is deliberately constructed and runs locally, not on deployed AWS CARLA. AWS Batch, Step Functions and enterprise integrations remain designs or stubs. Root-cause confirmation stays with the developer."
      ],
      "tech": [
        "Python",
        "FastAPI",
        "Next.js",
        "esmini",
        "CARLA",
        "AWS Architecture",
        "Terraform",
        "Telemetry"
      ],
      "links": [
        {
          "label": "Prototype & limitations",
          "href": "https://github.com/yoonju04/cloud_based"
        }
      ]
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
        "My contribution was the sequence path: fusion into the RSSM forward pass, trainer11 with truncated backpropagation through time, and a GRU waypoint head on the RSSM state, evaluated with ADE and FDE. On 30 April I found that the decoder never produced future predictions, so the model was reconstructing the past. I suggested a loss fix; the project write-up says that fix was not carried into the main notebook right away.",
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
        "Robust-Scaling and Dual-TCN Based CAN Intrusion Detection for Cross-Vehicle Generalization",
      subtitle:
        "KSAE Annual Spring Conference 2026 · first author · oral presentation",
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
        "I built the camera calibration and bird’s-eye-view pipeline, showed that treating lanes as costmap obstacles fails when lanes multiply or cross, and designed a lane-centerline to TEB via-points approach. That design was not integrated before the final. I also traced mid-run stalls to the planner rather than the map, and compared waypoint, A*, and SBPL alternatives.",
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
        "Led a four-person team, Autonome, at the 2025 SEA:ME Hackathon in Seoul, 16–18 July. I formed the team on 6–7 May. The stack was camera-only ROS 2 Humble on a PiRacer Pro (Raspberry Pi 4). The team completed the course, passed the child-protection zone, and finished 12th of 24.",
        "I developed PID lane-following nodes during the contest, including a DonkeyCar PID port, a histogram-and-PID lane node, and a C++ port. The final race node was based on a teammate’s lighter pipeline, which the team then extended. I co-led the child-protection-zone slowdown: many red pixels in the camera view trigger a speed reduction. Lane detection uses a white HSV mask, a trapezoid region of interest, Canny edges, and Hough lines.",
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
      "id": "uav-fuzzing",
      "type": "Project",
      "year": 2025,
      "sort": "2025-04-30",
      "dateLabel": "Nov 2024 – Apr 2025",
      "title": "UAV Fuzzing & Wireless Security Research",
      "subtitle": "KUSE · Kookmin University · attack-scenario design",
      "body": [
        "At KUSE, I worked on UAV fuzzing and wireless security. I designed GPS-jamming scenarios and studied how drone fail-safe behavior differs between communication loss and navigation-signal disruption.",
        "I gained hands-on experience setting up GNU Radio and HackRF research environments and explored PX4 and Gazebo simulation.",
        "This project focused on scenario design and analysis; successful live jamming or hardware-level validation is not claimed."
      ],
      "tech": [
        "GNU Radio",
        "HackRF",
        "PX4",
        "Gazebo",
        "UAV Fuzzing",
        "Wireless Security"
      ],
      "links": []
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
