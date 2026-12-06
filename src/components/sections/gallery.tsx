"use client";

import { Maximize2Icon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ImageMeta } from "@/data/images.generated";

export type GallerySlide = ImageMeta & {
  src: string;
  alt: string;
  title: string;
  description?: string;
  /** Position within its project, e.g. "1/3" context for screen readers is given via `counter`. */
  counter: string;
};

export type GalleryLabels = {
  previous: string;
  next: string;
  close: string;
  /** Pre-formatted per slide ("Enlarge photo: …"). */
  enlarge: string[];
};

/**
 * Projects gallery: swipeable carousel (Embla) with arrow buttons on larger
 * screens; clicking a photo opens it enlarged in a dialog, where you can keep
 * browsing with arrows, swipe or the keyboard.
 */
export function Gallery({ slides, labels }: { slides: GallerySlide[]; labels: GalleryLabels }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [dialogApi, setDialogApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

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
      <Carousel opts={{ align: "start", loop: false }} className="w-full">
        <CarouselContent className="-ml-4">
          {slides.map((slide, i) => (
            <CarouselItem key={slide.src} className="basis-[88%] pl-4 sm:basis-1/2 lg:basis-1/3">
              <figure>
                <button
                  type="button"
                  onClick={() => {
                    setCurrent(i);
                    setOpenIndex(i);
                  }}
                  aria-label={labels.enlarge[i]}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-muted"
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={slide.blurDataURL}
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 88vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span
                    aria-hidden
                    className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 no-hover:opacity-100"
                  >
                    <Maximize2Icon className="size-4" />
                  </span>
                </button>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-semibold">{slide.title}</span>
                  <span className="text-muted-foreground tabular-nums">{slide.counter}</span>
                </figcaption>
              </figure>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-6 hidden justify-end gap-2 md:flex">
          <CarouselPrevious aria-label={labels.previous} size="icon" className="static translate-y-0" />
          <CarouselNext aria-label={labels.next} size="icon" className="static translate-y-0" />
        </div>
      </Carousel>

      <Dialog open={openIndex !== null} onOpenChange={(open) => !open && setOpenIndex(null)}>
        <DialogContent
          closeLabel={labels.close}
          className="max-w-[min(72rem,calc(100vw-2rem))] gap-3 p-3 sm:max-w-[min(72rem,calc(100vw-2rem))] sm:p-4"
        >
          {openIndex !== null && (
            <Carousel setApi={setDialogApi} opts={{ startIndex: openIndex, loop: true }}>
              <CarouselContent>
                {slides.map((slide) => (
                  <CarouselItem key={slide.src}>
                    <div className="relative aspect-[4/3] max-h-[75vh] w-full">
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        placeholder="blur"
                        blurDataURL={slide.blurDataURL}
                        sizes="(min-width: 1200px) 1150px, 100vw"
                        className="rounded-lg object-contain"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious aria-label={labels.previous} className="left-3 bg-background/80 backdrop-blur" />
              <CarouselNext aria-label={labels.next} className="right-3 bg-background/80 backdrop-blur" />
            </Carousel>
          )}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1 pr-10">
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
