import { site } from "./site";
/**
 * All site copy lives here so pages stay layout-only.
 */

export type MenuItem = {
  title: string;
  desc: string;
  href: string;
  icon: string;
  /** Tailwind gradient classes for the item's thumbnail tile. */
  tile: string;
};

/** Left group of the Work mega-menu — eight selected projects. */
export const platformCloud: MenuItem[] = [
  {
    title: "Yetsy Studio",
    desc: "A native video editor with film planning, shot generation and an editing agent.",
    href: "/projects/yetsy-studio",
    icon: "sparkles",
    tile: "from-emerald-100 to-green-200 dark:from-emerald-500/25 dark:to-green-500/10",
  },
  {
    title: "Paisa",
    desc: "AI CFO and AI-native ERP. The model never computes a number.",
    href: "/projects/paisa",
    icon: "chart",
    tile: "from-teal-100 to-emerald-200 dark:from-teal-500/25 dark:to-emerald-500/10",
  },
  {
    title: "NutriScan AI",
    desc: "AI health agent with a deterministic clinical safety layer.",
    href: "/projects/nutritiscan-ai",
    icon: "flask",
    tile: "from-rose-100 to-pink-200 dark:from-rose-500/25 dark:to-pink-500/10",
  },
  {
    title: "Playdeck",
    desc: "A browser arcade with 20 original games.",
    href: "/projects/playdeck",
    icon: "sparkles",
    tile: "from-lime-100 to-stone-200 dark:from-lime-500/20 dark:to-stone-500/10",
  },
  {
    title: "Tiko",
    desc: "A cursor buddy that looks, talks and points.",
    href: "/projects/tiko",
    icon: "search",
    tile: "from-slate-100 to-indigo-200 dark:from-slate-500/25 dark:to-indigo-500/10",
  },
  {
    title: "Talktin",
    desc: "An AI voice studio built around a 60-second limit.",
    href: "/projects/talktin",
    icon: "chat",
    tile: "from-sky-100 to-blue-200 dark:from-sky-500/25 dark:to-blue-500/10",
  },
  {
    title: "Zylo",
    desc: "E-commerce for the parts that are actually hard.",
    href: "/projects/zylo",
    icon: "cloud",
    tile: "from-amber-100 to-orange-200 dark:from-amber-500/25 dark:to-orange-500/10",
  },
  {
    title: "Folio",
    desc: "Thirty PDF tools, and the file never leaves the device.",
    href: "/projects/folio",
    icon: "checks",
    tile: "from-violet-100 to-purple-200 dark:from-violet-500/25 dark:to-purple-500/10",
  },
];

/** Right group of the Work mega-menu — open-source libraries. */
export const platformOpenSource = [
  {
    title: "agent-framework",
    desc: "Agents that cannot invent a fact — the grounding machinery extracted from Paisa.",
    href: "/projects/agent-framework",
    tags: ["TS"],
  },
  {
    title: "cited-retrieval",
    desc: "Retrieval you can cite, and that answers the same way twice.",
    href: "/projects/cited-retrieval",
    tags: ["TS"],
  },
];

/** Focus mega-menu — a divided grid of two feature cells. */
export const solutionsMenu = [
  {
    title: "AI for money & health",
    desc: "Paisa and NutriScan AI — the two places a wrong answer costs the most.",
    href: "/projects/paisa",
  },
  {
    title: "Products & tools",
    desc: "Yetsy Studio, Playdeck, Folio, Harness, Tiko and the rest of the twelve systems.",
    href: "/projects",
  },
];

export const navLinks = [
  { label: "Experience", href: "/experience" },
  { label: "Stack", href: "/stack" },
  { label: "Writing", href: "/writing" },
  { label: "Playbook", href: "/playbook" },
];

/* ---------------------------------- hero --------------------------------- */

export const trustedLogos = [
  "TypeScript", "Python", "Next.js", "Anthropic", "OpenAI", "LangChain",
  "MCP", "PostgreSQL", "Docker", "Swift",
];

/* -------------------------------- surfaces -------------------------------- */

export const surfaceGroups = [
  {
    label: "AI for money & health",
    items: ["Paisa", "NutriScan AI", "agent-framework", "cited-retrieval", "MCPfy Inspector"],
  },
  {
    label: "Products",
    items: ["Playdeck", "Tiko", "Talktin", "Zylo", "Harness", "Folio"],
  },
  {
    label: "Stack",
    items: ["TypeScript", "Python", "Next.js", "React Native", "PostgreSQL", "Swift"],
  },
];

