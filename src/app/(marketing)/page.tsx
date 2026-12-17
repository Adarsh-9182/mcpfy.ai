import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Hero } from "@/components/site/hero";
import { LogoCloud } from "@/components/site/logo-cloud";
import { HomeExperience } from "@/components/site/experience-section";
import { Surfaces } from "@/components/site/surfaces";
import { Comparison } from "@/components/site/comparison";
import { Lifecycle } from "@/components/site/lifecycle";
import { Alternatives, Quickstart } from "@/components/site/quickstart";
import { Testimonials } from "@/components/site/testimonials";
import { Stats } from "@/components/site/stats";
import { Resources } from "@/components/site/resources";
import { Faq } from "@/components/site/faq";
import { FinalCta } from "@/components/site/final-cta";

export const metadata: Metadata = {
  alternates: { canonical: site.url },
};

export default function Home() {
  return (
    <>
      <Hero />
      <LogoCloud />
      <HomeExperience />
      <Surfaces />
      <Comparison />
      <Lifecycle />
      <Alternatives />
      <Stats />
      <Testimonials />
      <Quickstart />
      <Resources />
      <LogoCloud label="Open source, tests and benchmarks behind the work" />
      <Faq />
      <FinalCta />
    </>
  );
}
