import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The parent directory contains a stray lockfile; pin the workspace root so
  // Turbopack does not walk up and infer the wrong project root.
  turbopack: { root: process.cwd() },
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/book-call", destination: "/contact", permanent: false },
      { source: "/developers", destination: "/playbook", permanent: false },
      { source: "/docs", destination: "/playbook", permanent: false },
      { source: "/customer-stories", destination: "/experience", permanent: false },
      { source: "/customers", destination: "/experience", permanent: false },
      { source: "/pricing", destination: "/stack", permanent: false },
      { source: "/blog", destination: "/writing", permanent: false },
      { source: "/templates", destination: "/work", permanent: false },
      { source: "/mcp-use", destination: "/work", permanent: false },
      { source: "/sdk", destination: "/work", permanent: false },
      { source: "/vibe", destination: "/work", permanent: false },
      { source: "/inspector", destination: "/work/mcpfy-inspector", permanent: false },
      { source: "/platform/:slug", destination: "/work/:slug", permanent: false },
      { source: "/cloud", destination: "/work", permanent: false },
      { source: "/signup", destination: "/contact", permanent: false },
      { source: "/dashboard", destination: "/work", permanent: false },
      { source: "/dashboard/:path*", destination: "/work", permanent: false },
      { source: "/privacy", destination: "/legal/privacy", permanent: false },
      { source: "/terms", destination: "/legal/terms", permanent: false },
    ];
  },
};

export default nextConfig;