/* ------------------------------- lifecycle -------------------------------- */

export type LifecycleStage = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  cards: { title: string; desc: string; cta?: { label: string; href: string } }[];
};

export const lifecycle: LifecycleStage[] = [
  {
    id: "build",
    kicker: "architecture",
    title: "Agent systems for money and health.",
    body: "Paisa and NutriScan share one shape: a question enters at the top, a supervisor routes it to the specialist that owns it, and the work drops into a deterministic engine below — where the model gets no vote.",
    cards: [
      { title: "Supervisor", desc: "Routes each question to the specialist that owns it.", cta: { label: "See Paisa", href: "/projects/paisa" } },
      { title: "Specialists", desc: "Each one sees only the slice of the record it needs.", cta: { label: "See NutriScan", href: "/projects/nutritiscan-ai" } },
      { title: "Engine", desc: "Straight lines below the model: ledger, triage, rules.", cta: { label: "See all work", href: "/projects" } },
    ],
  },
  {
    id: "deploy",
    kicker: "grounding",
    title: "The model never computes a number.",
    body: "In Paisa, balances are projections over an append-only journal. The assistant's only job is to call the right tool and explain what came back. A verifier then checks every figure in the answer against the tool outputs from that turn — anything untraceable is rejected and rewritten, or not sent at all.",
    cards: [
      { title: "Append-only journal", desc: "Every balance is a projection over entries that are never rewritten.", cta: { label: "Read about Paisa", href: "/projects/paisa" } },
      { title: "Tool registry", desc: "Each function sits beside the schema the model reads.", cta: { label: "See agent-framework", href: "/projects/agent-framework" } },
      { title: "Verifier", desc: "A figure no tool returned never makes it into an answer.", cta: { label: "See cited-retrieval", href: "/projects/cited-retrieval" } },
    ],
  },
  {
    id: "publish",
    kicker: "safety",
    title: "Fail closed, not open.",
    body: "NutriScan puts deterministic triage before the model reasons. A model may raise suspicion; nothing it says can lower a rule-derived verdict. On error the clinical safety layer fails closed, and the turn can end outright.",
    cards: [
      { title: "Deterministic triage", desc: "Rules run first, before a single token of reasoning.", cta: { label: "Explore NutriScan", href: "/projects/nutritiscan-ai" } },
      { title: "Structured clinical state", desc: "Symptoms, history and diet kept as data — not as chat.", cta: { label: "Read the project", href: "/projects/nutritiscan-ai" } },
      { title: "Fail-closed escalation", desc: "When in doubt, escalate to a human instead of guessing.", cta: { label: "See the playbook", href: "/playbook" } },
    ],
  },
  {
    id: "iterate",
    kicker: "inspection",
    title: "See exactly what the model saw.",
    body: "Most MCP bugs are not in the model — they are a schema that does not match the handler, or a tool that silently returns nothing. I built the Inspector during the MCPfy.ai internship to make that visible instead of leaving it to be inferred from an agent behaving oddly.",
    cards: [
      { title: "MCPfy Inspector", desc: "Connect, see the tools a server exposes, call them, read what comes back.", cta: { label: "Open the Inspector", href: "/projects/mcpfy-inspector" } },
      { title: "Measured, not assumed", desc: "Tiko's pointing benchmark: 93 checks, 27 of 27 label hits.", cta: { label: "See Tiko", href: "/projects/tiko" } },
      { title: "Regression coverage", desc: "Every fix lands with a test that would have caught it.", cta: { label: "Browse the stack", href: "/stack" } },
    ],
  },
  {
    id: "monitor",
    kicker: "shipping",
    title: "From a sentence to a live product.",
    body: "The rest of the work is shipping: a browser arcade with 20 original games, thirty PDF tools that never upload your file, a context workspace for Claude and ChatGPT, a voice studio built around a 60-second limit, and a cursor buddy that points at the button you need.",
    cards: [
      { title: "Playdeck", desc: "Twenty original games, email accounts and a one-time membership.", cta: { label: "Play the arcade", href: "/projects/playdeck" } },
      { title: "Folio", desc: "Thirty PDF tools running in the browser on pdf.js and pdf-lib.", cta: { label: "Open Folio", href: "/projects/folio" } },
      { title: "Harness", desc: "A brief builder and local context app for Claude and ChatGPT.", cta: { label: "See Harness", href: "/projects/harness" } },
    ],
  },
];

