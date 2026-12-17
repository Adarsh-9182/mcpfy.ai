"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { site } from "@/lib/site";

const AGENT_PROMPT = `Adarsh Bhardwaj is a fullstack + AI engineer, marketer and video creator. He builds agent systems for the two places a wrong answer costs you money and health — Paisa (AI CFO, askpaisaai.com) and NutriScan AI (nutritiscan.com) — plus Yetsy Studio, a native video editor (yetsyai.vercel.app), and the open tools underneath them. GitHub: ${site.github} · Email: ${site.email}`;

const BORN = new Date("2007-09-10T12:30:00+05:30");

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

/** Real elapsed time since birth, counted off the calendar anniversary. */
function formatAge(now: Date) {
  let years = now.getFullYear() - BORN.getFullYear();
  const anniversary = new Date(BORN.getTime());
  anniversary.setFullYear(BORN.getFullYear() + years);
  if (anniversary > now) {
    years -= 1;
    anniversary.setFullYear(BORN.getFullYear() + years);
  }

  let ms = now.getTime() - anniversary.getTime();
  const days = Math.floor(ms / 864e5);
  ms -= days * 864e5;
  const h = Math.floor(ms / 36e5);
  ms -= h * 36e5;
  const m = Math.floor(ms / 6e4);
  ms -= m * 6e4;
  const s = Math.floor(ms / 1e3);

  return `up ${years} years, ${days} days, ${pad(h)}:${pad(m)}:${pad(s)} — since 10 Sep 2007, 12:30 IST`;
}

function Uptime() {
  const [label, setLabel] = React.useState<string | null>(null);

  React.useEffect(() => {
    const tick = () => setLabel(formatAge(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <p
      aria-label="Age since birth"
      className="rounded-full border bg-background/60 px-3.5 py-1.5 font-mono text-[11px] tracking-tight text-muted-foreground"
    >
      {label ?? "up 19 years, … days — since 10 Sep 2007, 12:30 IST"}
    </p>
  );
}

function CopyPrompt() {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(AGENT_PROMPT);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable in insecure contexts */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 text-[15px] text-muted-foreground transition-colors hover:text-foreground"
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      <span className="underline decoration-dotted underline-offset-2 hover:decoration-solid">
        {copied ? "Copied to clipboard" : "Copy profile for agents"}
      </span>
    </button>
  );
}

/** Inline link that reveals a preview card on hover, as in the reference. */
function LovedByDevelopers() {
  return (
    <span className="relative inline-block">
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-full left-1/2 mb-4 hidden w-[22rem] -translate-x-1/2 opacity-0 transition-opacity duration-300 group-hover/loved:opacity-100 sm:block"
      >
        <span className="block overflow-hidden rounded-lg border bg-card shadow-lg">
          <span className="flex items-center gap-2 border-b px-3 py-2 text-left">
            <span className="size-2 rounded-full bg-emerald-500" />
            <span className="font-mono text-[11px] text-muted-foreground">
              Adarsh-9182/paisa-core · 237 tests
            </span>
          </span>
          <span className="flex items-end gap-1 px-3 py-4">
            {[28, 41, 34, 55, 48, 67, 59, 78, 71, 90].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-sm bg-foreground/15"
                style={{ height: `${h * 0.6}px` }}
              />
            ))}
          </span>
        </span>
      </span>
      <Link
        href={site.github}
        target="_blank"
        rel="noreferrer"
        className="group/loved underline decoration-dotted underline-offset-2 hover:decoration-solid"
      >
        Shipping in the open.
      </Link>
    </span>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 top-px z-0 bg-hero-wash dark:opacity-60"
      />
      <div className="relative z-10 px-4 py-6 md:px-6 lg:px-12">
        {/* frosted panel floating on the gradient wash */}
        <div className="flex flex-col items-center gap-6 rounded-2xl border bg-background/80 px-4 py-14 text-center backdrop-blur-md md:py-24">
          <Link
            href="/contact"
            className="flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 dark:bg-orange-900/20"
          >
            <span className="text-xs font-medium text-orange-900 dark:text-orange-200">
              Open to
            </span>
            <span className="text-xs font-bold tracking-tight text-orange-900 dark:text-orange-200">
              AI roles &amp; contract
            </span>
          </Link>

          <h1 className="max-w-2xl px-4 text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
            Fullstack + AI engineer
          </h1>

          <p className="max-w-2xl text-balance text-base text-muted-foreground md:text-lg">
            I build agent systems for the two places a wrong answer costs you
            money and health — Paisa, NutriScan AI — plus Yetsy Studio, a
            native video editor, and the open tools underneath them.{" "}
            <LovedByDevelopers />
          </p>

          <Uptime />

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ShimmerButton asChild>
              <Link href="/projects">View selected work</Link>
            </ShimmerButton>
            <Link
              href="/contact"
              // The reference keeps both hero CTAs on fixed surfaces across themes.
              className="inline-flex h-[50px] items-center justify-center rounded-full border border-black/10 bg-white px-6 text-[15px] font-medium text-zinc-900 transition-opacity hover:opacity-90"
            >
              Get in touch
            </Link>
          </div>

          <CopyPrompt />
        </div>
      </div>
    </section>
  );
}
