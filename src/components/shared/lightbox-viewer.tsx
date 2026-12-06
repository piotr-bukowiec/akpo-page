"use client";

import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { useResizeObserver } from "usehooks-ts";
import YarlLightbox, {
  useController,
  useLightboxState,
  type ContainerRect,
  type RenderSlideProps,
} from "yet-another-react-lightbox";
import { Button } from "@/components/ui/button";
import { roundControlClass } from "@/components/shared/card-carousel";
import { cn } from "@/lib/utils";

import type { LightboxProps } from "./lightbox";

declare module "yet-another-react-lightbox" {
  interface SlideImage {
    blurDataURL?: string;
    title?: string;
    description?: string;
    counter?: string;
  }
}

/** Outer margin, image–caption gap, caption baseline (title row 28px + 4px + one 20px line), max image width. */
const MARGIN = 16;
const GAP = 12;
const CAPTION_BASELINE = 52;
const MAX_WIDTH = 1120;
/** Controls on the image: inset like the carousel arrows, size of roundControlClass (size-9). */
const INSET = 12;
const BUTTON = 36;

/**
 * Where the 4:3 image sits inside YARL's container: as large as fits (max 1120px wide, 75% of the
 * height, room left for a baseline caption), with image + baseline caption vertically centred. It
 * depends only on the container size – never on the slide – so image, arrows, close button, title and
 * counter never move when switching photos; only the caption below grows or shrinks downward.
 */
function geometry({ width, height }: ContainerRect) {
  const imageWidth = Math.max(
    0,
    Math.min(
      width - 2 * MARGIN,
      MAX_WIDTH,
      height, // a 4:3 image 75% of the height tall is exactly `height` wide
      (height - 2 * MARGIN - GAP - CAPTION_BASELINE) * (4 / 3),
    ),
  );
  const imageHeight = (imageWidth * 3) / 4;
  const top = Math.max(MARGIN, (height - imageHeight - GAP - CAPTION_BASELINE) / 2);
  return { top, left: (width - imageWidth) / 2, width: imageWidth, height: imageHeight };
}

function useImageBox() {
  return geometry(useController().containerRect);
}

/** next/image slide (YARL's Next.js integration pattern). YARL renders only the current slide ± `preload`. */
function LightboxImage({ slide, rect }: RenderSlideProps) {
  const box = geometry(rect);
  return (
    <div
      className="absolute overflow-hidden rounded-lg bg-muted"
      style={{ top: box.top, left: box.left, width: box.width, height: box.height }}
    >
      <Image
        src={slide.src}
        alt={slide.alt ?? ""}
        width={slide.width}
        height={slide.height}
        placeholder={slide.blurDataURL ? "blur" : "empty"}
        blurDataURL={slide.blurDataURL}
        loading="eager"
        draggable={false}
        sizes={`${Math.ceil(box.width)}px`}
        // contain: photos are 4:3 (identical to cover); other ratios are shown whole, never cropped
        className="size-full object-contain"
      />
    </div>
  );
}

function ControlButton({
  label,
  onClick,
  style,
  children,
}: {
  label: string;
  onClick: () => void;
  style: CSSProperties;
  children: ReactNode;
}) {
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label={label}
      onClick={onClick}
      className={cn("absolute -translate-y-1/2", roundControlClass)}
      style={style}
    >
      {children}
    </Button>
  );
}

function PrevButton({ label }: { label: string }) {
  const { prev } = useController();
  const box = useImageBox();
  return (
    <ControlButton label={label} onClick={prev} style={{ top: box.top + box.height / 2, left: box.left + INSET }}>
      <ChevronLeftIcon aria-hidden />
    </ControlButton>
  );
}

function NextButton({ label }: { label: string }) {
  const { next } = useController();
  const box = useImageBox();
  return (
    <ControlButton
      label={label}
      onClick={next}
      style={{ top: box.top + box.height / 2, left: box.left + box.width - INSET - BUTTON }}
    >
      <ChevronRightIcon aria-hidden />
    </ControlButton>
  );
}

function CloseButton({ label }: { label: string }) {
  const { close } = useController();
  const box = useImageBox();
  return (
    <ControlButton
      label={label}
      onClick={close}
      style={{ top: box.top + INSET + BUTTON / 2, left: box.left + box.width - INSET - BUTTON }}
    >
      <XIcon aria-hidden />
    </ControlButton>
  );
}

/**
 * Caption under the image: title + counter on one row, description below. Its top edge is fixed; its
 * height animates (motion) to the new slide's text, capped at the viewport (scrolls as a last resort).
 */
function LightboxCaption() {
  const { currentSlide } = useLightboxState();
  const { containerRect } = useController();
  const box = geometry(containerRect);
  const top = box.top + box.height + GAP;
  const contentRef = useRef<HTMLDivElement>(null);
  const { height } = useResizeObserver({ ref: contentRef as React.RefObject<HTMLElement>, box: "border-box" });
  const reduce = useReducedMotion();
  if (!currentSlide) return null;

  return (
    <m.div
      className="absolute overflow-y-auto overscroll-contain text-sm"
      style={{ top, left: box.left, width: box.width, maxHeight: containerRect.height - top - MARGIN }}
      // Always an explicit height once measured: the wrapper must not follow its content on its own
      // (it would already be at the new size when the observer fires), motion animates it instead.
      initial={false}
      animate={{ height: height ?? "auto" }}
      transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
    >
      <div ref={contentRef} className="px-1">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-heading text-lg leading-7 font-bold">{currentSlide.title}</h2>
          {currentSlide.counter && (
            <span className="shrink-0 whitespace-nowrap text-muted-foreground tabular-nums">
              {currentSlide.counter}
            </span>
          )}
        </div>
        <p className="mt-1 leading-5 text-muted-foreground">{currentSlide.alt}</p>
        {currentSlide.description && <p className="mt-1 leading-5 text-muted-foreground">{currentSlide.description}</p>}
      </div>
    </m.div>
  );
}

/**
 * Enlarged photo viewer (yet-another-react-lightbox): blurred, dimmed backdrop; swipe, arrows and keyboard;
 * neighbouring photos preloaded; caption below the image. `index` is the photo to open, or null when closed.
 */
export default function LightboxViewer({ slides, index, onClose, labels }: LightboxProps) {
  const multiple = slides.length > 1;
  return (
    <YarlLightbox
      open={index !== null}
      index={index ?? 0}
      close={onClose}
      slides={slides.map(({ image, alt, title, description, counter }) => ({
        src: image.src,
        width: image.width,
        height: image.height,
        blurDataURL: image.blurDataURL,
        alt,
        title,
        description,
        counter,
      }))}
      className="akpo-lightbox"
      labels={{ Lightbox: labels.region, Previous: labels.previous, Next: labels.next, Close: labels.close }}
      carousel={{ finite: !multiple, preload: 2, padding: 0 }}
      controller={{ closeOnBackdropClick: true }}
      // Close lives on the image (CloseButton); YARL's toolbar would only hold its own close button
      toolbar={{ buttons: [] }}
      render={{
        slide: (props) => <LightboxImage {...props} />,
        buttonPrev: multiple ? () => <PrevButton label={labels.previous} /> : () => null,
        buttonNext: multiple ? () => <NextButton label={labels.next} /> : () => null,
        controls: () => (
          <>
            <CloseButton label={labels.close} />
            <LightboxCaption />
          </>
        ),
      }}
    />
  );
}
