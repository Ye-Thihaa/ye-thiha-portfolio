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
    category: "Web App",
    posterImage: "/posters/devhabit.svg",
    posterAlt: "Abstract DevHabit poster showing a navigable 3D code city",
    posterTone: "violet",
    summary:
      "A developer performance analytics system that turns a team project into a navigable 3D Code City.",
    role: "[TODO: exact role and contributions]",
    context: "Team project with five builders",
    stack: ["React", "TypeScript", "TanStack Start", "Convex", "Three.js", "Tailwind", "Vercel"],
    tabs: {
      Overview:
        "DevHabit makes project activity legible as a place: a navigable 3D Code City where teams can explore habits, contribution patterns, and the shape of their work.",
      Architecture:
        "The app combines a React and TypeScript interface with TanStack Start, Convex data, and a Three.js visualization layer deployed on Vercel.",
      Results:
        "[TODO: add validated product outcomes, user feedback, or adoption metrics]",
      Stack:
        "React, TypeScript, TanStack Start, Convex, Three.js, Tailwind, and Vercel.",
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
      { name: "[TODO: builder 2]", github: "[TODO: GitHub URL]" },
      { name: "[TODO: builder 3]", github: "[TODO: GitHub URL]" },
      { name: "[TODO: builder 4]", github: "[TODO: GitHub URL]" },
      { name: "[TODO: builder 5]", github: "[TODO: GitHub URL]" },
    ],
    roadmap: [
      "[TODO: next roadmap item]",
      "[TODO: next roadmap item]",
      "[TODO: next roadmap item]",
    ],
  },
  {
    slug: "keyburm",
    chapter: 4,
    title: "KeyBurm",
    category: "Web App",
    posterImage: "/posters/keyburm.svg",
    posterAlt: "Abstract KeyBurm poster with a keyboard grid",
    posterTone: "amber",
    summary: "Typing practice for Myanmar and English with timed and word-based challenges.",
    role: "[TODO: exact role and contributions]",
    stack: ["React", "TypeScript", "TailwindCSS", "Node.js"],
    tabs: {
      Overview: "A focused typing practice experience designed around language modes and repeatable test sessions.",
      Architecture: "[TODO: add architecture details]",
      Results: "[TODO: add validated outcomes or usage metrics]",
      Stack: "React, TypeScript, TailwindCSS, and Node.js.",
    },
    links: [
      { label: "Live Demo", href: "https://key-burm.vercel.app/", external: true },
      { label: "GitHub", href: "https://github.com/Ye-Thihaa/KeyBurm", external: true },
    ],
    metrics: [],
    screenshotNote: "[TODO: add KeyBurm screenshot or GIF]",
  },
  {
    slug: "fusion-11",
    chapter: 3,
    title: "Fusion 11",
    category: "AI / Interactive",
    posterImage: "/posters/fusion-11.svg",
    posterAlt: "Abstract Fusion 11 poster with energy grid lines",
    posterTone: "green",
    summary: "An interactive explainer for Myanmar's next energy step with a map, calculator, and AI chatbot.",
    role: "[TODO: exact role and contributions]",
    stack: ["React", "TypeScript", "AI / LLM"],
    tabs: {
      Overview: "An interactive way to explore SNPP, energy use, and the questions people bring to the topic.",
      Architecture: "[TODO: add architecture details]",
      Results: "[TODO: add validated outcomes or judging results]",
      Stack: "React, TypeScript, and AI / LLM tooling.",
    },
    links: [
      { label: "Live Demo", href: "https://fusion-11.vercel.app/", external: true },
      { label: "GitHub", href: "https://github.com/Ye-Thihaa/fusion-11", external: true },
    ],
    metrics: [],
    screenshotNote: "[TODO: add Fusion 11 screenshot or GIF]",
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
