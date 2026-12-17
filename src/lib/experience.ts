export type ExperienceLink = { label: string; href: string };

export type ExperienceEntry = {
  role: string;
  company?: string;
  period: string;
  paragraphs: string[];
  tags: string[];
  links?: ExperienceLink[];
};

export const experienceRoles: ExperienceEntry[] = [
  {
    role: "Growth and Engineering",
    company: "octuedit",
    period: "November 2026 — Present",
    paragraphs: [
      "Driving growth and engineering for octuedit's AI video editing platform — positioning, content and campaigns alongside building and shipping the product.",
    ],
    tags: ["growth", "engineering", "content", "positioning"],
  },
  {
    role: "AI Engineer",
    company: "Bodhx.ai",
    period: "September 2026 — November 2026",
    paragraphs: [
      "Contribute to BodhX.ai's AI business platform across agent workflows, Plugins, Channels, Inbox, CRM and sales reminders. My work connects product requirements with implementation and testing: I investigate how features behave in real user journeys, turn problems into reproducible cases, and develop local fixes with regression coverage and verification records.",
      "Work includes Google Sheets setup and operational readiness, WhatsApp multi-agent routing, agent and channel switching, Inbox filters, and Mail connection and recovery flows. For attendance-agent workflows, I specify sender authorization, spreadsheet and worksheet selection, duplicate-entry handling, and accurate success or failure responses. I document configuration gaps and the checks needed before release.",
      "Alongside engineering, I develop social media marketing content — product messaging, captions, social-post drafts and promotional videos. I produce product demos in Hindi and Indian English, coordinating scripts, branding, screen recordings and voiceovers across narrated and silent formats.",
    ],
    tags: [
      "typescript",
      "node.js",
      "agent workflows",
      "product integrations",
      "regression testing",
      "product demos",
      "social media marketing",
    ],
  },
  {
    role: "AI Engineer",
    company: "MCPfy.ai",
    period: "Internship · Aug 2026",
    paragraphs: [
      "Designed the company's website — the visual design of the marketing site and the front-end that ships it. Alongside that, MCP-based developer tooling: built and integrated the APIs that agent workflows ran on, chased down reliability bugs, and tested the integrations other people's agents depended on.",
    ],
    tags: ["web design", "next.js", "tailwind", "typescript", "mcp", "rest apis", "git"],
  },
  {
    role: "Open source contributor",
    period: "ongoing",
    paragraphs: [
      "Features, bug fixes, documentation and performance work across AI/ML and developer tooling — mostly Python, JavaScript and agent frameworks.",
    ],
    tags: ["github", "hugging face", "langchain"],
  },
];

export const foundingRoles: ExperienceEntry[] = [
  {
    role: "Founder & AI Engineer",
    company: "Yetsy Studio",
    period: "2026 — present",
    paragraphs: [
      "Building a native desktop workspace for writing, planning, editing and exporting a film. A GPLv3 fork derived from Palmier Pro 0.7.6 — multitrack timeline, color, audio, captions, film planning and shot generation in one app — with an editing agent that runs on an existing Codex or Claude Code login or a free local model, and media generation on the user's own provider key.",
    ],
    tags: ["swift", "swiftui", "python", "mcp", "anthropic", "openai"],
    links: [
      { label: "yetsyai.vercel.app", href: "https://yetsyai.vercel.app" },
      { label: "repository", href: "https://github.com/Adarsh-9182/yetsyai" },
    ],
  },
  {
    role: "Founder & AI Engineer",
    company: "NutriScan AI",
    period: "2026",
    paragraphs: [
      "Built the AI health agent end to end: the specialist roster and the supervisor that routes between them, and the clinical safety layer underneath — deterministic triage, structured clinical state, fail-closed escalation. Food-image and nutrition analysis is one of the signals it reasons over, not the product.",
    ],
    tags: ["typescript", "next.js", "react", "anthropic api", "tailwind", "vitest"],
    links: [
      { label: "nutritiscan.com", href: "https://www.nutritiscan.com" },
      { label: "agent repository", href: "https://github.com/Adarsh-9182/nutritiscan-ai" },
      { label: "app repository", href: "https://github.com/Adarsh-9182/nutritiscan" },
    ],
  },
  {
    role: "Founder & AI Engineer",
    company: "Paisa",
    period: "July 2026 — present",
    paragraphs: [
      "Building the product and the company. Agent architecture, secure bank integrations, the financial modules, the backend and the deploy pipeline — and presenting the whole thing to mentors and investors.",
    ],
    tags: ["typescript", "node", "anthropic api", "postgres", "vitest", "vercel"],
    links: [
      { label: "askpaisaai.com", href: "https://www.askpaisaai.com" },
      { label: "repository", href: "https://github.com/Adarsh-9182/paisa-core" },
    ],
  },
];

export const backgroundGroups: {
  label: string;
  lines: string[];
  links?: ExperienceLink[];
}[] = [
  {
    label: "education",
    lines: [
      "B.Tech — Lovely Professional University, Aug 2025 – April 2026. Dropped out.",
      "Bachelor of Arts, English Honours — IGNOU, distance learning, 2024–2027.",
    ],
  },
  {
    label: "exams",
    lines: ["Appeared in JEE Advanced."],
  },
  {
    label: "study",
    lines: ["Coursework in solutions architecture, AI/ML and agentic AI."],
  },
  {
    label: "talks",
    lines: ["Presented Paisa to mentors, investors and peers."],
  },
  {
    label: "elsewhere",
    lines: ["Contributing on GitHub, Hugging Face and to LangChain-adjacent agent tooling."],
    links: [{ label: "GitHub", href: "https://github.com/Adarsh-9182" }],
  },
];
