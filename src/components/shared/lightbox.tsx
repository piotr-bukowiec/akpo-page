"use client";

import { Maximize2Icon } from "lucide-react";
import dynamic from "next/dynamic";
import type { StaticImageData } from "next/image";
import { createContext, use, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type LightboxSlide = {
  image: StaticImageData;
  alt: string;
  title: string;
  description?: string;
  /** "Photo 1 / 3"; omitted for a single photo. */
  counter?: string;
};

export type LightboxLabels = {
  region: string;
  previous: string;
  next: string;
  close: string;
};

export type LightboxProps = {
  slides: LightboxSlide[];
  /** Photo to show, or null when closed. */
  index: number | null;
  onClose: () => void;
  labels: LightboxLabels;
};

const loadViewer = () => import("./lightbox-viewer");

/** YARL + caption code is downloaded on demand, not with the page. */
const LightboxViewer = dynamic(loadViewer, { ssr: false });

/** Start downloading the viewer when a trigger is about to be used (hover / keyboard focus / touch). */
export const preloadLightbox = () => void loadViewer();

/**
 * Enlarged photo viewer. Mounted on first open and kept mounted afterwards, so YARL's fade-out
 * runs on close and reopening is instant.
 */
export function Lightbox(props: LightboxProps) {
  const [mounted, setMounted] = useState(false);
  if (props.index !== null && !mounted) setMounted(true);
  return mounted ? <LightboxViewer {...props} /> : null;
}

const OpenLightbox = createContext<((index: number) => void) | null>(null);

/**
 * Lightbox for server-rendered thumbnails: wrap them in LightboxGroup and each image in a
 * LightboxTrigger. Only the open state and the lightbox are client-side; the images stay server-rendered.
 */
export function LightboxGroup({
  slides,
  labels,
  children,
}: {
  slides: LightboxSlide[];
  labels: LightboxLabels;
  children: ReactNode;
}) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <OpenLightbox value={setIndex}>
      {children}
      <Lightbox slides={slides} index={index} onClose={() => setIndex(null)} labels={labels} />
    </OpenLightbox>
  );
}

/** Button around a thumbnail that opens photo `index` of the enclosing LightboxGroup. */
export function LightboxTrigger({
  index,
  label,
  className,
  children,
}: {
  index: number;
  /** "Enlarge photo: …" */
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const open = use(OpenLightbox);
  return (
    <button
      type="button"
      aria-label={label}
      aria-haspopup="dialog"
      onClick={() => open?.(index)}
      onPointerEnter={preloadLightbox}
      onFocus={preloadLightbox}
      className={cn("group/zoom relative block cursor-zoom-in", className)}
    >
      {children}
      <ZoomHint />
    </button>
  );
}

/** Corner "enlarge" icon, shown on hover/keyboard focus of the enclosing group/zoom element. */
export function ZoomHint() {
  return (
    <span
      aria-hidden
      className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-background/85 text-foreground opacity-0 shadow-md backdrop-blur transition-opacity group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100"
    >
      <Maximize2Icon className="size-4" />
    </span>
  );
}
