"use client";

import { useState } from "react";
import { type CarouselApi } from "@/components/ui/carousel";
import { CardCarousel, mediaSlideSizes } from "@/components/shared/card-carousel";
import {
  Lightbox,
  preloadLightbox,
  ZoomHint,
  type LightboxLabels,
  type LightboxSlide,
} from "@/components/shared/lightbox";
import { SlideImage } from "@/components/shared/slide-image";

export type GallerySlide = LightboxSlide & { counter: string };

export type GalleryLabels = LightboxLabels & {
  /** Pre-formatted per slide ("Enlarge photo: …"). */
  enlarge: string[];
};

/**
 * Projects gallery: coverflow carousel (CardCarousel, media variant). Clicking the centred photo opens
 * it in the lightbox, where you can keep browsing with arrows, swipe or the keyboard; clicking a
 * peeking neighbour brings it to the centre first.
 */
export function Gallery({ slides, labels }: { slides: GallerySlide[]; labels: GalleryLabels }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [api, setApi] = useState<CarouselApi>();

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
            key={slide.image.src}
            type="button"
            onClick={() => {
              if (api && api.selectedScrollSnap() !== i) return api.scrollTo(i);
              setOpenIndex(i);
            }}
            aria-label={labels.enlarge[i]}
            aria-haspopup="dialog"
            onPointerEnter={preloadLightbox}
            onFocus={preloadLightbox}
            className="group/zoom absolute inset-0 block size-full"
          >
            <SlideImage
              src={slide.image}
              alt={slide.alt}
              fill
              placeholder="blur"
              sizes={mediaSlideSizes}
              className="object-cover transition-transform duration-500 group-hover/zoom:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/zoom:scale-100"
            />
            <ZoomHint />
          </button>
        ))}
      </CardCarousel>

      <Lightbox slides={slides} index={openIndex} onClose={() => setOpenIndex(null)} labels={labels} />
    </>
  );
}
