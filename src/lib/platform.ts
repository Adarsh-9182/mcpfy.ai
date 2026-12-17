export type PlatformPage = {
  slug: string;
  navTitle: string;
  badge: string;
  title: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  officialWebsite?: string;
  /** Accent classes for the page's hero gradient wash. */
  wash: string;
  stepsTitle: string;
  steps: { title: string; desc: string }[];
  features: {
    title: string;
    desc: string;
    visual: string;
    /** Supporting points listed under the description. */
    bullets?: string[];
  }[];
  /** Optional — omit to render the capability grid without a heading. */
  gridTitle?: string;
  grid: { title: string; desc: string; icon?: string }[];
  /** Stack grid, rendered above the capability grid. */
  frameworks?: {
    title: string;
    desc: string;
    items: string[];
    note?: string;
    link?: { label: string; href: string };
  };
  /** Headline numbers pinned under the capability grid. */
  stats?: { value: string; label: string }[];
  /**
   * Optional grouped capability matrix, rendered between the feature sections
   * and the capability grid.
   */
  capabilityGroups?: CapabilityGroup[];
  capabilityGroupsTitle?: string;
  capabilityGroupsSubtitle?: string;
  ctaTitle: string;
};

/** A named group of related capabilities. */
export type CapabilityGroup = {
  name: string;
  items: { title: string; desc: string }[];
};

