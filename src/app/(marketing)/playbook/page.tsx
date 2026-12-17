import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Cloud, Terminal, Wrench } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Playbook",
  description:
    "How Adarsh Bhardwaj builds: the grounding rule behind Paisa, the safety layer under NutriScan, and the checks run before calling something done.",
  alternates: { canonical: "/playbook" },
};

const groups = [
  {
    icon: Terminal,
    title: "Systems",
    desc: "Agent architectures, grounding libraries and developer tools.",
    links: [
      { label: "Paisa", href: "/projects/paisa" },
      { label: "NutriScan AI", href: "/projects/nutritiscan-ai" },
      { label: "agent-framework", href: "/projects/agent-framework" },
      { label: "cited-retrieval", href: "/projects/cited-retrieval" },
      { label: "MCPfy Inspector", href: "/projects/mcpfy-inspector" },
    ],
  },
  {
    icon: Cloud,
    title: "Products",
    desc: "Shipped products, from a browser arcade to a PDF workbench.",
    links: [
      { label: "Playdeck", href: "/projects/playdeck" },
      { label: "Tiko", href: "/projects/tiko" },
      { label: "Talktin", href: "/projects/talktin" },
      { label: "Zylo", href: "/projects/zylo" },
      { label: "Harness", href: "/projects/harness" },
    ],
  },
  {
    icon: Wrench,
    title: "Engineering notes",
    desc: "How the constraints shaped the work.",
    links: [
      { label: "The model never computes a number", href: "/writing" },
      { label: "A health agent that fails closed", href: "/writing" },
      { label: "A 60-second limit", href: "/writing" },
      { label: "Pointing is measured", href: "/writing" },
      { label: "When ₹26 hides inside ₹32,42,600", href: "/writing" },
    ],
  },
  {
    icon: BookOpen,
    title: "Elsewhere",
    desc: "Experience, stack and the fastest ways to reach me.",
    links: [
      { label: "Experience", href: "/experience" },
      { label: "Stack", href: "/stack" },
      { label: "Writing", href: "/writing" },
      { label: "GitHub", href: site.github },
      { label: "Email", href: `mailto:${site.email}` },
    ],
  },
];

export default function PlaybookPage() {
  return (
    <>
      <PageHero
        title={
          <>
            The <span className="font-serif italic font-normal">playbook</span>
          </>
        }
        subtitle="How I build: the rule behind Paisa, the safety layer under NutriScan, and the checks I run before calling something done."
      />

      <Section className="border-t-0">
        <Reveal>
          <div className="rounded-xl border bg-card/40 p-6 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              The rules I ship by
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight">
              Three rules, one shape
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="overflow-hidden rounded-lg border bg-background/60">
                <p className="border-b px-4 py-2 font-mono text-[11px] text-muted-foreground">
                  Rule 01 · Grounding
                </p>
                <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
                  <code>
                    {`// the model never computes a number
const out = await tools.call(name, args);
verify(answer, out);
// untraceable figures are rewritten — or not sent`}
                  </code>
                </pre>
              </div>
              <div className="overflow-hidden rounded-lg border bg-background/60">
                <p className="border-b px-4 py-2 font-mono text-[11px] text-muted-foreground">
                  Rule 02 · Safety
                </p>
                <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
                  <code>
                    {`# fail closed, not open
verdict = triage(patient)
if error: escalate()
# the model may raise suspicion, never lower a verdict`}
                  </code>
                </pre>
              </div>
            </div>
            <div className="mt-4 overflow-hidden rounded-lg border bg-background/60">
              <p className="border-b px-4 py-2 font-mono text-[11px] text-muted-foreground">
                Checks
              </p>
              <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
                <code>
                  $ npm test{"\n"}
                  <span className="text-emerald-500">
                    ✔ 237 tests behind Paisa · 93 checks behind Tiko · 30 tests behind Talktin
                  </span>
                </code>
              </pre>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 2) * 0.08}>
              <div className="flex h-full flex-col rounded-xl border bg-card/40 p-6">
                <span className="grid size-9 place-items-center rounded-lg border bg-background">
                  <g.icon className="size-4" />
                </span>
                <p className="mt-4 text-base font-medium">{g.title}</p>
                <p className="mt-1.5 text-[13px] text-muted-foreground">
                  {g.desc}
                </p>
                <ul className="mt-5 space-y-1 border-t pt-4">
                  {g.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        {...(l.href.startsWith("http")
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        className="group flex items-center justify-between rounded-md px-2 py-1.5 text-[13px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                      >
                        {l.label}
                        <ArrowRight className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
