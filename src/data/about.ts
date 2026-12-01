export interface AboutSkill { name: string; projects: { title: string; slug: string }[]; }
export interface AboutChapter {
  slug: "education" | "skills" | "achievements" | "now";
  chapter: number;
  title: string;
  category: string;
  motif: string;
  label: string;
  paragraphs: string[];
  skillGroups?: { area: string; skills: AboutSkill[]; note?: string }[];
}
export interface AboutContent {
  name: string; heading: string; prologue: string; identity: string; story: string[];
  portrait: { src: string | null; srcSet?: string; alt: string; placeholder: string };
  actions: { resume: string; contact: string; resumeLabel: string; contactLabel: string };
  seo: { title: string; description: string; url: string; sameAs: string[] };
  storyHeading: string; storyIntro: string; closeLabel: string; timelineHeading: string;
  chapters: AboutChapter[];
  milestones: { id: string; label: string; period: string; detail: string }[];
  nextChapter: string; availability: string;
}
const project = (title: string, slug: string) => ({ title, slug });
const devhabit = project("DevHabit", "devhabit");
const keyburm = project("KeyBurm", "keyburm");
const fusion = project("Fusion 11", "fusion-11");

export const about: AboutContent = {
  name: "Ye Thiha", heading: "About", prologue: "Prologue",
  identity: "Full-stack developer and final-year CS student in Yangon",
  story: ["[TODO: share what drew you to software engineering and the problems you enjoy solving.]", "[TODO: add a short story about how you work, what you value, and what you want to build next.]"],
  portrait: { src: null, alt: "Portrait of Ye Thiha", placeholder: "[TODO: add your portrait photo]" },
  actions: { resume: "/resume.pdf", contact: "/appointment", resumeLabel: "Download Resume", contactLabel: "Let's talk" },
  seo: {
    title: "About Ye Thiha | Full-Stack Developer",
    description: "Meet Ye Thiha, a full-stack developer and final-year Computer Science (Software Engineering) student at UIT in Yangon, Myanmar. Explore his education, skills, and projects.",
    url: "https://ysurf.online/about",
    sameAs: ["https://github.com/Ye-Thihaa", "https://linkedin.com/in/ye-thihaa"],
  },
  storyHeading: "My story", storyIntro: "Four parts of the prologue. Open a strip to explore.", closeLabel: "Close story chapter",
  timelineHeading: "Along the way",
  chapters: [
    { slug: "education", chapter: 1, title: "Education", category: "Foundations", motif: "01", label: "Learning / building", paragraphs: ["UIT · Yangon, Myanmar", "Final-year Computer Science student · Software Engineering", "[TODO: degree title, study dates, relevant coursework, and graduation date.]" ] },
    { slug: "skills", chapter: 2, title: "Skills", category: "Tools & practice", motif: "</>", label: "From idea to interface", paragraphs: ["Follow a technology to the projects that use it. Expand a tag to see its project links."], skillGroups: [
      { area: "Frontend", skills: [{ name: "React", projects: [devhabit, keyburm] }, { name: "TypeScript", projects: [devhabit, keyburm] }, { name: "Tailwind", projects: [devhabit, keyburm] }] },
      { area: "Backend", skills: [{ name: "TanStack Start", projects: [devhabit] }, { name: "Node.js", projects: [keyburm] }] },
      { area: "Data / AI", skills: [{ name: "Convex", projects: [devhabit] }, { name: "AI / LLM", projects: [fusion] }] },
      { area: "Automation", skills: [], note: "[TODO: automation tools and the projects that used them.]" },
      { area: "DevOps", skills: [{ name: "Vercel", projects: [devhabit] }] },
    ] },
    { slug: "achievements", chapter: 3, title: "Achievements", category: "Shared milestones", motif: "*", label: "Built with others", paragraphs: ["[TODO: hackathon names, years, teams, and verified results.]", "[TODO: project shows, exhibitions, and what you presented.]" ] },
    { slug: "now", chapter: 4, title: "Now", category: "Work in progress", motif: "_", label: "Still writing", paragraphs: ["[TODO: what you're currently building.]", "[TODO: what you're learning and the questions you're exploring.]" ] },
  ],
  milestones: [
    { id: "uit", label: "UIT", period: "[TODO: year]", detail: "Computer Science (Software Engineering) · [TODO: start date and a key learning milestone.]" },
    { id: "first-build", label: "First build", period: "[TODO: year]", detail: "[TODO: your first meaningful software project and what it taught you.]" },
    { id: "team", label: "Building together", period: "[TODO: year]", detail: "Team projects include SwarmLens and DevHabit. [TODO: dates and your contributions.]" },
    { id: "today", label: "Today", period: "Final year", detail: "Final-year CS student in Yangon. [TODO: your current focus.]" },
  ],
  nextChapter: "Next chapter: Projects", availability: "Open to internships and freelance work",
};

export const aboutPerson = {
  "@context": "https://schema.org", "@type": "Person", name: about.name,
  jobTitle: "Full-stack developer", url: "https://ysurf.online/", sameAs: about.seo.sameAs,
  description: about.identity,
  affiliation: { "@type": "EducationalOrganization", name: "UIT", address: { "@type": "PostalAddress", addressLocality: "Yangon", addressCountry: "MM" } },
};
