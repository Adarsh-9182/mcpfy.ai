import type { PlatformPage } from "./platform";

/** Open-source libraries and the remaining product pages. Rendered with the same template as the founding projects. */
export const productPages: Record<string, PlatformPage> = {
  harness: {
    slug: "harness",
    navTitle: "Harness",
    badge: "Context workspace",
    title: "A context workspace for Claude and ChatGPT.",
    subtitle:
      "Build a brief in your browser with a goal, references, and an output format. Browse 500 professions and take the brief to Claude or ChatGPT. The local app connects your accounts for chat and keeps each conversation's context when you switch models.",
    primaryCta: { label: "Open the web workspace", href: "https://context-harness-web.vercel.app/" },
    secondaryCta: { label: "View on GitHub", href: "https://github.com/Adarsh-9182/context-harness" },
    wash: "from-zinc-100 via-sky-100 to-zinc-200 dark:from-zinc-900 dark:via-sky-950 dark:to-zinc-900",
    stepsTitle: "A brief, not a blank prompt",
    steps: [
      { title: "Write", desc: "Set a goal, references and an output format." },
      { title: "Browse", desc: "Pick from 500 professions for a starting frame." },
      { title: "Carry", desc: "Take the brief straight into Claude or ChatGPT." },
      { title: "Continue", desc: "The local app keeps context when you switch models." },
    ],
    features: [
      {
        title: "A structured brief",
        desc: "A goal, the references that matter, and the output format you want — built in the browser before a single prompt is sent, so the model starts with context instead of guesswork.",
        visual: "build",
      },
      {
        title: "Five hundred professions",
        desc: "Browse 500 professions and borrow the frame that fits the task, then take the brief into Claude or ChatGPT.",
        visual: "iterate",
      },
      {
        title: "Context that survives a model switch",
        desc: "The local app connects your accounts for chat and keeps each conversation's context when you move between models.",
        visual: "deploy",
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "The stack behind the workspace.",
      items: ["TypeScript", "Next.js", "React", "PGlite", "Vercel"],
      note: "Web workspace + local beta.",
      link: { label: "View the repository", href: "https://github.com/Adarsh-9182/context-harness" },
    },
    gridTitle: "What Harness does",
    grid: [
      { title: "Structured briefs", desc: "Goal, references and output format in one place." },
      { title: "500 professions", desc: "A starting frame for the task at hand." },
      { title: "Claude & ChatGPT", desc: "Take the brief straight into either chat." },
      { title: "Local context", desc: "Connected accounts, context kept across models." },
    ],
    stats: [
      { value: "500", label: "professions to start a brief from." },
      { value: "2", label: "surfaces — a web workspace and a local beta app." },
      { value: "1", label: "brief carried across Claude and ChatGPT." },
    ],
    ctaTitle: "Start with a brief instead of a blank prompt.",
  },
  "agent-framework": {
    slug: "agent-framework",
    navTitle: "agent-framework",
    badge: "Open source library",
    title: "Agents that cannot invent a fact.",
    subtitle:
      "The grounding machinery from Paisa, generalised into a library: a tool registry that keeps each function beside the schema the model reads, an orchestrator that routes every call through itself, and a verifier that rejects any answer stating a figure no tool returned.",
    primaryCta: { label: "View on GitHub", href: "https://github.com/Adarsh-9182/agent-framework" },
    secondaryCta: { label: "See Paisa", href: "/projects/paisa" },
    wash: "from-sky-100 via-blue-100 to-zinc-200 dark:from-sky-950 dark:via-blue-950 dark:to-zinc-900",
    stepsTitle: "Three pieces, one rule",
    steps: [
      { title: "Register", desc: "Each function sits beside the schema the model reads." },
      { title: "Route", desc: "Every call goes through the orchestrator, so every invocation is recorded." },
      { title: "Verify", desc: "Any answer stating a figure no tool returned is rejected." },
      { title: "Repeat", desc: "A regression test guards the edge that slipped through." },
    ],
    features: [
      {
        title: "A tool registry and an orchestrator",
        desc: "The registry keeps each function beside the schema the model reads. The orchestrator routes every call through itself so each invocation is recorded — no side doors around the record.",
        visual: "build",
      },
      {
        title: "A verifier that says no",
        desc: "The verifier rejects any answer stating a figure no tool returned. No figure leaves an answer without a tool output behind it.",
        visual: "publish",
      },
      {
        title: "Writing it standalone paid for itself",
        desc: "The first test found that the original searched tool output as one string, so ₹26 counted as grounded by a balance of ₹32,42,600 — a wrong number verified as correct. The fix went back into Paisa.",
        visual: "iterate",
        bullets: [
          "Found: single-string search let ₹26 match inside ₹32,42,600",
          "Fixed in the library and back-ported into Paisa",
          "22 tests guard the grounding path",
        ],
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "Small, typed, and tested.",
      items: ["TypeScript", "Anthropic API", "Vitest"],
      note: "22 tests. Extracted from Paisa.",
      link: { label: "View the repository", href: "https://github.com/Adarsh-9182/agent-framework" },
    },
    gridTitle: "The grounding path",
    grid: [
      { title: "Tool registry", desc: "Each function beside the schema the model reads." },
      { title: "Orchestrator", desc: "Every call routed through one recorded path." },
      { title: "Verifier", desc: "Rejects figures that no tool returned." },
      { title: "Regression tests", desc: "The ₹26 substring bug is now a test." },
    ],
    stats: [
      { value: "22", label: "tests in the extracted library." },
      { value: "₹26", label: "the wrong number the first test found hiding inside ₹32,42,600." },
      { value: "2", label: "codebases fixed — the library and Paisa." },
    ],
    ctaTitle: "Ground your agents in tool output, not vibes.",
  },
  "cited-retrieval": {
    slug: "cited-retrieval",
    navTitle: "cited-retrieval",
    badge: "Open source library",
    title: "Retrieval you can cite, and that answers the same way twice.",
    subtitle:
      "Retrieval for corpora where being wrong is expensive and being unreproducible is unacceptable — tax provisions, filings, contract terms. Every passage carries its source and the date it was last verified.",
    primaryCta: { label: "View on GitHub", href: "https://github.com/Adarsh-9182/rag-financial-assistant" },
    secondaryCta: { label: "Read the playbook", href: "/playbook" },
    wash: "from-indigo-100 via-slate-100 to-zinc-200 dark:from-indigo-950 dark:via-slate-900 dark:to-zinc-900",
    stepsTitle: "Retrieval for answers that have to hold",
    steps: [
      { title: "Curate", desc: "A corpus of hundreds of passages, each with its source." },
      { title: "Score", desc: "Field-weighted scoring with BM25 breaking ties." },
      { title: "Date", desc: "Every passage carries the date it was last verified." },
      { title: "Cite", desc: "The same question returns the same passages, inspectable in CI." },
    ],
    features: [
      {
        title: "Source and date on every passage",
        desc: "Every passage carries its source and the date it was last verified, because a correct answer drawn from a stale document is still wrong.",
        visual: "publish",
      },
      {
        title: "Field-weighted BM25",
        desc: "Field-weighted scoring with BM25 breaking ties, so ranking is deterministic and every choice can be explained.",
        visual: "build",
      },
      {
        title: "Deliberately not embeddings",
        desc: "For a curated corpus of hundreds of passages, the same question returning the same passages — inspectable when a result looks wrong, and pinnable in CI — is worth more than the recall. Embeddings earn their cost when keyword overlap stops working; below that they buy variance.",
        visual: "iterate",
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "Zero dependencies, tested in the open.",
      items: ["TypeScript", "BM25", "Vitest"],
      note: "12 tests. Zero dependencies.",
      link: { label: "View the repository", href: "https://github.com/Adarsh-9182/rag-financial-assistant" },
    },
    gridTitle: "Built for citation",
    grid: [
      { title: "Source on every passage", desc: "A result without a source is not a result." },
      { title: "Verified date", desc: "Stale documents are labelled as stale." },
      { title: "BM25 tie-breaking", desc: "Deterministic ranking, every run." },
      { title: "CI-pinnable", desc: "Pin the expected passages and fail on drift." },
    ],
    stats: [
      { value: "12", label: "tests covering ranking, citations and dates." },
      { value: "0", label: "dependencies." },
      { value: "1", label: "answer for the same question, every time." },
    ],
    ctaTitle: "Retrieval that can show its sources.",
  },
  "mcpfy-inspector": {
    slug: "mcpfy-inspector",
    navTitle: "MCPfy Inspector",
    badge: "Developer tool",
    title: "MCP server debugging, made visible.",
    subtitle:
      "A tool for developers building on the Model Context Protocol: connect to a running MCP server, see the tools it actually exposes, call them, and read what comes back. Shipped during the MCPfy.ai internship.",
    primaryCta: { label: "Open the Inspector", href: "https://mcpfy-inspector.vercel.app" },
    secondaryCta: { label: "Read the playbook", href: "/playbook" },
    wash: "from-slate-100 via-indigo-100 to-zinc-200 dark:from-slate-900 dark:via-indigo-950 dark:to-zinc-900",
    stepsTitle: "See exactly what the server exposes",
    steps: [
      { title: "Connect", desc: "Point the Inspector at a running MCP server." },
      { title: "Inspect", desc: "See the tools it actually exposes, schemas included." },
      { title: "Call", desc: "Invoke tools with real arguments." },
      { title: "Read", desc: "Read exactly what comes back." },
    ],
    features: [
      {
        title: "The tools it actually exposes",
        desc: "Connect to a running MCP server and see the tools it actually exposes, not just the ones its README claims.",
        visual: "iterate",
      },
      {
        title: "Call them and read what comes back",
        desc: "Most MCP bugs are not in the model — they are a schema that does not match the handler, or a tool that silently returns nothing. Inspecting calls and results makes that visible instead of leaving it to be inferred from an agent behaving oddly.",
        visual: "build",
      },
      {
        title: "Built during the internship",
        desc: "Shipped while working as an AI Engineer at MCPfy.ai, alongside the company's website design and MCP-based developer tooling.",
        visual: "deploy",
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "The stack behind the Inspector.",
      items: ["TypeScript", "Next.js", "Model Context Protocol", "Vercel"],
      note: "Shipped during the MCPfy.ai internship · 2026.",
      link: { label: "Open the Inspector", href: "https://mcpfy-inspector.vercel.app" },
    },
    gridTitle: "What the Inspector shows",
    grid: [
      { title: "Tool list", desc: "The tools a server actually exposes." },
      { title: "Schemas", desc: "Inputs the handler expects, visible before the call." },
      { title: "Calls", desc: "Invoke tools with real arguments." },
      { title: "Results", desc: "The exact payload that comes back." },
    ],
    stats: [
      { value: "2026", label: "shipped during the MCPfy.ai internship." },
      { value: "MCP", label: "the protocol it was built to debug." },
      { value: "1", label: "live tool for developers building MCP servers." },
    ],
    ctaTitle: "Stop inferring MCP bugs from an agent behaving oddly.",
  },
};

export function getProductPage(slug: string) {
  return productPages[slug];
}
