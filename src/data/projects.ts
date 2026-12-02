export type ProjectTab = "Overview" | "Architecture" | "Results" | "Stack";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectTeamMember {
  name: string;
  github: string;
}

export interface ProjectData {
  slug: string;
  chapter: number;
  title: string;
  category: string;
  posterImage: string;
  posterAlt: string;
  posterTone: "cyan" | "violet" | "amber" | "green" | "rose";
  summary: string;
  role: string;
  context?: string;
  stack: string[];
  tabs: Record<ProjectTab, string>;
  links: ProjectLink[];
  metrics: ProjectMetric[];
  screenshotNote?: string;
  team?: ProjectTeamMember[];
  roadmap?: string[];
  livePreview?: string;
}

const projectRecords: ProjectData[] = [
  {
    slug: "swarm-lens",
    chapter: 1,
    title: "SwarmLens",
    category: "Distributed Systems",
    posterImage: "/posters/swarm-lens.svg",
    posterAlt: "Abstract SwarmLens poster with a three-node distributed network",
    posterTone: "cyan",
    summary:
      "A live-event photo system running across three independent servers without a shared database or coordinator.",
    role: "[TODO: exact role and contributions]",
    context: "CST-8114 Distributed Programming · Group 10 team project",
    stack: ["React", "TypeScript", "Node.js", "CRDT", "Raft", "Gossip replication"],
    tabs: {
      Overview:
        "SwarmLens keeps a live-event photo wall available while nodes fail, reconnect, and accept writes offline. The system combines gossip replication, CRDT likes, Raft leader election, quorum reads, and an offline outbox.",
      Architecture:
        "Three independent servers replicate state through gossip. Raft elects a leader for coordinated operations, while quorum reads make the consistency trade-off explicit during partitions.",
      Results:
        "The supplied benchmark results show fast convergence after burst uploads and a measurable freshness improvement when reads use R=2 instead of R=1 during a partition.",
      Stack:
        "React and TypeScript power the client experience. The distributed server uses independent Node.js processes, gossip replication, CRDT-based likes, Raft, quorum reads, and an offline outbox.",
    },
    links: [
      { label: "GitHub", href: "https://github.com/Ye-Thihaa/SwarmLens-ServerPlusClient", external: true },
      { label: "Live Demo", href: "#", external: false },
    ],
    metrics: [
      { label: "Convergence · 200 uploads", value: "1.89s" },
      { label: "Leader re-election · min / mean / max", value: "0.19s / 0.29s / 0.85s" },
      { label: "Throughput · 1 / 2 / 3 / 4 nodes", value: "81 / 132 / 164 / 220 uploads/s" },
      { label: "Partition freshness · R=1 vs R=2", value: "9/30 vs 20/20" },
    ],
    screenshotNote: "[TODO: replace abstract poster with SwarmLens screenshot or GIF]",
  },
  {
    slug: "devhabit",
    chapter: 2,
    title: "DevHabit",
    category: "Developer Analytics",
    posterImage: "/posters/devhabit.svg",
    posterAlt: "Abstract DevHabit poster showing a navigable 3D code city",
    posterTone: "violet",
    summary:
      "A coding-habit dashboard combining GitHub and WakaTime activity, daily logs, and an interactive demo Code City.",
    role: "[TODO: exact role and contributions]",
    context: "Five-builder team project · Code City metrics and activity use demo data",
    stack: ["React", "TypeScript", "TanStack Start", "Convex", "GitHub OAuth", "WakaTime", "Three.js", "Tailwind", "Vercel"],
    tabs: {
      Overview:
        "DevHabit brings GitHub commits, opt-in WakaTime tracking, and self-reported daily logs into descriptive dashboards, correlations, predictions, and data-quality reporting. Its interactive Code City lets visitors explore the project with the five builders, simulations, and a keyboard-accessible module picker. City metrics, member activity, and the exhibition feed are demo data, not measurements of developer quality or a developer ranking.",
      Architecture:
        "TanStack Start serves the React interface and server routes on Vercel. Convex handles the database, server functions, and GitHub OAuth authentication. GitHub activity sync and opt-in WakaTime ingestion feed the dashboards. Three.js renders the demo city, with an SVG fallback for the landing preview. The burnout-risk score is rule-based; optional LLM narration falls back to clearly labelled mock text when no provider is configured. Code City and team activity use deterministic seeded providers until connected to real analytics.",
      Results:
        "The supplied documentation describes the dashboard, data-quality reporting, team explorer, and interactive exhibition features. Code City metrics and activity remain simulated, and what-if predictions are an educational model rather than validated forecasts. The rule-based burnout-risk indicator is not a clinical assessment. [TODO: add verified test results, product outcomes, or user feedback]",
      Stack:
        "React and TypeScript with TanStack Start, Convex database/functions/auth, GitHub OAuth, opt-in WakaTime integration, Three.js, Tailwind, and Vercel. Live provider credentials stay server-side; demo providers are labelled separately from measured data.",
    },
    links: [
      { label: "Live Demo", href: "https://dev-habit-pi.vercel.app/", external: true },
      { label: "GitHub", href: "https://github.com/Ye-Thihaa/DevHabit", external: true },
    ],
    metrics: [{ label: "Builders", value: "5" }],
    screenshotNote: "[TODO: add DevHabit screenshot or looping product video]",
    livePreview: "https://dev-habit-pi.vercel.app/",
    team: [
      { name: "Ye Thiha", github: "https://github.com/Ye-Thihaa" },
      { name: "Khant Lin Htoo", github: "https://github.com/Khant919" },
      { name: "Thin Thu Win Aung", github: "https://github.com/thinthu" },
      { name: "Thuriya Ye Naing", github: "https://github.com/theYE-8266-viren-Nai" },
      { name: "May Thu Zar Khin", github: "https://github.com/M-T-K0" },
    ],
    roadmap: [
      "Connect the Code City data shape to typed Convex analytics queries.",
      "Replace seeded activity with server-verified GitHub webhooks and a real event feed.",
      "Validate simulations and profile the exhibition scene on the actual laptop and projector.",
    ],
  },
  {
    slug: "devmatch",
    chapter: 3,
    title: "DevMatch",
    category: "Matching Prototype",
    posterImage: "/posters/devmatch.svg",
    posterAlt: "Abstract DevMatch poster connecting job requirements with candidate skills",
    posterTone: "green",
    summary: "A job and candidate matching prototype with Supabase authentication, skill-overlap scoring, and optional external semantic inputs.",
    role: "[TODO: exact role and contributions]",
    context: "Collaborator-owned proof of concept · supplied source audit: 29 November 2026 at 6e2e80450300",
    stack: ["TypeScript", "React", "TanStack Start", "TanStack Router", "Supabase", "Vite", "Tailwind"],
    tabs: {
      Overview: "DevMatch explores matching job seekers with company opportunities through role-specific screens and concrete skill overlap. The supplied source audit describes a collaborator-owned prototype on the dev branch, not a production-ready matching service. [TODO: confirm your exact contribution and collaborator attribution]",
      Architecture: "TanStack Start and Router provide company and job-seeker screens. Supabase supplies authentication, migrations, and database policies, with server authentication checks in middleware. The matching module combines skill overlap with a provided similarity value; a separate trigger requests external embeddings. This is not evidence of an embedding model implemented locally, and the full hosted integration is not reproducible from the inspected tree alone.",
      Results: "The supplied audit checked commands and source paths at commit 6e2e80450300 on 29 November 2026. Build and lint scripts exist, but no automated test script is present. Runtime tests, hosted database policies, and external workflow behavior were not verified during that audit. No matching-quality or production outcomes are claimed.",
      Stack: "TypeScript, React, TanStack Start/Router, Supabase authentication and database policies, Vite, and Tailwind. Semantic similarity is an optional external input, not a locally implemented model.",
    },
    links: [
      { label: "Live Demo", href: "https://d3vm4tchh.vercel.app/", external: true },
      { label: "GitHub", href: "https://github.com/Ye-Thihaa/dev-match", external: true },
    ],
    metrics: [],
    screenshotNote: "[TODO: add a DevMatch screenshot or GIF]",
    roadmap: ["Document one reproducible matching example.", "Define the external embedding request and response contract.", "Add cross-role data-access tests."],
  },
  {
    slug: "a-yate-sitt",
    chapter: 4,
    title: "A Yate Sitt",
    category: "Urban Heat Intelligence",
    posterImage: "/posters/a-yate-sitt.svg",
    posterAlt: "Abstract A Yate Sitt poster with heat contours and cooling-center markers",
    posterTone: "amber",
    summary: "An urban heat intelligence prototype with citizen heat-risk maps, cooling-center search, reporting, and a planning dashboard.",
    role: "[TODO: exact role and contributions]",
    context: "Citizen app + government dashboard · prototype with a placeholder intervention estimator",
    stack: ["React", "TypeScript", "TanStack Router", "TanStack Query", "Tailwind CSS", "Framer Motion", "React Three Fiber", "MapLibre GL", "Recharts", "Python", "FastAPI", "Supabase", "PostGIS"],
    tabs: {
      Overview: "A Yate Sitt brings a citizen app and a planning dashboard together around urban heat. The documented frontend includes a heat-risk map, zone trends, nearby cooling centers, citizen reports, rankings, a report queue, and an intervention-estimate interface. The backend notes describe sample Yangon zones and cooling centers. The estimator currently uses a placeholder heuristic; it is not a validated AI prediction.",
      Architecture: "React and TypeScript use TanStack Router for navigation and TanStack Query for typed API hooks. MapLibre GL renders the heat map, Recharts shows trends, and React Three Fiber powers the landing hero. The documented backend uses FastAPI and Supabase/PostGIS for geospatial queries, reporting, risk recomputation, and intervention records. Frontend and backend endpoint lists differ for cooling-gap workflows, so those contracts still need verification. Scheduled n8n ingestion and a real model endpoint are proposed integrations, not confirmed implementations.",
      Results: "The supplied notes describe frontend routes, API functions and query hooks, maps, reporting forms, charts, and dashboard interactions. End-to-end hosted integration and predictive accuracy have not been verified here. Planner authentication and cooling-center route drawing are not implemented; the estimator is a placeholder heuristic. The demo backend uses permissive CORS, and service-role credentials must remain on the server. [TODO: add verified integration checks and measured outcomes]",
      Stack: "React, TypeScript, TanStack Router/Query, Tailwind CSS, Framer Motion, React Three Fiber, MapLibre GL, and Recharts on the frontend; Python, FastAPI, Supabase, and PostGIS in the documented backend. n8n ingestion and the real AI model remain integration proposals.",
    },
    links: [
      { label: "Live Demo", href: "https://a-yate-sitt.vercel.app/", external: true },
      { label: "GitHub · Frontend", href: "https://github.com/Ye-Thihaa/HeatMap-Client", external: true },
      { label: "GitHub · Backend", href: "https://github.com/Ye-Thihaa/HeatMap-Server", external: true },
    ],
    metrics: [],
    screenshotNote: "[TODO: add an A Yate Sitt screenshot or GIF]",
    roadmap: ["Verify the cooling-gap endpoint contracts between frontend and backend.", "Replace the heuristic estimator with a verified model integration.", "Confirm planner authentication and a routing API for cooling-center directions."],
  },
  {
    slug: "exam-room-generator",
    chapter: 5,
    title: "Exam Room Generator",
    category: "Operations Tool",
    posterImage: "/posters/exam-room.svg",
    posterAlt: "Abstract Exam Room Generator poster with a seating grid",
    posterTone: "rose",
    summary: "A university admin dashboard for exam-room assignment, seating plans, and teacher scheduling.",
    role: "[TODO: exact role and contributions]",
    stack: ["React", "Shadcn UI", "Supabase"],
    tabs: {
      Overview: "A practical admin workflow for turning exam constraints into usable room and seating plans.",
      Architecture: "[TODO: add architecture details]",
      Results: "[TODO: add validated outcomes or time saved]",
      Stack: "React, Shadcn UI, and Supabase.",
    },
    links: [
      { label: "Live Demo", href: "https://exam-rooms.vercel.app/", external: true },
      { label: "GitHub", href: "https://github.com/Ye-Thihaa/Exam-Rooms", external: true },
    ],
    metrics: [],
    screenshotNote: "[TODO: add Exam Room Generator screenshot or GIF]",
  },
];

export const projects = projectRecords.sort((a, b) => a.chapter - b.chapter);
export const getProject = (slug: string | undefined) => projects.find((project) => project.slug === slug);
