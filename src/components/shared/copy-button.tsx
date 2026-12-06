"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useCopyToClipboard, useMediaQuery, useTimeout } from "usehooks-ts";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const RESET_MS = 1800;

/**
 * Inline "copy to clipboard" button for pointer devices. Place it right after the text it copies,
 * inside a row marked with `group/copy`: it keeps its space but stays invisible (opacity 0) until
 * the row is hovered or has keyboard focus. Not rendered on touch-only devices. After a click the
 * icon turns into a check and the tooltip says "Copied" for ~2 s.
 */
export function CopyButton({ value, className }: { value: string; className?: string }) {
  const t = useTranslations("common.copy");
  // Rendered on the server (space reserved, invisible); removed after hydration on touch-only devices
  const canHover = useMediaQuery("(hover: hover)", { defaultValue: true, initializeWithValue: false });
  const [, copyToClipboard] = useCopyToClipboard();
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  useTimeout(() => setCopied(false), copied ? RESET_MS : null);

  if (!canHover) return null;

  async function copy() {
    if (!(await copyToClipboard(value))) return; // permission denied / insecure context: leave as it was
    setCopied(true);
    setOpen(true); // Radix closes the tooltip on click; reopen it to show "Copied"
  }

  return (
    <>
      {/* disableHoverableContent: close as soon as the pointer leaves, never linger over a hidden button */}
      <Tooltip open={open} onOpenChange={setOpen} disableHoverableContent>
        <TooltipTrigger asChild>
          <button
            type="button"
            onClick={copy}
            aria-label={t("label", { value })}
            className={cn(
              "inline-flex size-7 shrink-0 items-center justify-center rounded-md align-middle text-muted-foreground transition-[opacity,color,background-color] hover:bg-muted hover:text-foreground",
              // Space reserved; shown while the row is hovered or has keyboard focus (not after a mouse
              // click on the link, which would leave a second button visible)
              "opacity-0 group-hover/copy:opacity-100 group-has-focus-visible/copy:opacity-100",
              copied && "text-success hover:text-success",
              className,
            )}
          >
            {copied ? <CheckIcon aria-hidden className="size-4" /> : <CopyIcon aria-hidden className="size-3.5" />}
          </button>
        </TooltipTrigger>
        <TooltipContent side="top">{copied ? t("done") : t("tooltip")}</TooltipContent>
      </Tooltip>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? t("announce", { value }) : ""}
      </span>
    </>
  );
}
