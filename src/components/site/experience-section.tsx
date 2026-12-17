import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FrameSection } from "./frame";
import { Reveal } from "./reveal";
import {
  backgroundGroups,
  experienceRoles,
  foundingRoles,
  type ExperienceEntry,
} from "@/lib/experience";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-md border bg-background/60 px-2 py-0.5 font-mono text-[10px] lowercase tracking-wide text-muted-foreground">
      {children}
    </span>
  );
}

function EntryLinks({ links }: { links?: ExperienceEntry["links"] }) {
  if (!links || links.length === 0) return null;
  return (
    <div className="mt-5 flex flex-wrap gap-2 border-t pt-4">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 rounded-md border bg-background/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          {l.label} <ArrowUpRight className="size-3" />
        </Link>
      ))}
    </div>
  );
}

/** git-log style timeline of roles, open to the full portfolio copy. */
export function ExperienceTimeline() {
  return (
    <div className="overflow-hidden rounded-xl border bg-card/40">
      {experienceRoles.map((role, i) => (
        <Reveal key={`${role.role}-${role.company ?? "open-source"}`} delay={i * 0.04}>
          <article className="grid gap-4 border-b p-6 last:border-b-0 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.5fr)] md:gap-10 md:p-8">
            <div>
              <h3 className="text-[17px] font-medium leading-snug">
                {role.role}
                {role.company && (
                  <span className="text-muted-foreground"> @ {role.company}</span>
                )}
              </h3>
              <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                {role.period}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {role.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
            <div className="space-y-3 text-[14px] leading-relaxed text-muted-foreground">
              {role.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function FoundingCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {foundingRoles.map((role, i) => (
        <Reveal key={role.company} delay={i * 0.06}>
          <article className="flex h-full flex-col rounded-xl border bg-card/40 p-6 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[17px] font-medium leading-snug">
                {role.role}
                <span className="text-muted-foreground"> @ {role.company}</span>
              </h3>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                {role.period}
              </span>
            </div>
            <div className="mt-4 flex-1 space-y-3 text-[14px] leading-relaxed text-muted-foreground">
              {role.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5 border-t pt-4">
              {role.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            <EntryLinks links={role.links} />
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function BackgroundGrid() {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {backgroundGroups.map((group, i) => (
        <Reveal key={group.label} delay={(i % 3) * 0.05}>
          <div className="h-full rounded-xl border bg-card/40 p-5">
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              {group.label}
            </dt>
            <dd className="mt-2.5 space-y-2 text-[13.5px] leading-relaxed text-muted-foreground">
              {group.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {group.links && group.links.length > 0 && (
                <p className="flex flex-wrap gap-3 pt-1">
                  {group.links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-foreground underline decoration-border underline-offset-2 transition-colors hover:decoration-foreground"
                    >
                      {l.label} <ArrowUpRight className="size-3" />
                    </Link>
                  ))}
                </p>
              )}
            </dd>
          </div>
        </Reveal>
      ))}
    </dl>
  );
}

/** Home-page section: Experience, Founding and Background in one place. */
export function HomeExperience() {
  return (
    <FrameSection>
      <div className="py-16 md:py-24">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-medium tracking-tight md:text-4xl lg:text-5xl">
            Experience &amp; <span className="font-serif font-normal italic">founding</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-center text-base text-muted-foreground md:text-lg">
            Roles across AI engineering, agent workflows and growth — plus
            Yetsy Studio, NutriScan AI and Paisa, the products I am building
            from zero.
          </p>
        </Reveal>

        <div className="mt-12">
          <ExperienceTimeline />
        </div>

        <Reveal>
          <h3 className="mt-20 text-center text-2xl font-medium tracking-tight md:text-3xl">
            Founding
          </h3>
        </Reveal>
        <div className="mt-8">
          <FoundingCards />
        </div>

        <Reveal>
          <h3 className="mt-20 text-center text-2xl font-medium tracking-tight md:text-3xl">
            Background
          </h3>
        </Reveal>
        <div className="mt-8">
          <BackgroundGrid />
        </div>
      </div>
    </FrameSection>
  );
}
