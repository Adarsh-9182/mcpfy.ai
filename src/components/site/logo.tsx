import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/**
 * Studio mark: a lowercase "a" in a cut-corner tile.
 * The wordmark sets "adarshbhardwaj" tight and "studio" in the serif italic.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex shrink-0 items-center gap-2.5", className)}
      aria-label={`${site.name} home`}
    >
      <svg
        viewBox="0 0 32 32"
        className="size-[30px] shrink-0 text-foreground transition-transform duration-300 ease-out group-hover:-rotate-3"
        aria-hidden="true"
      >
        <path
          d="M9 0h14a9 9 0 0 1 9 9v8.5L22.5 32H9A9 9 0 0 1 0 23V9a9 9 0 0 1 9-9Z"
          className="fill-current"
        />
        <circle
          cx="13.4"
          cy="17"
          r="5.5"
          fill="none"
          className="stroke-background"
          strokeWidth="2.4"
        />
        <path
          d="M18.9 11.3v11.4"
          fill="none"
          className="stroke-background"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="text-[15.5px] font-semibold tracking-[-0.055em]">
          adarshbhardwaj
        </span>
        <span className="mt-[3px] flex items-center gap-1.5">
          <span className="h-px w-3.5 bg-foreground/25" />
          <span className="font-serif text-[12px] italic leading-none text-muted-foreground">
            studio
          </span>
        </span>
      </span>
    </Link>
  );
}
