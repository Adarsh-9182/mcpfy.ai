import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/site/legal-layout";

export const metadata: Metadata = {
  title: "Colophon",
  alternates: { canonical: "/legal/trust" },
};

export default function ColophonPage() {
  return (
    <LegalPage title="Colophon" updated="August 2026">
      <section>
        <h2>How this site is built</h2>
        <p>
          Next.js 16 with the App Router, React 19, Tailwind CSS v4 and Radix
          UI, with Motion for the small reveals. Type is Outfit for the
          interface, Source Serif for accents and Geist Mono for code.
        </p>
        <ul>
          <li>Source lives on GitHub at Adarsh-9182.</li>
          <li>Deployed on Vercel at adarsh-portfolio-next.vercel.app.</li>
          <li>No analytics, no tracking, no third-party embeds on first load.</li>
        </ul>
      </section>
      <section>
        <h2>Colour and type</h2>
        <p>
          A light-first interface with a dark mode toggle. The layout is a
          fixed-width blueprint frame with hairline rules, small cross ticks at
          each section boundary and a warm gradient wash behind the hero.
        </p>
      </section>
      <section>
        <h2>The rest of the work</h2>
        <p>
          The projects described here — Paisa, NutriScan AI, Tiko, Playdeck,
          Folio and the rest — are the real thing, linked to their live sites
          and repositories. Read them at{" "}
          <Link href="/work">adarsh-portfolio-next.vercel.app/work</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
