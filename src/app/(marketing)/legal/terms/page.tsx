import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-layout";

export const metadata: Metadata = {
  title: "Terms of Use",
  alternates: { canonical: "/legal/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="August 2026">
      <section>
        <h2>Using this site</h2>
        <p>
          This is a personal portfolio site. You are welcome to read the
          project write-ups, open the linked repositories and try the live
          demos. Don&apos;t misuse the site or attempt to disrupt it.
        </p>
      </section>
      <section>
        <h2>Project information</h2>
        <p>
          Everything here describes work I have built, in progress or shipped.
          Numbers, benchmarks and timelines are accurate to the best of my
          knowledge at the time of writing, and projects may change after they
          are described.
        </p>
      </section>
      <section>
        <h2>No warranty</h2>
        <p>
          The site and its content are provided as-is, without warranty of any
          kind. Code in linked repositories carries its own license.
        </p>
      </section>
    </LegalPage>
  );
}