export const platformPages: PlatformPage[] = [
  {
    slug: "yetsy-studio",
    navTitle: "Yetsy Studio",
    badge: "Native video editor",
    title: "Your film. On your desktop.",
    subtitle:
      "A native desktop workspace for writing a film, generating or importing its shots, editing on a multitrack timeline and exporting a finished MP4. Local editing and export need no subscription; bring your own model, or run a free one on your own machine.",
    officialWebsite: "https://yetsyai.vercel.app",
    primaryCta: { label: "Download for Mac", href: "https://yetsyai.vercel.app/download" },
    secondaryCta: { label: "View on GitHub", href: "https://github.com/Adarsh-9182/yetsyai" },
    wash: "from-emerald-100 via-green-100 to-zinc-200 dark:from-emerald-950 dark:via-green-950 dark:to-zinc-900",
    stepsTitle: "From an idea to a finished cut",
    steps: [
      { title: "Write", desc: "Keep a brief, visual language and screenplay beside the shot plan." },
      { title: "Generate", desc: "Text-, image- or video-to-video takes through the provider catalog." },
      { title: "Edit", desc: "Trim, grade, mix, caption and plan on a native multitrack timeline." },
      { title: "Export", desc: "A standard H.264 MP4 rendered locally." },
    ],
    features: [
      {
        title: "A native editing workspace",
        desc: "A timeline that behaves: trim, ripple, slip, snap and stack tracks with linked source audio, nested sequences, multicam, masks and speed curves. Every step is undoable, and projects save locally.",
        visual: "build",
        bullets: [
          "Multitrack timeline with trim, ripple, slip, snap and keyframes",
          "Color grade, effects, titles, masks and adjustment layers",
          "Captions, proxies, scene detection, snapshots and MP4 export",
        ],
      },
      {
        title: "Film planning and an agent beside the timeline",
        desc: "Film keeps the screenplay, characters, locations and shot plan together — up to 100 shots and 600 planned seconds per cut. AI Director turns a brief and explicitly selected footage into a new rough-cut timeline as one native undo action, while Chat edits through scoped tools whose calls stay visible.",
        visual: "publish",
        bullets: [
          "Screenplay and up-to-100-shot plan saved with the project",
          "AI Director assembles a verified rough cut from selected sources",
          "AI editing through Codex, Claude Code or a free local model",
        ],
      },
      {
        title: "Bring your own intelligence — and keep the keys",
        desc: "Editing, captions and export work with no AI subscription. Writing and editing can use an existing Codex or Claude Code login, or Ollama, LM Studio and any OpenAI-compatible server on your machine. Media generation is separate and BYOK: 29 model IDs through 53 provider endpoints, with keys in the Keychain.",
        visual: "iterate",
        bullets: [
          "Codex CLI, Claude Code CLI or a free OpenAI-compatible local model",
          "BYOK media generation across 29 model IDs and 53 endpoints",
          "An authenticated local MCP server and bundled ye CLI for automation",
        ],
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "A native Swift app, a local editing service and an MCP bridge for agents and the CLI.",
      items: ["Swift", "SwiftUI", "Apple Silicon", "Python", "MCP", "Keychain", "H.264"],
      note: "2,173 Swift tests. Version 1.0.0 — Apple Silicon.",
      link: { label: "View the repository", href: "https://github.com/Adarsh-9182/yetsyai" },
    },
    gridTitle: "Everything a real edit needs",
    grid: [
      { title: "Multitrack edit", desc: "Trim, ripple, slip, snap, stack tracks and keyframe what moves." },
      { title: "Grade & finish", desc: "Exposure, contrast, saturation, curves, titles, masks and effects." },
      { title: "Sound & captions", desc: "Balance dialogue, music and effects, duck under voice, edit SRT cues." },
      { title: "Film & agent", desc: "Screenplay, shot plan, AI Director and scoped editing tools in chat." },
    ],
    stats: [
      { value: "2,173", label: "Swift tests passing across editing, generation, MCP and export." },
      { value: "29 → 53", label: "media model IDs through provider endpoints in the catalog." },
      { value: "0", label: "provider calls needed to edit, caption or export locally." },
    ],
    ctaTitle: "Go make a film — on your own machine.",
  },
  {
    slug: "paisa",
    navTitle: "Paisa",
    badge: "AI CFO · AI-native ERP",
    title: "The model never computes a number.",
    subtitle:
      "A double-entry accounting engine with an AI CFO on top, and a hard rule between them. Balances are projections over an append-only journal, and the assistant's only job is to call the right tool and explain what came back.",
    primaryCta: { label: "Visit askpaisaai.com", href: "https://www.askpaisaai.com" },
    secondaryCta: { label: "View on GitHub", href: "https://github.com/Adarsh-9182/paisa-core" },
    wash: "from-teal-100 via-emerald-100 to-zinc-200 dark:from-teal-950 dark:via-emerald-950 dark:to-zinc-900",
    stepsTitle: "From a journal entry to an answer you can trace",
    steps: [
      { title: "Record", desc: "Every transaction lands in an append-only journal." },
      { title: "Project", desc: "Balances are projections over that journal — never edited in place." },
      { title: "Verify", desc: "A verifier checks every figure against that turn's tool outputs." },
      { title: "Explain", desc: "The CFO calls tools and explains what came back. Anything untraceable is withheld." },
    ],
    features: [
      {
        title: "A double-entry ledger underneath",
        desc: "Balances are projections over an append-only journal. The model never computes a number; it calls tools and explains the result, while a verifier checks every figure against the tool outputs from that turn — anything untraceable is rejected and rewritten, or not sent at all.",
        visual: "build",
        bullets: [
          "Every figure in an answer must trace to a tool output from that turn",
          "Untraceable claims are rewritten, or the answer is never sent",
          "Grounded generation enforced at the edge of the model",
        ],
      },
      {
        title: "Accounting that runs on checks",
        desc: "On top of the ledger sit ASC 606 revenue recognition, a close that runs executable checks rather than tickable boxes, multi-entity consolidation, and Indian GST and filing deadlines.",
        visual: "publish",
        bullets: [
          "ASC 606 revenue recognition built into the ledger",
          "Close runs executable checks, not checklists",
          "Multi-entity consolidation and Indian GST deadlines",
          "Stripe connector refuses non-INR charges rather than converting at an unknown rate",
        ],
      },
      {
        title: "Verified by tests, not promises",
        desc: "Paisa carries 237 tests across the ledger, the verifier and the accounting modules. The grounding rule was extracted into agent-framework, and a bug found there went straight back into Paisa.",
        visual: "monitor",
        bullets: [
          "237 tests across the product",
          "Grounding machinery generalised into agent-framework (22 tests)",
          "Every number in an answer checked against tool output",
        ],
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "The stack behind Paisa, from ledger to deploy.",
      items: ["TypeScript", "Node.js", "Anthropic API", "PostgreSQL", "Vitest", "Vercel"],
      note: "237 tests. July 2026 — present.",
      link: { label: "View the repository", href: "https://github.com/Adarsh-9182/paisa-core" },
    },
    gridTitle: "What sits on the ledger",
    grid: [
      { title: "ASC 606 revenue recognition", desc: "Revenue recognised against the rules, not estimated in prose." },
      { title: "Executable close", desc: "A close that runs checks rather than ticking boxes." },
      { title: "Multi-entity consolidation", desc: "Entities roll up from the same append-only journal." },
      { title: "GST & Stripe guard", desc: "Indian GST deadlines, and a connector that refuses non-INR charges." },
    ],
    stats: [
      { value: "237", label: "tests behind Paisa, from ledger to verifier." },
      { value: "0", label: "numbers computed by the model." },
      { value: "INR only", label: "the Stripe connector refuses charges it cannot price." },
    ],
    ctaTitle: "See how Paisa keeps every number traceable.",
  },
  {
    slug: "nutritiscan-ai",
    navTitle: "NutriScan AI",
    badge: "AI health agent",
    title: "A health agent that fails closed.",
    subtitle:
      "An AI health agent that reasons over symptoms, history and diet. Specialist agents sit behind a supervisor that routes each question to whichever one owns it, and a deterministic clinical safety layer sits underneath.",
    primaryCta: { label: "Visit nutritiscan.com", href: "https://www.nutritiscan.com" },
    secondaryCta: { label: "Agent repository", href: "https://github.com/Adarsh-9182/nutritiscan-ai" },
    wash: "from-rose-100 via-pink-100 to-zinc-200 dark:from-rose-950 dark:via-pink-950 dark:to-zinc-900",
    stepsTitle: "One question, routed to the right specialist",
    steps: [
      { title: "Ask", desc: "A question about symptoms, history or diet enters the team." },
      { title: "Route", desc: "The supervisor hands it to Doctor, Nutrition, Fitness, Lab or Coach." },
      { title: "Scope", desc: "Each specialist sees only the slice of the record it needs." },
      { title: "Guard", desc: "Deterministic triage runs first and can end the turn outright." },
    ],
    features: [
      {
        title: "The specialist team is the product",
        desc: "The website opens straight into the team: a supervisor plus Doctor, Nutrition, Fitness, Lab and Coach agents, with every turn showing which of them is working. Food-image and nutrition analysis is one of the signals it reasons over, not the whole product.",
        visual: "build",
        bullets: [
          "Supervisor routes each question to the specialist that owns it",
          "Doctor, Nutrition, Fitness, Lab and Coach agents",
          "Each specialist sees only the slice of the record it needs",
        ],
      },
      {
        title: "The part underneath that matters",
        desc: "Deterministic triage runs before the model reasons, fails closed on error, and can end the turn outright. A model may raise suspicion; nothing it says can lower a rule-derived verdict.",
        visual: "publish",
        bullets: [
          "Deterministic triage before any model reasoning",
          "Structured clinical state, not just chat history",
          "Fail-closed escalation on error",
          "A model may raise suspicion — never lower a rule-derived verdict",
        ],
      },
      {
        title: "A research workspace for experts",
        desc: "A separate workspace brings PubMed and ClinicalTrials.gov records into one investigation, with source inspection and exports for expert review — so the reasoning can be checked against the original sources.",
        visual: "iterate",
        bullets: [
          "PubMed and ClinicalTrials.gov records in one investigation",
          "Original-source inspection beside the answer",
          "Exports ready for expert review",
        ],
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "The stack behind the health agent and its apps.",
      items: ["TypeScript", "Next.js", "React", "React Native", "Anthropic API", "Gemini API", "Supabase", "Tailwind", "Vitest"],
      note: "Supervisor · five specialists · fail-closed triage.",
      link: { label: "View the agent repository", href: "https://github.com/Adarsh-9182/nutritiscan-ai" },
    },
    gridTitle: "Built for safety first",
    grid: [
      { title: "Deterministic triage", desc: "Rules run before the model, and can end the turn." },
      { title: "Scoped records", desc: "Every specialist sees only the slice it needs." },
      { title: "Fail-closed escalation", desc: "On error, the system escalates instead of guessing." },
      { title: "Research workspace", desc: "PubMed and ClinicalTrials.gov records with cited sources." },
    ],
    stats: [
      { value: "5", label: "specialists behind one supervisor: Doctor, Nutrition, Fitness, Lab and Coach." },
      { value: "45s", label: "walkthrough of health chat, Research, source inspection and export." },
      { value: "80s", label: "uncut app demo, filmed end to end off the screen." },
    ],
    ctaTitle: "Health answers where the model gets no final vote.",
  },
  {
    slug: "playdeck",
    navTitle: "Playdeck",
    badge: "Browser arcade",
    title: "A browser arcade with 20 original games.",
    subtitle:
      "An instant-play arcade built around short breaks: racing, puzzles, rhythm, sports and two-player games, with a dark interface that puts the games first.",
    primaryCta: { label: "Play the arcade", href: "https://playdeck-arcade.vercel.app" },
    secondaryCta: { label: "Read more", href: "/writing" },
    wash: "from-lime-100 via-emerald-100 to-zinc-200 dark:from-lime-950 dark:via-emerald-950 dark:to-zinc-900",
    stepsTitle: "From a free trial to a saved favorite",
    steps: [
      { title: "Play", desc: "Pick from 20 original games — no install, no download." },
      { title: "Sign in", desc: "Email accounts keep favorites, bests and history across devices." },
      { title: "Return", desc: "The ten-session free trial is enforced in PostgreSQL." },
      { title: "Membership", desc: "One-time membership through Razorpay, verified server-side." },
    ],
    features: [
      {
        title: "Twenty original games, one dark interface",
        desc: "Racing, puzzles, rhythm, sports and two-player games built around short breaks. The dark interface puts the games first, and email accounts keep favorites, personal bests and play history across devices.",
        visual: "build",
        bullets: [
          "20 original games across five genres",
          "Favorites, personal bests and play history on every device",
          "Email sign-in live today",
        ],
      },
      {
        title: "A trial enforced in PostgreSQL",
        desc: "The ten-session free trial is enforced in the database — including concurrent launches — so a second tab does not buy an eleventh session.",
        visual: "publish",
        bullets: [
          "Ten-session trial enforced in Postgres",
          "Handles concurrent launches correctly",
          "One-time membership with Razorpay orders and signed webhooks",
        ],
      },
      {
        title: "Payments wired, waiting on providers",
        desc: "A one-time membership uses Razorpay orders, server-side payment verification and signed webhooks. The arcade and email sign-in are live; social login and payments are awaiting provider activation.",
        visual: "deploy",
        bullets: [
          "Razorpay orders with server-side verification",
          "Signed webhooks, not client-side trust",
          "Social login and payments awaiting provider activation",
        ],
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "The stack behind the arcade.",
      items: ["TypeScript", "Next.js", "React", "Canvas", "Better Auth", "PostgreSQL", "Razorpay", "Vercel"],
      note: "20 original games. Arcade and email sign-in live.",
      link: { label: "Play the arcade", href: "https://playdeck-arcade.vercel.app" },
    },
    gridTitle: "More than a demo",
    grid: [
      { title: "Original games", desc: "Racing, puzzles, rhythm, sports and two-player." },
      { title: "Favorites & bests", desc: "Saved per account, synced across devices." },
      { title: "Play history", desc: "Every session kept in PostgreSQL." },
      { title: "One-time membership", desc: "Razorpay orders with signed webhooks." },
    ],
    stats: [
      { value: "20", label: "original games in the arcade." },
      { value: "10", label: "free sessions, enforced in Postgres including concurrent launches." },
      { value: "1×", label: "one-time membership, verified server-side." },
    ],
    ctaTitle: "Find your next break.",
  },
  {
    slug: "tiko",
    navTitle: "Tiko",
    badge: "macOS app",
    title: "Looks, talks and points — measured, not assumed.",
    subtitle:
      "Hold a shortcut on a Mac, ask out loud, and Tiko looks at the screen, answers by voice and flies over to point at the button you need. A rebuild of Clicky on a stack that costs nothing to run — with pointing measured by a benchmark.",
    primaryCta: { label: "View on GitHub", href: "https://github.com/Adarsh-9182/tiko" },
    secondaryCta: { label: "Read the playbook", href: "/playbook" },
    wash: "from-slate-100 via-indigo-100 to-zinc-200 dark:from-slate-900 dark:via-indigo-950 dark:to-zinc-900",
    stepsTitle: "What happens when you ask",
    steps: [
      { title: "Hold", desc: "A listen-only keyboard tap notices the shortcut in any app." },
      { title: "Listen", desc: "Speech recognition runs on-device in Indian English, picked for Hinglish." },
      { title: "Look", desc: "Every screen is captured with Tiko's windows left out, plus a close-up." },
      { title: "Point", desc: "The reply ends in a coordinate; Tiko flies there on a Bézier arc." },
    ],
    features: [
      {
        title: "A benchmark before any claim",
        desc: "Six Mac screens drawn at Retina resolution with macOS's own font sizes, and twenty-nine Hinglish questions phrased the way people say them, each asked twice. A hit is a point on the element or within six points of its edge — 93 checks in all.",
        visual: "iterate",
        bullets: [
          "Run 1 found the parser silently dropping [POINT:185,119,filter button] — a comma where the prompt asked for a colon",
          "Close-up labelling lifted the first guess from 55% to 81%",
          "The single guess is Clicky's method, run with the same Gemini model and Tiko's prompt",
        ],
      },
      {
        title: "Snap to the label, not the guess",
        desc: "When the model names a label, the Mac reads the screen itself and snaps to that text — 27 of 27 on target, and System Settings reached 10 of 10. Only icons and switches get a second request: 48 of 58, at 1.53 requests a question instead of 2.",
        visual: "build",
        bullets: [
          "Apple's text recognition finds the named label on a full-detail capture",
          "27 of 27 label hits on target",
          "The spreadsheet stayed at 3 of 12 — there the model names the wrong element, which no pointing step can repair",
        ],
      },
      {
        title: "Free to run, honest about limits",
        desc: "Built on Gemini's free tier, speech recognition on the Mac and the system voices; the key sits in the Mac's keychain, never in a file. Pointing and the Gemini client have run against the live API, and a typed question has gone through the running app to an answer — nobody has spoken to it yet, and it hasn't met a second display.",
        visual: "monitor",
        bullets: [
          "6,753 lines of Swift in five targets, built with the Command Line Tools alone",
          "105 checks across the app and the benchmark",
          "Flight path and settings checked offline; speech rendered into a buffer rather than the speakers",
        ],
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "The stack behind the cursor buddy.",
      items: ["Swift", "SwiftUI", "AppKit", "ScreenCaptureKit", "Speech", "AVFoundation", "Gemini"],
      note: "93 benchmark checks. 6,753 lines of Swift.",
      link: { label: "View the repository", href: "https://github.com/Adarsh-9182/tiko" },
    },
    gridTitle: "How the pointing got better",
    grid: [
      { title: "Run 1", desc: "29 of 58 single guess · 43 after the check. Every “no point” was the comma bug." },
      { title: "Run 2", desc: "Parser fixed: 32 · 49. The check turned seventeen misses into hits and broke none." },
      { title: "Run 3", desc: "Close-up labelled: 47 · 48. System Settings rose from 5 to 7 of 10." },
      { title: "Run 4", desc: "Label read first: single guess 46 · Tiko 48 at 1.53 requests a question." },
    ],
    stats: [
      { value: "93", label: "checks in the pointing benchmark." },
      { value: "27/27", label: "label hits on target when the Mac reads the screen itself." },
      { value: "55 → 81%", label: "first-guess accuracy after labelling the close-up." },
    ],
    ctaTitle: "A cursor buddy that points where it says it will.",
  },
  {
    slug: "talktin",
    navTitle: "Talktin",
    badge: "AI voice studio",
    title: "An AI voice studio, and what a 60-second limit forces you to design.",
    subtitle:
      "Text to speech, dubbing, transcription and agents that talk, on free-tier models. The constraint did the interesting work — and the audio path is written and reviewed, waiting on an API key.",
    primaryCta: { label: "View on GitHub", href: "https://github.com/Adarsh-9182/talktin" },
    secondaryCta: { label: "Read the playbook", href: "/playbook" },
    wash: "from-sky-100 via-blue-100 to-zinc-200 dark:from-sky-950 dark:via-blue-950 dark:to-zinc-900",
    stepsTitle: "How a 60-second limit changed the design",
    steps: [
      { title: "Write", desc: "Long-form narration starts as one script with many blocks." },
      { title: "Generate", desc: "Each block is its own request, not one giant call." },
      { title: "Join", desc: "The browser joins the audio, walking RIFF chunks rather than assuming byte 44." },
      { title: "Retry", desc: "A failure on block fifteen keeps the fourteen that worked." },
    ],
    features: [
      {
        title: "Per-block generation",
        desc: "Long-form narration started as one request that generated every block and joined them — which cannot survive a 60-second function limit, because twenty blocks is minutes of model time and the run dies with nothing to show. Each block is its own request now and the audio is joined in the browser.",
        visual: "build",
        bullets: [
          "Fixes the timeout and keeps partial progress",
          "A failure on block fifteen keeps the fourteen that worked",
          "Generating again retries only what is missing",
        ],
      },
      {
        title: "WAV joining that reads the file",
        desc: "The joining code walks the RIFF chunks rather than assuming audio starts at byte 44, because a file carrying a LIST chunk is still a valid WAV and slicing blindly splices metadata into the sound.",
        visual: "iterate",
        bullets: [
          "Walks RIFF chunks instead of slicing at byte 44",
          "A LIST chunk is still a valid WAV — and stays out of the audio",
          "30 tests across the studio",
        ],
      },
      {
        title: "Honest about failure",
        desc: "Dubbing streams each stage as it begins, having previously guessed on a timer. Every model call separates a 429 from a 400, because one means wait and the other means this request will fail identically forever. The audio path is written and reviewed but has not been run — it is waiting on an API key.",
        visual: "monitor",
        bullets: [
          "Dubbing streams each stage as it begins",
          "429 means wait; 400 means this request will fail identically forever",
          "The audio path is written and reviewed, waiting on an API key",
        ],
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "The stack behind the voice studio.",
      items: ["TypeScript", "Next.js", "React", "Gemini", "Tailwind", "Vercel"],
      note: "30 tests. Audio path waiting on an API key.",
      link: { label: "View the repository", href: "https://github.com/Adarsh-9182/talktin" },
    },
    gridTitle: "What the constraint changed",
    grid: [
      { title: "Per-block requests", desc: "One request per block instead of one giant call." },
      { title: "Browser-side join", desc: "RIFF chunks walked, not sliced at byte 44." },
      { title: "Streaming dubbing", desc: "Each stage streams as it begins, not on a timer." },
      { title: "Error taxonomy", desc: "A 429 means wait; a 400 means stop." },
    ],
    stats: [
      { value: "30", label: "tests across the voice studio." },
      { value: "60s", label: "the function limit that shaped the architecture." },
      { value: "14", label: "blocks kept when block fifteen fails." },
    ],
    ctaTitle: "See what a hard limit does to a design.",
  },
  {
    slug: "zylo",
    navTitle: "Zylo",
    badge: "E-commerce",
    title: "Built for the parts that are actually hard.",
    subtitle:
      "Catalog, search, product pages and a cart, over 194 products in Postgres. The interesting decisions are the boring-sounding ones.",
    primaryCta: { label: "Visit zylo-delta.vercel.app", href: "https://zylo-delta.vercel.app" },
    secondaryCta: { label: "View on GitHub", href: "https://github.com/Adarsh-9182/ZYLO" },
    wash: "from-amber-100 via-orange-100 to-zinc-200 dark:from-amber-950 dark:via-orange-950 dark:to-zinc-900",
    stepsTitle: "The boring decisions that make a store hold",
    steps: [
      { title: "Model", desc: "Reviews are their own table pointing at the customer." },
      { title: "Protect", desc: "The catalog module is marked server-only." },
      { title: "Prerender", desc: "All 194 product pages are generated at build time from the database." },
      { title: "Filter", desc: "Search filters stay in the browser after the query has narrowed the set." },
    ],
    features: [
      {
        title: "Reviews are their own table",
        desc: "Reviews are their own table rather than JSON on the product, because a review written by a customer has to point at the customer.",
        visual: "build",
        bullets: [
          "Reviews reference the customer who wrote them",
          "No JSON blobs pretending to be relational data",
          "One query path between catalog and reviews",
        ],
      },
      {
        title: "The catalog is server-only",
        desc: "The catalog module is marked server-only, which is not documentation — it failed the build the moment a client component reached for the database, which is exactly when you want to find out. Product pages still prerender all 194 at build time, now from the database rather than a bundled file.",
        visual: "publish",
        bullets: [
          "The build fails if a client component imports the database",
          "194 product pages prerendered from Postgres at build time",
          "Drizzle schema as the single source of truth",
        ],
      },
      {
        title: "Search filters stay in the browser",
        desc: "At this size the price slider should not wait on a round trip, and the query has already narrowed the set. That last one is a bet on scale, and the code is shaped so losing it is a local change.",
        visual: "iterate",
        bullets: [
          "No round trip for the price slider",
          "The query narrows the set first; filters run on top",
          "Structured so moving filters server-side is a local change",
        ],
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "The stack behind the storefront.",
      items: ["TypeScript", "Next.js", "React", "PostgreSQL", "Drizzle", "Framer Motion", "Tailwind", "Vercel"],
      note: "194 products in Postgres, prerendered at build time.",
      link: { label: "View the repository", href: "https://github.com/Adarsh-9182/ZYLO" },
    },
    gridTitle: "Decisions that age well",
    grid: [
      { title: "Reviews table", desc: "A review has to point at the customer." },
      { title: "Server-only catalog", desc: "The build fails at the moment it should." },
      { title: "194 product pages", desc: "Prerendered from the database, not a bundled file." },
      { title: "Browser-side filters", desc: "A bet on scale, kept easy to reverse." },
    ],
    stats: [
      { value: "194", label: "products in Postgres, all prerendered at build time." },
      { value: "0", label: "reviews stored as JSON on the product." },
      { value: "1", label: "server-only boundary that fails the build when crossed." },
    ],
    ctaTitle: "See an e-commerce build that sweats the boring parts.",
  },
  {
    slug: "folio",
    navTitle: "Folio",
    badge: "PDF workbench",
    title: "Thirty PDF tools, and the file never leaves the device.",
    subtitle:
      "A private PDF workbench: merge, split, organize, rotate, crop, compress and repair; convert between PDF, Word, Excel, PowerPoint, images, HTML and Markdown; edit, watermark, number, protect, unlock, sign, redact and fill forms.",
    primaryCta: { label: "Open the workbench", href: "https://folio-sooty-pi.vercel.app/#tools" },
    secondaryCta: { label: "Read more", href: "/writing" },
    wash: "from-violet-100 via-purple-100 to-zinc-200 dark:from-violet-950 dark:via-purple-950 dark:to-zinc-900",
    stepsTitle: "A workbench that keeps files on-device",
    steps: [
      { title: "Open", desc: "Drop a PDF in. Nothing is uploaded." },
      { title: "Edit", desc: "Organize, convert, edit, sign, watermark and number." },
      { title: "Redact", desc: "Matched pages are rewritten as images so hidden words are gone." },
      { title: "Agent", desc: "Describe the change; the browser applies the tools to the open file." },
    ],
    features: [
      {
        title: "Everything runs in the browser",
        desc: "Every tool runs on pdf.js and pdf-lib, so nothing is uploaded. The AI tools are the only exception, and they send the extracted text rather than the file, through the user's own OpenAI key, which Folio does not store.",
        visual: "build",
        bullets: [
          "pdf.js and pdf-lib in the browser — no server upload",
          "AI tools send extracted text, not the file",
          "The user's own OpenAI key is never stored",
        ],
      },
      {
        title: "An agent that picks the tools",
        desc: "On top sits an agent: describe the change and it picks the tools, the browser applies them to the open file, and the model only ever sees a short excerpt.",
        visual: "iterate",
        bullets: [
          "Describe a change in plain language",
          "The browser applies the chosen tools to the open file",
          "The model sees only a short excerpt",
        ],
      },
      {
        title: "Redaction that actually removes words",
        desc: "Redaction rewrites the matched pages as images, so the hidden words are not still selectable in the copy that ships.",
        visual: "publish",
        bullets: [
          "Matched pages rewritten as images",
          "Hidden words are not selectable in the exported copy",
          "Thirty tools across organize, convert, edit, sign, redact and forms",
        ],
      },
    ],
    frameworks: {
      title: "Built with",
      desc: "The stack behind the PDF workbench.",
      items: ["TypeScript", "Next.js", "React", "pdf.js", "pdf-lib", "OpenAI API", "Vercel"],
      note: "30 tools. 0 files uploaded.",
      link: { label: "Open the workbench", href: "https://folio-sooty-pi.vercel.app/#tools" },
    },
    gridTitle: "What you can do",
    grid: [
      { title: "Organize pages", desc: "Merge, split, reorder, rotate, crop, compress, repair." },
      { title: "Convert formats", desc: "PDF, Word, Excel, PowerPoint, images, HTML and Markdown." },
      { title: "Edit & sign", desc: "Watermark, number, protect, unlock, sign and fill forms." },
      { title: "Redact & protect", desc: "Matched pages become images, so the words are truly gone." },
    ],
    stats: [
      { value: "30", label: "PDF tools running in the browser." },
      { value: "0", label: "bytes of the file uploaded." },
      { value: "1", label: "short excerpt sent to AI — only when you ask." },
    ],
    ctaTitle: "Try a PDF workbench that never uploads your file.",
  },
];

export function getPlatformPage(slug: string) {
  return platformPages.find((p) => p.slug === slug);
}
