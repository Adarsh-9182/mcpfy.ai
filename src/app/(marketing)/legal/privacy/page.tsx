import type { Metadata } from "next";
import { LegalPage } from "@/components/site/legal-layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/legal/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="August 2026">
      <section>
        <h2>What this site collects</h2>
        <p>
          This is a personal portfolio site, and it collects as little as
          possible. There are no accounts, no analytics scripts and no tracking
          pixels.
        </p>
        <ul>
          <li>Your theme choice and cookie-banner preference, stored locally in your browser.</li>
          <li>No names, emails or messages are stored on this site — the contact form opens your own email app.</li>
          <li>Hosting logs from the infrastructure provider may record standard request data such as IP address and browser type.</li>
        </ul>
      </section>
      <section>
        <h2>How it is used</h2>
        <p>
          Local preferences are only used to render the site the way you chose.
          Nothing is sold, shared or used to build a profile.
        </p>
      </section>
      <section>
        <h2>Your choices</h2>
        <p>
          Clear this site&apos;s data in your browser to remove the stored
          preferences. For any privacy question, email{" "}
          <a href="mailto:adarshbhardwaj9182@gmail.com">
            adarshbhardwaj9182@gmail.com
          </a>
          .
        </p>
      </section>
    </LegalPage>
  );
}
