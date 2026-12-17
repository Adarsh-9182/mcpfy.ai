import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { FinalCta } from "@/components/site/final-cta";
import {
  BackgroundGrid,
  ExperienceTimeline,
  FoundingCards,
} from "@/components/site/experience-section";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Adarsh Bhardwaj's experience — Growth and Engineering at octuedit, AI Engineer at Bodhx.ai and MCPfy.ai, open-source contribution, and the three products he is building from zero: Yetsy Studio, NutriScan AI and Paisa. Plus background: education, JEE Advanced, coursework and talks.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        title={
          <>
            <span className="font-serif italic font-normal">Experience</span>
          </>
        }
        subtitle="Roles across AI engineering, agent workflows and growth, open-source work — plus Yetsy Studio, NutriScan AI and Paisa, the products I am building from zero."
      />

      <Section className="border-t-0">
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
        </Reveal>
        <div className="mt-6">
          <ExperienceTimeline />
        </div>

        <Reveal>
          <h2 className="mt-20 text-2xl font-semibold tracking-tight">
            Founding
          </h2>
        </Reveal>
        <div className="mt-6">
          <FoundingCards />
        </div>

        <Reveal>
          <h2 className="mt-20 text-2xl font-semibold tracking-tight">
            Background
          </h2>
        </Reveal>
        <div className="mt-6">
          <BackgroundGrid />
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-col items-center gap-3 rounded-xl border bg-card/40 p-10 text-center">
            <h2 className="text-balance text-2xl font-semibold tracking-tight">
              Open to AI engineering roles and contract work
            </h2>
            <p className="max-w-lg text-balance-pretty text-muted-foreground">
              Tell me what you are building — or just say hello. Email is the
              fastest way to reach me.
            </p>
            <Button asChild size="lg" className="mt-3">
              <Link href="/contact">
                Discuss a project <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </Section>

      <FinalCta />
    </>
  );
}
