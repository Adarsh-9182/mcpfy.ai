/**
 * Stack catalogue. Shared by the stack page and the home-page quickstart.
 */

export type StackGroup = {
  name: string;
  headline: string;
  caption: string;
  summary: string;
  focus: string;
  blurb: string;
  cta: string;
  href: string;
  featured?: boolean;
  items: string[];
};

export const stackGroups: StackGroup[] = [
  {
    name: "Languages",
    headline: "6",
    caption: "languages",
    summary: "Python · TypeScript · JavaScript · Java · C++ · SQL",
    focus: "Daily drivers: TypeScript, Python and SQL",
    blurb: "From typed frontends to FastAPI services and PyTorch notebooks.",
    cta: "See the work",
    href: "/projects",
    items: ["Python", "TypeScript", "JavaScript", "Java", "C++", "SQL"],
  },
  {
    name: "AI & LLM",
    headline: "LLM",
    caption: "agents & RAG",
    summary: "LangChain · OpenAI API · Anthropic · MCP",
    focus: "Prompt design · tool calling · structured output",
    blurb: "Multi-agent orchestration, retrieval pipelines, vector search and grounded generation — with a deterministic layer underneath.",
    cta: "See AI projects",
    href: "/projects/paisa",
    featured: true,
    items: [
      "Multi-agent orchestration",
      "Intent routing & tool calling",
      "Retrieval pipelines, vector search, embeddings",
      "Text-to-SQL & grounded generation",
      "Fail-closed escalation",
      "LangChain, OpenAI API, Anthropic, MCP",
    ],
  },
  {
    name: "ML & Data",
    headline: "ML",
    caption: "& data",
    summary: "PyTorch · TensorFlow · scikit-learn · NumPy · Pandas",
    focus: "PostgreSQL · MongoDB · Redis · DynamoDB · vector DBs",
    blurb: "Models and benchmarks where accuracy is measured, on data stores that keep the record straight.",
    cta: "See the playbook",
    href: "/playbook",
    items: [
      "PyTorch, TensorFlow, scikit-learn",
      "NumPy, Pandas, Streamlit",
      "PostgreSQL, MongoDB, Redis",
      "DynamoDB & vector databases",
      "Benchmarks & evals",
    ],
  },
  {
    name: "Product & infra",
    headline: "0 → 1",
    caption: "& ship",
    summary: "React · Next.js · React Native · Expo",
    focus: "FastAPI · Django · Node.js · Express · GraphQL · WebSockets",
    blurb: "Frontend, backend and deploy pipeline in one loop — from schema to interface to production.",
    cta: "Discuss a project",
    href: "/contact",
    items: [
      "React, Next.js, React Native, Expo",
      "FastAPI, Django, Node.js, Express",
      "REST, GraphQL, WebSockets",
      "AWS, GCP, Lambda, Docker, Kubernetes",
      "GitHub Actions, Jenkins, CI/CD",
      "Git, testing, monitoring, code review",
    ],
  },
];

/** The supporting rows under the four stack cards. */
export const toolkit = [
  { label: "Languages", value: "Python, TypeScript, JavaScript, Java, C++, SQL" },
  { label: "Backend", value: "FastAPI, Django, Node.js, Express, REST, GraphQL, WebSockets" },
  { label: "Infra", value: "AWS, GCP, Lambda, Docker, Kubernetes, GitHub Actions, Jenkins, CI/CD" },
  { label: "Practice", value: "Git, testing, monitoring, code review, Agile, Jira" },
];
