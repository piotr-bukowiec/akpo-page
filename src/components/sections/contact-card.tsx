import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import type { CountryCode } from "@/config/company";
import { cn } from "@/lib/utils";

type ContactCardProps = {
  title: ReactNode;
  description?: string;
  icon: LucideIcon;
  highlighted?: boolean;
  highlightLabel?: string;
  /** Country tiles reveal the country's flag in the background. */
  country?: CountryCode;
  className?: string;
  children: ReactNode;
};

export function ContactCard({
  title,
  description,
  icon: Icon,
  highlighted,
  highlightLabel,
  country,
  className,
  children,
}: ContactCardProps) {
  return (
    <article
      className={cn(
        "group relative isolate h-full overflow-hidden rounded-xl border bg-card p-6 transition-shadow hover:shadow-md",
        highlighted && "border-primary/50 bg-primary/[0.04] ring-1 ring-primary/30 dark:bg-primary/[0.07]",
        className,
      )}
    >
      {country && (
        <span
          aria-hidden
          style={{ backgroundImage: `url(/flags/${country}.svg)` }}
          className={cn(
            // Flag colours as a soft gradient rising from the bottom across the whole card: the flag is
            // stretched to the card and blurred (no hard stripe edge, e.g. Poland's white/red split
            // mid-card), scaled up so the blurred edges stay outside, and faded out towards the top.
            "pointer-events-none absolute inset-0 -z-10 scale-125 [mask-image:linear-gradient(to_top,black,transparent)] bg-size-[100%_100%] opacity-0 blur-2xl",
            "translate-y-3 transition-[opacity,translate] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:transition-none",
            "group-focus-within:translate-y-0 group-focus-within:opacity-[0.16] can-hover:group-hover:translate-y-0 can-hover:group-hover:opacity-[0.16]",
            // Dark cards swallow the colours: stronger there (the mask keeps the text area light)
            "dark:group-focus-within:opacity-[0.28] dark:can-hover:group-hover:opacity-[0.28]",
            // Touch devices have no hover: show it subtly on the highlighted tile only.
            highlighted && "no-hover:translate-y-0 no-hover:opacity-[0.12] dark:no-hover:opacity-[0.24]",
          )}
        />
      )}
      <div className="mb-4 flex items-start justify-between gap-3">
        <span
          className={cn(
            "inline-flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary",
            highlighted && "bg-primary text-primary-foreground",
          )}
        >
          <Icon aria-hidden className="size-5" />
        </span>
        {/* h-auto: the default h-5 is 2px shorter than border + padding + line, so overflow-hidden clipped the text */}
        {highlighted && highlightLabel && <Badge className="h-auto">{highlightLabel}</Badge>}
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      <div className="mt-4">{children}</div>
    </article>
  );
}
