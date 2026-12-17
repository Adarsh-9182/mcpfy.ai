import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { projects } from "@/lib/projects";

type Entry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  lastModified?: string;
};

const entries: Entry[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },

  // Main pages.
  { path: "/projects", changeFrequency: "weekly", priority: 0.9 },
  { path: "/experience", changeFrequency: "monthly", priority: 0.8 },
  { path: "/stack", changeFrequency: "monthly", priority: 0.7 },
  { path: "/writing", changeFrequency: "weekly", priority: 0.7 },
  { path: "/playbook", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.6 },

  // Boilerplate.
  { path: "/legal/privacy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/legal/terms", changeFrequency: "yearly", priority: 0.2 },
  { path: "/legal/trust", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const buildDate = new Date();

  const projectEntries: Entry[] = projects.map((p) => ({
    path: `/projects/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...entries, ...projectEntries].map((e) => ({
    url: `${site.url}${e.path}`,
    lastModified: buildDate,
    changeFrequency: e.changeFrequency,
    priority: e.priority,
  }));
}
