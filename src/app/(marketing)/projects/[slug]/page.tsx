import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPage } from "@/components/site/product-page";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getProject(slug);
  if (!page) return {};
  return {
    title: page.navTitle,
    description: page.subtitle,
    alternates: { canonical: `/projects/${slug}` },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getProject(slug);
  if (!page) notFound();

  // Five sibling projects plus a contact card, matching the reference layout.
  const related = [
    ...projects
      .filter((p) => p.slug !== page.slug)
      .slice(0, 5)
      .map((p) => ({
        slug: p.slug,
        navTitle: p.navTitle,
        subtitle: p.subtitle,
        href: `/projects/${p.slug}`,
      })),
    {
      slug: "contact",
      navTitle: "Discuss a project",
      subtitle: "Open to AI engineering roles and contract work. Email is fastest.",
      href: "/contact",
    },
  ];

  return <ProductPage page={page} related={related} />;
}