/* --------------------------------- notes ---------------------------------- */

export type Testimonial = { body: string; name: string; handle: string };

export const testimonials: Testimonial[] = [
  { body: "The model never computes a number. Balances are projections over an append-only journal, and the assistant only calls tools and explains what came back.", name: "Paisa", handle: "AI CFO · 237 tests" },
  { body: "Every figure in an answer is checked against the tool outputs from that turn. Anything untraceable is rewritten — or not sent at all.", name: "Paisa", handle: "the verifier" },
  { body: "A model may raise suspicion; nothing it says can lower a rule-derived verdict.", name: "NutriScan AI", handle: "clinical safety layer" },
  { body: "Deterministic triage runs before the model reasons, and the layer fails closed on error.", name: "NutriScan AI", handle: "triage" },
  { body: "Each specialist sees only the slice of the record it needs — a supervisor, and Doctor, Nutrition, Fitness, Lab and Coach agents.", name: "NutriScan AI", handle: "supervisor + five specialists" },
  { body: "Writing the grounding library standalone paid for itself immediately: the first test found ₹26 counted as grounded by a balance of ₹32,42,600.", name: "agent-framework", handle: "grounding · 22 tests" },
  { body: "Every passage carries its source and the date it was last verified, because a correct answer drawn from a stale document is still wrong.", name: "cited-retrieval", handle: "BM25 · 12 tests" },
  { body: "The same question returns the same passages — inspectable when a result looks wrong, and pinnable in CI.", name: "cited-retrieval", handle: "deliberately not embeddings" },
  { body: "A 60-second function limit changed the design: each block is its own request, and the audio is joined in the browser.", name: "Talktin", handle: "AI voice studio · 30 tests" },
  { body: "A failure on block fifteen keeps the fourteen that worked, and generating again retries only what is missing.", name: "Talktin", handle: "long-form narration" },
  { body: "Six screens drawn at Retina resolution, twenty-nine Hinglish questions phrased the way people say them, each asked twice.", name: "Tiko", handle: "pointing benchmark · 93 checks" },
  { body: "When the model names a label, the Mac reads the screen itself and snaps to that text — 27 of 27 on target.", name: "Tiko", handle: "measured, not assumed" },
  { body: "Redaction rewrites the matched pages as images, so the hidden words are not still selectable in the copy that ships.", name: "Folio", handle: "30 PDF tools · on-device" },
  { body: "The catalog module is server-only — it failed the build the moment a client component reached for the database, which is exactly when you want to find out.", name: "Zylo", handle: "194 products in Postgres" },
  { body: "Reviews are their own table rather than JSON on the product, because a review written by a customer has to point at the customer.", name: "Zylo", handle: "e-commerce" },
];

/* ---------------------------------- stats --------------------------------- */

export const stats: {
  value: string;
  label: string;
  links?: { label: string; href: string }[];
}[] = [
  {
    value: "237",
    label: "tests behind Paisa — a double-entry ledger where the model never computes a number.",
    links: [
      { label: "Paisa", href: "/projects/paisa" },
      { label: "Vitest", href: "/stack" },
    ],
  },
  {
    value: "93",
    label: "checks behind Tiko's pointing benchmark — with 27 of 27 label hits on target.",
    links: [
      { label: "Tiko", href: "/projects/tiko" },
      { label: "Swift", href: "/stack" },
    ],
  },
  {
    value: "12",
    label: "systems shipped, one rule: nothing is assumed that can be measured.",
    links: [{ label: "View work", href: "/projects" }],
  },
];

/* ----------------------------------- faq ---------------------------------- */

