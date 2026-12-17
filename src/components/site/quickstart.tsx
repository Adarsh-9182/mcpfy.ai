import { FrameSection } from "./frame";
import { Reveal } from "./reveal";
import { quickstart, alternatives } from "@/lib/content";

export function Quickstart() {
  return (
    <FrameSection>
      <div className="py-10 sm:py-16 md:py-24">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center text-2xl font-medium sm:text-3xl tracking-tight md:text-4xl lg:text-5xl">
            What we build
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-balance text-center text-sm sm:mt-4 sm:text-base text-muted-foreground md:text-lg">
            Project work for teams that need to build a product or add AI to an existing workflow.
          </p>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 lg:grid-cols-2">
          {quickstart.map((track, i) => (
            <Reveal key={track.lang} delay={i * 0.08} className="min-w-0">
              <div className="h-full rounded-xl border bg-card/40 p-4 sm:p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {track.lang}
                </h3>
                <ol className="mt-3 divide-y divide-border/60 sm:mt-6 sm:space-y-5 sm:divide-y-0">
                  {track.steps.map((step, si) => (
                    <li key={step.cmd} className="py-2.5 first:pt-0 last:pb-0 sm:py-0">
                      <div className="flex items-baseline gap-2 sm:gap-2.5">
                        <span className="hidden shrink-0 font-mono text-[11px] text-muted-foreground sm:inline" aria-hidden="true">
                          0{si + 1}
                        </span>
                        <span className="text-[14px] font-medium">
                          {step.label}
                        </span>
                      </div>
                      <p className="mt-1 wrap-anywhere text-[13px] leading-relaxed text-muted-foreground sm:mt-2 sm:rounded-lg sm:border sm:bg-background/60 sm:px-4 sm:py-3 sm:font-mono sm:text-foreground">
                        {step.cmd}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </FrameSection>
  );
}

/** The case for how I work, grouped by what the work is doing. */
export function Alternatives() {
  return (
    <FrameSection>
      <div className="py-16 md:py-24">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-center text-3xl font-medium tracking-tight md:text-4xl">
            How we work
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
          {alternatives.map((group, i) => (
            <Reveal key={group.name} delay={i * 0.08}>
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {group.name}
                </h3>
                <ul className="mt-6 space-y-4 border-t border-border/60 pt-6">
                  {group.points.map((point) => (
                    <li
                      key={point}
                      className="text-[15px] leading-relaxed text-muted-foreground"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </FrameSection>
  );
}
