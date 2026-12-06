"use client";

import { Maximize2Icon, XIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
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
import { CardCarousel, mediaSlideSizes, roundControlClass } from "@/components/shared/card-carousel";
import type { ImageMeta } from "@/data/images.generated";
import { cn } from "@/lib/utils";

export type GallerySlide = ImageMeta & {
  src: string;
  alt: string;
  title: string;
  description?: string;
  /** Position within its project, e.g. "Photo 1 of 3". */
  counter: string;
};

export type GalleryLabels = {
  region: string;
  previous: string;
  next: string;
  close: string;
  /** Pre-formatted per slide ("Enlarge photo: …"). */
  enlarge: string[];
};

/** Lightbox image area: 4:3 like the photos, never taller than 75vh, so the controls sit on the image. */
const lightboxFrame = "mx-auto w-full max-w-[calc(75dvh*4/3)]";

/**
 * Projects gallery: coverflow carousel (CardCarousel, media variant). Clicking the centred photo opens
 * it enlarged in a dialog, where you can keep browsing with arrows, swipe or the keyboard; clicking a
 * peeking neighbour brings it to the centre first.
 */
export function Gallery({ slides, labels }: { slides: GallerySlide[]; labels: GalleryLabels }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [dialogApi, setDialogApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const lightboxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dialogApi) return;
    const update = () => setCurrent(dialogApi.selectedScrollSnap());
    dialogApi.on("select", update);
    return () => {
      dialogApi.off("select", update);
    };
  }, [dialogApi]);

  const active = slides[openIndex === null ? 0 : current];

  return (
    <>
      <CardCarousel
        variant="media"
        label={labels.region}
        setApi={setApi}
        captions={slides.map((slide) => (
          <>
            <span className="truncate font-semibold">{slide.title}</span>
            <span className="shrink-0 text-muted-foreground tabular-nums">{slide.counter}</span>
          </>
        ))}
      >
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => {
              if (api && api.selectedScrollSnap() !== i) return api.scrollTo(i);
              setCurrent(i);
              setOpenIndex(i);
            }}
            aria-label={labels.enlarge[i]}
            className="group absolute inset-0 block size-full"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              placeholder="blur"
              blurDataURL={slide.blurDataURL}
              sizes={mediaSlideSizes}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span
              aria-hidden
              className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              <Maximize2Icon className="size-4" />
            </span>
          </button>
        ))}
      </CardCarousel>

      <Dialog open={openIndex !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <DialogContent
          className="max-w-[min(72rem,calc(100vw-2rem))] gap-3 p-3 sm:max-w-[min(72rem,calc(100vw-2rem))] sm:p-4"
          // Focus the carousel itself (no ring, arrow keys work at once) instead of the first button, which
          // would show a focus ring after a mouse click in some browsers. Tab still reaches every control.
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            lightboxRef.current?.focus();
          }}
        >
          {openIndex !== null && (
            <Carousel
              ref={lightboxRef}
              tabIndex={-1}
              setApi={setDialogApi}
              opts={{ startIndex: openIndex, loop: true }}
              aria-label={labels.region}
              className={cn(lightboxFrame, "outline-none")}
            >
              <CarouselContent>
                {slides.map((slide) => (
                  <CarouselItem key={slide.src}>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted">
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        placeholder="blur"
                        blurDataURL={slide.blurDataURL}
                        sizes="(min-width: 1200px) 1150px, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {/* Same round style and 0.75rem inset for all three controls */}
              <CarouselPrevious aria-label={labels.previous} className={cn("left-3", roundControlClass)} />
              <CarouselNext aria-label={labels.next} className={cn("right-3", roundControlClass)} />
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
          <div className={cn(lightboxFrame, "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1")}>
            <DialogTitle className="font-heading text-lg font-bold">{active?.title}</DialogTitle>
            <DialogDescription className="w-full text-sm sm:w-auto">
              {active?.alt} <span className="tabular-nums">· {active?.counter}</span>
            </DialogDescription>
            {active?.description && <p className="w-full text-sm text-muted-foreground">{active.description}</p>}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