export const faq = [
  {
    q: "Who is Adarsh Bhardwaj?",
    a: "A fullstack and AI engineer, marketer and video creator. I build agent systems for the two places a wrong answer costs you money and health — Paisa and NutriScan AI — along with the open tools underneath them, and I ship products from a native video editor to browser games and PDF workbenches.",
  },
  {
    q: "What are you working on now?",
    a: "Paisa, an AI CFO and AI-native ERP; NutriScan AI, a health agent with a deterministic clinical safety layer; and Yetsy Studio, a native video editor with film planning, shot generation and an editing agent that runs on your own model. Alongside those I build Harness and open-source grounding and retrieval libraries. I am also open to AI engineering roles and contract work.",
  },
  {
    q: "What kind of roles are you open to?",
    a: "AI engineering, fullstack and agent-system roles, plus contract builds. Growth and engineering for AI products is a good fit too. Email is the fastest way to reach me: adarshbhardwaj9182@gmail.com.",
  },
  {
    q: "What is Paisa?",
    a: "A double-entry accounting engine with an AI CFO on top. Balances are projections over an append-only journal, and the model never computes a number. A verifier checks every figure against tool outputs from that turn. On top sit ASC 606 revenue recognition, executable close checks, multi-entity consolidation, Indian GST filing deadlines and a Stripe connector that refuses non-INR charges. 237 tests.",
  },
  {
    q: "What is NutriScan AI?",
    a: "An AI health agent that reasons over symptoms, history and diet. Specialist agents sit behind a supervisor — Doctor, Nutrition, Fitness, Lab and Coach — and each sees only the slice of the record it needs. Deterministic triage runs before the model and fails closed on error. A separate research workspace brings PubMed and ClinicalTrials.gov records into one investigation with source inspection and exports.",
  },
  {
    q: "What does “the model never computes a number” mean?",
    a: "The assistant's only job is to call the right tool and explain what came back. A verifier then checks every figure in the answer against the tool outputs from that turn; anything untraceable is rejected and rewritten, or not sent at all. The rule came out of Paisa and was generalised into agent-framework.",
  },
  {
    q: "What is cited-retrieval?",
    a: "Retrieval for corpora where being wrong is expensive and being unreproducible is unacceptable — tax provisions, filings, contract terms. Every passage carries its source and the date it was last verified. Field-weighted scoring with BM25 breaking ties, deliberately not embeddings. 12 tests, zero dependencies.",
  },
  {
    q: "Do you do design and front end too?",
    a: "Yes. I designed the MCPfy.ai marketing site and built the front end that ships it. I also build the interfaces for my own products: NutriScan, Paisa, Playdeck, Zylo, Folio and Harness all carry their own design.",
  },
  {
    q: "Do you make video content?",
    a: "Yes — product messaging, captions, social-post drafts and promotional videos. I produce product demos in Hindi and Indian English, coordinating scripts, branding, screen recordings and voiceovers across narrated and silent formats.",
  },
  {
    q: "What is your stack?",
    a: "Python, TypeScript and SQL day to day, with FastAPI, Next.js, React Native, Anthropic and OpenAI APIs, LangChain and MCP. For data and infrastructure: PostgreSQL, Redis, Docker, Kubernetes and AWS. I write tests with Vitest and keep benchmarks where the answer has to be measured.",
  },
  {
    q: "Are your projects open source?",
    a: "Many are: agent-framework, cited-retrieval, Paisa, NutriScan's agent and app repositories, Tiko, Talktin, Zylo and Harness all live on GitHub. Each project page links to its repository and live deployment where one exists.",
  },
  {
    q: "How do I get in touch?",
    a: "Email adarshbhardwaj9182@gmail.com — it is the fastest way to reach me. I am happy to talk about agents or retrieval even when it is not a pitch. You can also find me on GitHub, LinkedIn and X.",
  },
];

/* --------------------------------- footer --------------------------------- */

