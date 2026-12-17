import Link from "next/link";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { site } from "@/lib/site";

const socialLinks = [
  { label: "Gmail", href: site.gmail },
  { label: "X", href: site.x },
  { label: "LinkedIn", href: site.linkedin },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 top-px z-0 bg-hero-wash dark:opacity-60"
      />
      <div className="relative z-10 px-4 py-6 md:px-6 lg:px-12">
        <div className="flex flex-col items-center gap-6 rounded-2xl border bg-background/80 px-4 py-14 text-center backdrop-blur-md md:py-24">
          <p className="text-sm font-medium text-muted-foreground">{site.name}</p>

          <h1 className="max-w-3xl text-balance text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
            Fullstack and AI product from idea to launch
          </h1>

          <p className="max-w-2xl text-balance text-base text-muted-foreground md:text-lg">
            An independent agency led by {site.founder}. We build AI agents, web
            and mobile apps, and integrations for teams bringing a new product to market.
          </p>

          <div className="flex w-full flex-wrap items-center justify-center gap-3">
            <ShimmerButton asChild>
              <Link href="/projects">View selected work</Link>
            </ShimmerButton>
            {socialLinks.map(({ label, href }) => (
              <ShimmerButton key={label} asChild>
                <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              </ShimmerButton>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
