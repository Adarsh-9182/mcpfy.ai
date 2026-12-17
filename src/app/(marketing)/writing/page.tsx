import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Engineering notes from Adarsh Bhardwaj — grounding, clinical safety, benchmarks, limits and privacy, drawn from Paisa, NutriScan AI, Tiko, Talktin and Folio.",
  alternates: { canonical: "/writing" },
};

const posts = [
  {
    title: "The model never computes a number",
    excerpt:
      "Inside Paisa: balances as projections over an append-only journal, a verifier that checks every figure against that turn's tool outputs, and what happens to an answer when a number cannot be traced.",
    date: "2026-09-18",
    tag: "Engineering",
    read: "8 min",
    href: "/projects/paisa",
  },
  {
    title: "A health agent that fails closed",
    excerpt:
      "NutriScan puts deterministic triage before the model. A model may raise suspicion; nothing it says can lower a rule-derived verdict — and the layer fails closed on error.",
    date: "2026-09-02",
    tag: "Safety",
    read: "9 min",
    href: "/projects/nutritiscan-ai",
  },
  {
    title: "A 60-second limit, and what it changed",
    excerpt:
      "Why Talktin generates narration one block per request, joins WAV files by walking RIFF chunks, and separates a 429 from a 400 on every model call.",
    date: "2026-08-21",
    tag: "Build notes",
    read: "6 min",
    href: "/projects/talktin",
  },
  {
    title: "Pointing is measured, not assumed",
    excerpt:
      "Tiko's benchmark draws six Mac screens, asks twenty-nine Hinglish questions twice, and found a comma bug that accounted for every “no point” in run one.",
    date: "2026-08-08",
    tag: "Benchmark",
    read: "11 min",
    href: "/projects/tiko",
  },
  {
    title: "When ₹26 hides inside ₹32,42,600",
    excerpt:
      "Writing the grounding library standalone paid for itself immediately: the first test found the original searching tool output as one string — and a wrong number verified as correct.",
    date: "2026-07-24",
    tag: "Grounding",
    read: "7 min",
    href: "/projects/agent-framework",
  },
  {
    title: "Thirty PDF tools, zero uploads",
    excerpt:
      "Folio runs on pdf.js and pdf-lib in the browser, sends only an excerpt to the AI tools, and rewrites redacted pages as images so the hidden words cannot be selected.",
    date: "2026-07-10",
    tag: "Privacy",
    read: "5 min",
    href: "/projects/folio",
  },
];

const formatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export default function WritingPage() {
  return (
    <>
      <PageHero
        title={
          <>
            <span className="font-serif italic font-normal">Writing</span>
          </>
        }
        subtitle="Engineering notes from the systems I've built — grounding, safety, benchmarks and limits."
      />

      <Section className="border-t-0">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <Link
                href={p.href}
                className="group flex h-full flex-col rounded-xl border bg-card/40 p-6 transition-colors hover:bg-card"
              >
                <div className="mb-5 h-32 rounded-lg border bg-background/60 bg-grid" />
                <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
                  <span className="rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">
                    {p.tag}
                  </span>
                  <time dateTime={p.date}>
                    {formatter.format(new Date(`${p.date}T00:00:00Z`))}
                  </time>
                  <span aria-hidden>·</span>
                  <span>{p.read}</span>
                </div>
                <h2 className="mt-3 text-base font-medium leading-snug transition-opacity group-hover:opacity-80">
                  {p.title}
                </h2>
                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">
                  {p.excerpt}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
