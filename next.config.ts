import type { NextConfig } from "next";
import { projects } from "./src/lib/projects";
import { portfolioBasePath, site } from "./src/lib/site";

const nextConfig: NextConfig = {
  // The parent directory contains a stray lockfile; pin the workspace root so
  // Turbopack does not walk up and infer the wrong project root.
  turbopack: { root: process.cwd() },
  reactStrictMode: true,
  basePath: portfolioBasePath,
  async redirects() {
    return [
      ...projects.map(({ slug }) => ({
        source: `${portfolioBasePath}/${slug}`,
        destination: `${site.url}/projects/${slug}`,
        basePath: false as const,
        permanent: true,
      })),
      { source: "/book-call", destination: "/contact", permanent: false },
      { source: "/developers", destination: "/playbook", permanent: false },
      { source: "/docs", destination: "/playbook", permanent: false },
      { source: "/customer-stories", destination: "/experience", permanent: false },
      { source: "/customers", destination: "/experience", permanent: false },
      { source: "/pricing", destination: "/stack", permanent: false },
      { source: "/blog", destination: "/writing", permanent: false },
      { source: "/templates", destination: "/projects", permanent: false },
      { source: "/mcp-use", destination: "/projects", permanent: false },
      { source: "/sdk", destination: "/projects", permanent: false },
      { source: "/vibe", destination: "/projects", permanent: false },
      { source: "/inspector", destination: "/projects/mcpfy-inspector", permanent: false },
      { source: "/platform/:slug", destination: "/projects/:slug", permanent: false },
      { source: "/cloud", destination: "/projects", permanent: false },
      { source: "/signup", destination: "/contact", permanent: false },
      { source: "/dashboard", destination: "/projects", permanent: false },
      { source: "/dashboard/:path*", destination: "/projects", permanent: false },
      { source: "/privacy", destination: "/legal/privacy", permanent: false },
      { source: "/terms", destination: "/legal/terms", permanent: false },
    ];
  },
};

export default nextConfig;
