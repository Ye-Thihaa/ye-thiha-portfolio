export interface ServiceOffer {
  slug: string; chapter: number; title: string; category: string; motif: string;
  audience: string; deliverables: string[]; timeline: string; tech: string[]; projectSlugs: string[];
}
export const services: ServiceOffer[] = [
  { slug: "full-stack", chapter: 1, title: "Full-Stack Web Apps", category: "From interface to database", motif: "</>", audience: "[TODO: confirm ideal clients and project types]", deliverables: ["[TODO: confirm application scope, deployment, and handover deliverables]"], timeline: "[TODO: confirm typical timeline after scope review]", tech: ["React", "TypeScript", "Node.js", "Tailwind"], projectSlugs: ["keyburm", "devhabit"] },
  { slug: "ai-automation", chapter: 2, title: "AI Chatbots and Automation", category: "Connected workflows", motif: "{↔}", audience: "[TODO: confirm teams and workflows this offer serves]", deliverables: ["[TODO: confirm chatbot, workflow, and integration deliverables]"], timeline: "[TODO: confirm typical timeline after scope review]", tech: ["[TODO: confirm n8n]", "[TODO: confirm Telegram]", "[TODO: confirm Messenger]", "AI / LLM"], projectSlugs: ["fusion-11"] },
  { slug: "dashboards-admin", chapter: 3, title: "Dashboards and Admin Tools", category: "Clarity for operations", motif: "[▦]", audience: "[TODO: confirm operational teams and admin use cases]", deliverables: ["[TODO: confirm dashboards, permissions, and reporting scope]"], timeline: "[TODO: confirm typical timeline after scope review]", tech: ["React", "TypeScript", "Supabase", "Shadcn UI"], projectSlugs: ["exam-room-generator", "devhabit"] },
  { slug: "data-computer-vision", chapter: 4, title: "Data and Computer Vision Tools", category: "From inputs to insight", motif: "◎", audience: "[TODO: confirm data and computer vision use cases]", deliverables: ["[TODO: confirm data pipelines, models, and evaluation deliverables]"], timeline: "[TODO: confirm typical timeline after scope review]", tech: ["[TODO: confirm data and computer vision stack]"], projectSlugs: [] },
];
export const servicePage = {
  intro: "Web apps, useful automation, and focused tools — shaped around the problem you need to solve.",
  note: "[TODO: confirm these offers, deliverables, tools, and timelines]",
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
