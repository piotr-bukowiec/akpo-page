"use client";

import { ExternalLinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/**
 * Disabled, greyed-out CTA shown when the catalogue URL is not configured (NEXT_PUBLIC_STORAGE_URL missing).
 * A disabled button gets no pointer or focus events, so the tooltip trigger is a focusable span around it.
 */
export function CatalogUnavailableButton({ text, tooltip }: { text: string; tooltip: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          tabIndex={0}
          role="link"
          aria-disabled="true"
          aria-label={`${text} – ${tooltip}`}
          className="mt-3 cursor-not-allowed self-start rounded-lg sm:mt-6"
        >
          <Button disabled tabIndex={-1} aria-hidden>
            <ExternalLinkIcon aria-hidden />
            {text}
          </Button>
        </span>
      </TooltipTrigger>
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  );
}
