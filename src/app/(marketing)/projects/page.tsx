import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { TemplateGallery } from "@/components/site/template-gallery";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Twelve systems, one rule: Yetsy Studio, NutriScan AI, Paisa, Playdeck, Tiko, Talktin, Zylo, Folio, Harness, agent-framework, cited-retrieval and the MCPfy Inspector.",
  alternates: { canonical: "/projects" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        title={<span className="font-serif italic font-normal">Selected work</span>}
        subtitle="Twelve systems, one rule: nothing is assumed that can be measured. Open a card for the full write-up."
      />
      <TemplateGallery />
    </>
  );
}
