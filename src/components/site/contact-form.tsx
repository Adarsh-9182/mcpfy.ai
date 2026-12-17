"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const field =
  "h-10 w-full rounded-lg border bg-background/60 px-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/30";

export function ContactForm() {
  const [sent, setSent] = React.useState(false);

  // No backend: the submit opens the visitor's mail app with the message prefilled.
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const company = String(data.get("company") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `Hello Adarsh — ${company || name}`;
    const body = `${message}\n\n— ${name}${company ? ` (${company})` : ""}\n${email}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border bg-card/40 p-10 text-center">
        <span className="grid size-11 place-items-center rounded-full border bg-background">
          <Check className="size-5" />
        </span>
        <p className="mt-4 text-base font-medium">Your email draft is ready</p>
        <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
          If your mail app did not open, write to{" "}
          <a
            href={`mailto:${site.email}`}
            className="underline underline-offset-2 hover:text-foreground"
          >
            {site.email}
          </a>
          .
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setSent(false)}
        >
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-4 rounded-xl border bg-card/40 p-6 sm:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-[13px] font-medium">
            Name
          </label>
          <input id="name" name="name" required className={field} placeholder="Your name" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-[13px] font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className={field}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="company" className="text-[13px] font-medium">
          Company / team
        </label>
        <input id="company" name="company" className={field} placeholder="Optional" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-[13px] font-medium">
          What are you building?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full resize-y rounded-lg border bg-background/60 p-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/30"
          placeholder="Tell me about the role, the project or the agent…"
        />
      </div>

      <Button type="submit" size="lg" className="mt-1">
        Send message
      </Button>
      <p className="text-[12px] text-muted-foreground">
        This opens your email app with the message prefilled — nothing is
        stored on this site.
      </p>
    </form>
  );
}
