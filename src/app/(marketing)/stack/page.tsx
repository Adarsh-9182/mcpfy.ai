import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { PricingTables } from "@/components/site/pricing-tables";
import { Faq } from "@/components/site/faq";

export const metadata: Metadata = {
  title: "Stack",
  description:
    "Languages, AI and agents, ML and data, product and infrastructure — the toolkit Adarsh Bhardwaj builds with, and the practice behind choosing it.",
  alternates: { canonical: "/stack" },
};

export default function StackPage() {
  return (
    <>
      <PageHero
        title={
          <>
            The toolkit, in{" "}
            <span className="font-serif italic font-normal">layers</span>
          </>
        }
        subtitle="Languages, models, data and infrastructure I reach for — and the practice behind choosing them."
      />
      <PricingTables />
      <Faq />
    </>
  );
}
