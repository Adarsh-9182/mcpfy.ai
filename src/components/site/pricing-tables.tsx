import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { stackGroups, toolkit } from "@/lib/plans";

export function PricingTables() {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        <div className="mt-0 grid gap-4 lg:grid-cols-4">
          {stackGroups.map((group) => (
            <div
              key={group.name}
              className={cn(
                "flex flex-col rounded-xl border bg-card/40 p-6",
                group.featured && "border-foreground/25 bg-card shadow-[var(--drop)]",
              )}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">{group.name}</h2>
                {group.featured && (
                  <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-medium text-primary-foreground">
                    Most used
                  </span>
                )}
              </div>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-4xl font-semibold tracking-tight tabular-nums">
                  {group.headline}
                </span>
                <span className="text-sm text-muted-foreground">{group.caption}</span>
              </div>
              <p className="mt-2 text-[13px] text-muted-foreground">
                {group.summary}
              </p>
              <p className="mt-1 text-[13px] font-medium text-foreground">
                {group.focus}
              </p>
              {/* Two lines of 13px/leading-relaxed measure 42.25px; reserve 44px so
                  every card's CTA lands on the same baseline. */}
              <p className="mt-3 min-h-11 text-[13px] leading-relaxed text-muted-foreground">
                {group.blurb}
              </p>

              <Button
                asChild
                className="mt-6 w-full"
                variant={group.featured ? "default" : "outline"}
              >
                <Link href={group.href}>{group.cta}</Link>
              </Button>

              <ul className="mt-7 space-y-3 border-t pt-6">
                {group.items.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[13px]">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl border bg-card/40 p-6">
          <h2 className="text-base font-semibold">Also in the toolkit</h2>
          <p className="mt-1.5 text-[13px] text-muted-foreground">
            The rest of the stack, grouped by the layer it sits in.
          </p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {toolkit.map((m) => (
              <div key={m.label} className="rounded-lg border bg-background/60 p-4">
                <dt className="text-[13px] text-muted-foreground">{m.label}</dt>
                <dd className="mt-1.5 text-[13px] leading-relaxed text-foreground">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
