export interface ServiceOffer {
  slug: string; chapter: number; title: string; description: string; category: string; motif: string;
  audience: string; deliverables: string[]; timeline: string; tech: string[]; projectSlugs: string[]; projectNote?: string;
}
export const services: ServiceOffer[] = [
  {
    slug: "web-services", chapter: 1, title: "Web Services", category: "From interface to database", motif: "</>",
    description: "Fast, responsive websites and web apps, from database design to a clear, polished interface.",
    audience: "For people and teams who need a clear website, a useful web app, or a better way to manage their work online.",
    deliverables: ["A responsive interface built around your core user flows.", "Database design and API integrations where the project needs them.", "Deployment, setup notes, and a walkthrough so you can take over with confidence."],
    timeline: "I estimate the schedule after we agree on the pages, integrations, and release scope. [TODO: confirm typical delivery range]",
    tech: ["React", "TypeScript", "Astro", "Node.js", "Next.js", "[TODO: confirm framework, database, and hosting for your scope]"],
    projectSlugs: ["devhabit", "devmatch", "a-yate-sitt", "exam-room-generator"],
  },
  {
    slug: "mobile-apps", chapter: 2, title: "Mobile App Development", category: "From idea to release", motif: "[▯]",
    description: "Cross-platform mobile apps built for real users, from idea to a working release.",
    audience: "For teams turning a focused idea into a mobile app, or bringing an existing service to people on their phones.",
    deliverables: ["A cross-platform app with focused navigation and usable screens.", "Connections to the APIs and data your app needs.", "A tested release build and handover notes. [TODO: confirm target platforms and store submission scope]"],
    timeline: "I plan milestones around the main screens, device features, and release requirements. [TODO: confirm typical delivery range]",
    tech: ["React Native", "TypeScript", "[TODO: confirm backend, native integrations, and release tooling]"],
    projectSlugs: [], projectNote: "[TODO: confirm a mobile project to feature]",
  },
  {
    slug: "chatbot-automation", chapter: 3, title: "Chatbot & Automation", category: "Connected workflows", motif: "{↔}",
    description: "Chatbots for Telegram and Messenger, plus n8n workflows that remove repetitive work.",
    audience: "For people and teams spending time on repeat questions, manual updates, and tasks that should connect across their tools.",
    deliverables: ["A chatbot conversation flow built around the task people need to complete.", "n8n workflows connecting the agreed tools, with practical error handling.", "Setup documentation and a walkthrough of the workflow and its handover."],
    timeline: "I map the workflow first, then estimate around the integrations and testing needed. [TODO: confirm typical delivery range]",
    tech: ["n8n", "Telegram", "Messenger", "Node.js", "[TODO: confirm APIs, model provider if needed, and hosting]"],
    projectSlugs: [], projectNote: "[TODO: confirm project slugs demonstrating implemented n8n workflows, Telegram, and Messenger chatbots]",
  },
  {
    slug: "seo-maintenance", chapter: 4, title: "SEO & Maintenance", category: "Keep improving", motif: "↗",
    description: "Search optimization, performance tuning, updates, and ongoing support to keep your site healthy and discoverable.",
    audience: "For people with an existing site who want clearer search previews, faster pages, and a practical plan for keeping things up to date.",
    deliverables: ["A prioritized review of technical SEO, accessibility, and page performance.", "Agreed improvements to metadata, images, loading behavior, and site structure.", "An update log and maintenance handover. [TODO: confirm ongoing support scope and cadence]"],
    timeline: "I scope the first review separately from follow-up fixes and ongoing support. [TODO: confirm turnaround and maintenance cadence]",
    tech: ["[TODO: confirm audit tools, analytics, and deployment access for your site]"],
    projectSlugs: [], projectNote: "[TODO: confirm a project demonstrating SEO and maintenance work]",
  },
];
export const servicePage = {
  intro: "Websites, mobile apps, connected workflows, and ongoing care — shaped around the problem you need to solve.",
  description: "Web Services, Mobile App Development, Chatbot & Automation, and SEO & Maintenance by Ye Thiha. Explore the scope and discuss your project.",
  note: "Draft scopes to start the conversation. [TODO: confirm timelines, project-specific tools, and support arrangements]",
  process: [
    { title: "Discover", description: "Understand the problem, constraints, and what success means." },
    { title: "Design", description: "Map the flow and agree on a focused direction." },
    { title: "Build", description: "Develop the solution and review it together." },
    { title: "Deliver", description: "Verify, hand over, and plan what comes next." },
  ],
  faqs: [
    { question: "How do we start a project?", answer: "[TODO: supply your discovery and kickoff process]" },
    { question: "How do you estimate cost and timeline?", answer: "[TODO: supply your estimation approach]" },
    { question: "Can you work with an existing codebase?", answer: "[TODO: confirm scope and requirements for existing projects]" },
    { question: "What happens after launch?", answer: "[TODO: confirm handover and support arrangements]" },
    { question: "Are you available for team projects?", answer: "[TODO: confirm collaboration and availability details]" },
  ],
};
