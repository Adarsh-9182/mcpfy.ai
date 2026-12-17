import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { ContactForm } from "@/components/site/contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about AI engineering roles, contract work or agent systems.`,
  alternates: { canonical: "/contact" },
};

const points = [
  "AI engineering, fullstack and agent-system roles — full-time or contract.",
  "Zero-to-one builds, integrations and product demos for AI products.",
  "Questions about Paisa, NutriScan AI or any of the open-source libraries.",
];

const links = [
  { label: "GitHub", href: site.github, value: "Adarsh-9182" },
  { label: "LinkedIn", href: site.linkedin, value: "Adarsh Bhardwaj" },
  { label: "X", href: site.x, value: "@adarshdevs" },
  { label: "Email", href: `mailto:${site.email}`, value: site.email },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title={
          <>
            Let&apos;s <span className="font-serif italic font-normal">talk</span>
          </>
        }
        subtitle="Tell me what you are building — or just say hello. Email is the fastest way to reach me, and I reply to every real message."
      />

      <Section className="border-t-0">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              What I am open to
            </h2>
            <ul className="mt-6 space-y-4">
              {points.map((p) => (
                <li
                  key={p}
                  className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground"
                >
                  <span
                    aria-hidden
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground/40"
                  />
                  {p}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-xl font-semibold tracking-tight">
              Elsewhere
            </h2>
            <ul className="mt-6 divide-y border-y">
              {links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    {...(l.href.startsWith("http")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="flex items-center justify-between gap-4 py-3.5 text-[14px] transition-colors hover:text-muted-foreground"
                  >
                    <span className="font-medium">{l.label}</span>
                    <span className="truncate text-muted-foreground">
                      {l.value}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <ContactForm />
        </div>
      </Section>
    </>
  );
}
