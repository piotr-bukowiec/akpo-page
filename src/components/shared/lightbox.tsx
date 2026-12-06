"use client";

import { Maximize2Icon, XIcon } from "lucide-react";
import Image from "next/image";
import { createContext, use, useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { roundControlClass } from "@/components/shared/card-carousel";
import type { ImageMeta } from "@/data/images.generated";
import { cn } from "@/lib/utils";

export type LightboxSlide = ImageMeta & {
  src: string;
  alt: string;
  title: string;
  description?: string;
  /** "Photo 1 of 3"; omitted for a single photo. */
  counter?: string;
};

export type LightboxLabels = {
  region: string;
  previous: string;
  next: string;
  close: string;
};

/**
 * Geometry, in pure CSS (no measuring). The image area is a fixed 4:3 box; its width is limited by
 * the viewport width, by 75dvh of height (leaving room for longer captions) and by the height that
 * is left once a *baseline* caption (title row + one line of description) is accounted for. The
 * dialog hugs the image. The dialog's top edge is placed so that this baseline
 * dialog is vertically centred. Top, left and right are therefore fixed for every photo: a longer
 * description only grows the dialog downward, a shorter one shrinks it from the bottom. max-height
 * keeps it on screen; the caption scrolls internally as a last resort.
 */
const geometry = cn(
  // padding, gap between image and caption, caption baseline (text-lg title row 1.75rem + 0.25rem gap + one text-sm line 1.25rem)
  "[--lb-caption:3.25rem] [--lb-gap:--spacing(3)] [--lb-pad:--spacing(3)] sm:[--lb-pad:--spacing(4)]",
  "[--lb-img-w:min(calc(min(72rem,100vw-2rem)-2*var(--lb-pad)),calc(75dvh*4/3),calc((100dvh-2rem-var(--lb-caption)-var(--lb-gap)-2*var(--lb-pad))*4/3))]",
  "[--lb-base-h:calc(var(--lb-img-w)*3/4+var(--lb-gap)+var(--lb-caption)+2*var(--lb-pad))]",
  "[--lb-top:max(1rem,calc((100dvh-var(--lb-base-h))/2))]",
  // Override shadcn's centring (top-1/2 + -translate-y-1/2), which re-centres on every height change
  "top-(--lb-top) flex w-[calc(var(--lb-img-w)+2*var(--lb-pad))] max-w-none translate-y-0 flex-col gap-(--lb-gap) p-(--lb-pad) sm:max-w-none",
  "max-h-[calc(100dvh-var(--lb-top)-1rem)]",
);

/** Rounded clip that survives the slide transform in Chromium and Safari (see slideFrameClass). */
const imageFrame =
  "relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted [clip-path:inset(0_round_var(--radius-lg))]";

/**
 * Enlarged photo viewer: blurred backdrop, 4:3 image with arrows (swipe, keyboard) and a close
 * button on the image, caption below (title + counter on one row, description underneath).
 * `index` is the photo to open, or null when closed.
 */
export function Lightbox({
  slides,
  index,
  onClose,
  labels,
}: {
  slides: LightboxSlide[];
  index: number | null;
  onClose: () => void;
  labels: LightboxLabels;
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const multiple = slides.length > 1;

  // Opening at a new index: show its caption from the first frame (adjusting state during render)
  const [openedAt, setOpenedAt] = useState(index);
  if (index !== openedAt) {
    setOpenedAt(index);
    if (index !== null) setCurrent(index);
  }

  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap());
    api.on("select", update);
    return () => {
      api.off("select", update);
    };
  }, [api]);

  const active = slides[index === null ? 0 : current];

  return (
    <Dialog
      open={index !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        className={geometry}
        // Focus the carousel itself (no ring, arrow keys work at once) instead of the first button, which
        // would show a focus ring after a mouse click in some browsers. Tab still reaches every control.
        onOpenAutoFocus={(event) => {
          event.preventDefault();
          carouselRef.current?.focus();
        }}
      >
        {index !== null && (
          <Carousel
            ref={carouselRef}
            tabIndex={-1}
            setApi={setApi}
            opts={{ startIndex: index, loop: multiple, watchDrag: multiple }}
            aria-label={labels.region}
            className="mx-auto w-(--lb-img-w) shrink-0 outline-none"
          >
            <CarouselContent>
              {slides.map((slide) => (
                <CarouselItem key={slide.src}>
                  <div className={imageFrame}>
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      placeholder="blur"
                      blurDataURL={slide.blurDataURL}
                      sizes="(min-width: 1200px) 1150px, 100vw"
                      // contain: photos are 4:3 (identical to cover); others are shown whole, never cropped
                      className="object-contain"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {/* Same round style and 0.75rem inset for all three controls */}
            {multiple && (
              <>
                <CarouselPrevious aria-label={labels.previous} className={cn("left-3", roundControlClass)} />
                <CarouselNext aria-label={labels.next} className={cn("right-3", roundControlClass)} />
              </>
            )}
            <DialogClose asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label={labels.close}
                className={cn("absolute top-3 right-3", roundControlClass)}
              >
                <XIcon aria-hidden />
              </Button>
            </DialogClose>
          </Carousel>
        )}
        <div className="mx-auto min-h-0 w-(--lb-img-w) overflow-y-auto px-1 text-sm">
          <div className="flex items-baseline justify-between gap-4">
            <DialogTitle className="font-heading text-lg leading-7 font-bold">{active?.title}</DialogTitle>
            {active?.counter && (
              <span className="shrink-0 whitespace-nowrap text-muted-foreground tabular-nums">{active.counter}</span>
            )}
          </div>
          <DialogDescription className="mt-1 leading-5">{active?.alt}</DialogDescription>
          {active?.description && <p className="mt-1 leading-5 text-muted-foreground">{active.description}</p>}
        </div>
      </DialogContent>
    </Dialog>
  );
}

const OpenLightbox = createContext<((index: number) => void) | null>(null);

/**
 * Lightbox for server-rendered thumbnails: wrap them in LightboxGroup and each image in a
 * LightboxTrigger. Only the state and the dialog are client-side; the images stay server-rendered.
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
