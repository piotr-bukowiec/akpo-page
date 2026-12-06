import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type SectionProps = ComponentProps<"section"> & {
  /** Anchor id used by the navigation. */
  id: string;
  tone?: "default" | "muted";
  /** id of the heading that labels this landmark. */
  labelledBy?: string;
};

export function Section({ id, tone = "default", labelledBy, className, children, ...props }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      // Focus target after in-page navigation (no visible ring on a whole section)
      tabIndex={-1}
      className={cn("py-16 outline-none sm:py-20 lg:py-24", tone === "muted" && "bg-surface", className)}
      {...props}
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