export const footerColumns = [
  {
    title: "Pages",
    links: [
      { label: "Work", href: "/projects" },
      { label: "Experience", href: "/experience" },
      { label: "Stack", href: "/stack" },
      { label: "Writing", href: "/writing" },
      { label: "Playbook", href: "/playbook" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Projects",
    links: [
      { label: "Yetsy Studio", href: "/projects/yetsy-studio" },
      { label: "Paisa", href: "/projects/paisa" },
      { label: "NutriScan AI", href: "/projects/nutritiscan-ai" },
      { label: "Playdeck", href: "/projects/playdeck" },
      { label: "Tiko", href: "/projects/tiko" },
      { label: "All work", href: "/projects" },
    ],
  },
  {
    title: "Open source",
    links: [
      { label: "agent-framework", href: "/projects/agent-framework" },
      { label: "cited-retrieval", href: "/projects/cited-retrieval" },
      { label: "Paisa", href: "/projects/paisa" },
      { label: "Tiko", href: "/projects/tiko" },
      { label: "Zylo", href: "/projects/zylo" },
      { label: "Harness", href: "/projects/harness" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "GitHub", href: site.github },
      { label: "LinkedIn", href: site.linkedin },
      { label: "X", href: site.x },
      { label: "Email", href: `mailto:${site.email}` },
    ],
  },
  {
    title: "Site",
    links: [
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Colophon", href: "/legal/trust" },
    ],
  },
];

/* --------------------------------- projects -------------------------------- */

export type Template = {
  name: string;
  slug: string;
  desc: string;
  tags: string[];
  category: string;
  repo?: string;
  live?: string;
};

export const templateCategories = [
  "All",
  "Founding",
  "Products",
  "Open source",
];

export const templates: Template[] = [
  { name: "Yetsy Studio", slug: "yetsy-studio", desc: "A native video editor: film planning, shot generation, timeline editing and an agent beside the cut.", tags: ["Swift", "SwiftUI", "MCP"], category: "Products", live: "https://yetsyai.vercel.app/download", repo: "https://github.com/Adarsh-9182/yetsyai" },
  { name: "NutriScan AI", slug: "nutritiscan-ai", desc: "AI health agent with a supervisor, specialist agents and a deterministic clinical safety layer.", tags: ["TypeScript", "Next.js", "Anthropic"], category: "Founding", live: "https://www.nutritiscan.com", repo: "https://github.com/Adarsh-9182/nutritiscan-ai" },
  { name: "Paisa", slug: "paisa", desc: "AI CFO and AI-native ERP: a double-entry ledger where the model never computes a number.", tags: ["TypeScript", "Anthropic", "Postgres"], category: "Founding", live: "https://www.askpaisaai.com", repo: "https://github.com/Adarsh-9182/paisa-core" },
  { name: "Playdeck", slug: "playdeck", desc: "A browser arcade with 20 original games, saved favorites and personal bests.", tags: ["Next.js", "Canvas", "Postgres"], category: "Products", live: "https://playdeck-arcade.vercel.app" },
  { name: "Tiko", slug: "tiko", desc: "A cursor buddy that looks, talks and points — measured by a 93-check benchmark.", tags: ["Swift", "SwiftUI", "Gemini"], category: "Products", repo: "https://github.com/Adarsh-9182/tiko" },
  { name: "Talktin", slug: "talktin", desc: "An AI voice studio built around a 60-second function limit and per-block generation.", tags: ["Next.js", "Gemini", "TypeScript"], category: "Products", repo: "https://github.com/Adarsh-9182/talktin" },
  { name: "Zylo", slug: "zylo", desc: "E-commerce over 194 products in Postgres, built for the parts that are actually hard.", tags: ["Next.js", "Drizzle", "Postgres"], category: "Products", live: "https://zylo-delta.vercel.app", repo: "https://github.com/Adarsh-9182/ZYLO" },
  { name: "Harness", slug: "harness", desc: "A context workspace for Claude and ChatGPT: briefs, 500 professions, local context.", tags: ["Next.js", "PGlite", "TypeScript"], category: "Products", live: "https://context-harness-web.vercel.app/", repo: "https://github.com/Adarsh-9182/context-harness" },
  { name: "Folio", slug: "folio", desc: "Thirty PDF tools running in the browser on pdf.js and pdf-lib — nothing uploaded.", tags: ["Next.js", "pdf.js", "pdf-lib"], category: "Products", live: "https://folio-sooty-pi.vercel.app/#tools" },
  { name: "agent-framework", slug: "agent-framework", desc: "Agents that cannot invent a fact — the grounding machinery from Paisa, generalised.", tags: ["TypeScript", "Anthropic", "Vitest"], category: "Open source", repo: "https://github.com/Adarsh-9182/agent-framework" },
  { name: "cited-retrieval", slug: "cited-retrieval", desc: "Retrieval you can cite, and that answers the same way twice. BM25, zero dependencies.", tags: ["TypeScript", "BM25", "Vitest"], category: "Open source", repo: "https://github.com/Adarsh-9182/rag-financial-assistant" },
  { name: "MCPfy Inspector", slug: "mcpfy-inspector", desc: "MCP server debugging shipped during the MCPfy.ai internship: tools, calls and results.", tags: ["TypeScript", "Next.js", "MCP"], category: "Open source", live: "https://mcpfy-inspector.vercel.app" },
];

/** "The demo. Or the system." — two columns of the comparison table. */
export const comparisonRows = [
  {
    job: "Numbers",
    byHand: "The model does the arithmetic and hopes the digits survive.",
    withUs: "The model never computes a number — balances are projections over an append-only journal.",
  },
  {
    job: "Grounding",
    byHand: "A figure that sounds plausible passes as fact.",
    withUs: "Every figure is verified against that turn's tool output; untraceable answers are rewritten or withheld.",
  },
  {
    job: "Retrieval",
    byHand: "Embeddings return a different answer each run.",
    withUs: "Every passage carries its source and verification date; the same question returns the same passages.",
  },
  {
    job: "Health triage",
    byHand: "A fluent model lowers a red-flag verdict.",
    withUs: "Deterministic triage runs first and fails closed. The model may raise suspicion, never lower a verdict.",
  },
  {
    job: "Voice",
    byHand: "One long request dies at the function timeout with nothing to show.",
    withUs: "Each block is its own request; a failure on block fifteen keeps the fourteen that worked.",
  },
  {
    job: "PDFs",
    byHand: "Every file is uploaded to a server to be edited.",
    withUs: "Tools run in the browser on pdf.js and pdf-lib — the file never leaves the device.",
  },
  {
    job: "Pointing",
    byHand: "The model guesses coordinates and hopes they land.",
    withUs: "The Mac reads the screen itself and snaps to the named label — 27 of 27 on target.",
  },
  {
    job: "Video",
    byHand: "Upload the footage, rent an editor by the month, wait in a render queue.",
    withUs: "A native timeline, local H.264 export and your own model — no subscription required.",
  },
];

/** How I work, grouped by what the work is doing. */
export const alternatives = [
  {
    name: "Building agents",
    points: [
      "A deterministic engine under the model, so the hard part is not probabilistic.",
      "Grounded generation: no figure leaves an answer without a tool output behind it.",
      "Fail-closed safety — rules first, escalation instead of guessing.",
      "Measured rather than assumed, with benchmarks and regression tests for every claim.",
    ],
  },
  {
    name: "Shipping products",
    points: [
      "Full stack from schema to interface: TypeScript, Next.js, Postgres, Python and FastAPI.",
      "Design and front end in the same loop as the backend and the deploy pipeline.",
      "Product demos and social content in Hindi and Indian English, from script to voiceover.",
      "Verification records: 237 tests behind Paisa, 2,173 behind Yetsy Studio, 93 checks behind Tiko.",
    ],
  },
];

/** What I'm doing now, and what I'm open to. Shown in the Quickstart layout. */
export const quickstart = [
  {
    lang: "Now",
    steps: [
      { label: "Founding · Paisa", cmd: "Paisa — AI CFO and AI-native ERP" },
      { label: "Founding · NutriScan AI", cmd: "NutriScan AI — health agent with a clinical safety layer" },
      { label: "Founding · Yetsy Studio", cmd: "Yetsy Studio — native video editor with an editing agent" },
      { label: "Building · Harness", cmd: "Harness — context workspace for Claude and ChatGPT" },
    ],
  },
  {
    lang: "Open to",
    steps: [
      { label: "Roles", cmd: "AI engineering · fullstack · agent systems" },
      { label: "Contract", cmd: "0 → 1 builds · integrations · product demos" },
      { label: "Contact", cmd: site.email },
    ],
  },
];

/** Elsewhere cards on the home page. */
export const officialServers = [
  {
    name: "GitHub",
    url: "github.com/Adarsh-9182",
    desc: "Twelve systems and the libraries behind them — Yetsy Studio, Paisa, NutriScan AI, Tiko, Playdeck, agent-framework and more.",
  },
  {
    name: "Email",
    url: site.email,
    desc: "The fastest way to reach me. Happy to talk about agents or retrieval even when it isn't a pitch.",
  },
];

/** Site index, grouped the way the playbook reads. */
export const docsGroups = [
  {
    name: "Start here",
    links: [
      { label: "Selected work", href: "/projects" },
      { label: "Experience", href: "/experience" },
      { label: "Stack", href: "/stack" },
      { label: "Playbook", href: "/playbook" },
    ],
  },
  {
    name: "Focus",
    links: [
      { label: "Paisa", href: "/projects/paisa" },
      { label: "NutriScan AI", href: "/projects/nutritiscan-ai" },
      { label: "Tiko", href: "/projects/tiko" },
      { label: "MCPfy Inspector", href: "/projects/mcpfy-inspector" },
    ],
  },
  {
    name: "Elsewhere",
    links: [
      { label: "GitHub", href: site.github },
      { label: "LinkedIn", href: site.linkedin },
      { label: "X", href: site.x },
      { label: "Email", href: `mailto:${site.email}` },
    ],
  },
];
