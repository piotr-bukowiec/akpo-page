"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Children, createContext, use, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

/** Neighbouring cards shrink to MIN_SCALE and fade to MIN_OPACITY. */
const MIN_SCALE = 0.85;
const MIN_OPACITY = 0.5;
/** How fast the effect falls off with distance from the snap point (Embla example: 0.52).
 *  At 1 the direct neighbours rest exactly at MIN_SCALE/MIN_OPACITY, for any slide count. */
const TWEEN_FACTOR_BASE = 1;

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

/** Slides this far from the selected one (each side, wrapping) load eagerly, so swiping never shows a blur. */
const EAGER_NEIGHBOURS = 2;

const SlideLoadingContext = createContext<"eager" | "lazy" | undefined>(undefined);

/**
 * `loading` for an image inside a CardCarousel slide: "eager" for the selected slide, its neighbours and
 * slides in view, "lazy" for the rest; undefined outside a carousel (keep next/image's default).
 */
export function useSlideLoading() {
  return use(SlideLoadingContext);
}

/**
 * Indexes of slides whose images should load now. Starts once the carousel comes within half a viewport
 * of the screen (so below-the-fold carousels don't compete with the hero image, and a hidden carousel –
 * the mobile-only offer carousel on desktop – never loads), then grows on Embla's select/slidesInView
 * events and never shrinks (an image that started loading stays).
 */
function useEagerSlides(api: CarouselApi, nearViewport: boolean) {
  const [eager, setEager] = useState<ReadonlySet<number>>(new Set());

  useEffect(() => {
    if (!api || !nearViewport) return;
    const update = () => {
      const count = api.slideNodes().length;
      const selected = api.selectedScrollSnap();
      const wanted = [...api.slidesInView()];
      for (let d = -EAGER_NEIGHBOURS; d <= EAGER_NEIGHBOURS; d++) wanted.push((selected + d + count) % count);
      setEager((prev) => (wanted.every((i) => prev.has(i)) ? prev : new Set([...prev, ...wanted])));
    };
    // Initial sync in a frame callback (no synchronous setState in the effect body)
    const frame = requestAnimationFrame(update);
    api.on("select", update).on("slidesInView", update).on("reInit", update).on("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      api.off("select", update).off("slidesInView", update).off("reInit", update).off("resize", update);
    };
  }, [api, nearViewport]);

  return eager;
}

/**
 * Coverflow-style tween, adapted from Embla's official "tween scale" example
 * (https://www.embla-carousel.com/examples/predefined/#scale): the centred card is
 * full size, neighbours are scaled down and dimmed in proportion to their distance,
 * updated on every scroll frame.
 */
function useTweenScale(api: CarouselApi, enabled: boolean) {
  const tweenFactor = useRef(0);
  const tweenNodes = useRef<HTMLElement[]>([]);

  const setTweenNodes = useCallback((api: NonNullable<CarouselApi>) => {
    tweenNodes.current = api.slideNodes().map((slide) => slide.firstElementChild as HTMLElement);
  }, []);

  const setTweenFactor = useCallback((api: NonNullable<CarouselApi>) => {
    tweenFactor.current = TWEEN_FACTOR_BASE * api.scrollSnapList().length;
  }, []);

  const tweenScale = useCallback((api: NonNullable<CarouselApi>, eventName?: string) => {
    const engine = api.internalEngine();
    const scrollProgress = api.scrollProgress();
    const slidesInView = api.slidesInView();
    const isScrollEvent = eventName === "scroll";

    api.scrollSnapList().forEach((scrollSnap, snapIndex) => {
      let diffToTarget = scrollSnap - scrollProgress;
      const slidesInSnap = engine.slideRegistry[snapIndex] ?? [];

      slidesInSnap.forEach((slideIndex) => {
        if (isScrollEvent && !slidesInView.includes(slideIndex)) return;

        if (engine.options.loop) {
          engine.slideLooper.loopPoints.forEach((loopItem) => {
            const target = loopItem.target();
            if (slideIndex === loopItem.index && target !== 0) {
              const sign = Math.sign(target);
              if (sign === -1) diffToTarget = scrollSnap - (1 + scrollProgress);
              if (sign === 1) diffToTarget = scrollSnap + (1 - scrollProgress);
            }
          });
        }

        const tween = clamp01(1 - Math.abs(diffToTarget * tweenFactor.current));
        const node = tweenNodes.current[slideIndex];
        if (!node) return;
        node.style.transform = `scale(${MIN_SCALE + (1 - MIN_SCALE) * tween})`;
        node.style.opacity = String(MIN_OPACITY + (1 - MIN_OPACITY) * tween);
        // Shrink away from the centre so neighbours keep peeking in (example uses a centred origin)
        node.style.transformOrigin = diffToTarget > 0 ? "left center" : "right center";
      });
    });
  }, []);

  useEffect(() => {
    if (!api) return;
    if (!enabled) {
      // Reduced motion: plain slide, no tween
      for (const slide of api.slideNodes()) (slide.firstElementChild as HTMLElement | null)?.removeAttribute("style");
      return;
    }

    setTweenNodes(api);
    setTweenFactor(api);
    tweenScale(api);

    api
      .on("reInit", setTweenNodes)
      .on("reInit", setTweenFactor)
      .on("reInit", tweenScale)
      .on("scroll", tweenScale)
      .on("slideFocus", tweenScale);

    return () => {
      api
        .off("reInit", setTweenNodes)
        .off("reInit", setTweenFactor)
        .off("reInit", tweenScale)
        .off("scroll", tweenScale)
        .off("slideFocus", tweenScale);
    };
  }, [api, enabled, setTweenNodes, setTweenFactor, tweenScale]);
}

function CarouselDots() {
  const t = useTranslations("common");
  const { api } = useCarousel();
  const [snaps, setSnaps] = useState<number[]>([]);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const sync = () => {
      setSnaps(api.scrollSnapList());
      setSelected(api.selectedScrollSnap());
    };
    // Initial sync in a frame callback (no synchronous setState in the effect body)
    const frame = requestAnimationFrame(sync);
    api.on("select", sync).on("reInit", sync);
    return () => {
      cancelAnimationFrame(frame);
      api.off("select", sync).off("reInit", sync);
    };
  }, [api]);

  return (
    // One row; with many slides the dots shrink below 24px – the arrows offer the same navigation at full size.
    <div className="mt-5 flex justify-center px-4">
      {snaps.map((_, i) => (
        <button
          key={i}
          type="button"
          aria-label={t("goToSlide", { index: i + 1 })}
          aria-current={i === selected ? "true" : undefined}
          onClick={() => api?.scrollTo(i)}
          // 24px hit area around a small dot
          className="group/dot grid h-6 w-7 min-w-3 shrink place-items-center rounded-full"
        >
          <span
            aria-hidden
            className="h-2 w-2 rounded-full bg-foreground/25 transition-[width,background-color] duration-300 group-aria-[current]/dot:w-4 group-aria-[current]/dot:bg-primary motion-reduce:transition-none"
          />
        </button>
      ))}
    </div>
  );
}

function TweenController() {
  const { api } = useCarousel();
  useTweenScale(api, !useReducedMotion());
  return null;
}

/** Shared look of round overlay controls: carousel arrows and the lightbox close button. */
// dark: overrides the outline button's translucent dark:bg-input/30, which left white icons unreadable on photos
export const roundControlClass =
  "size-9 rounded-full bg-background/90 shadow-md backdrop-blur hover:bg-background dark:bg-background/85 dark:hover:bg-background";

/**
 * Rounded clipping frame for slide content. While a slide or its image is transformed (tween, drag,
 * hover zoom), Chromium and Safari composite it on its own layer, and the border-radius clip of
 * overflow:hidden alone is not applied to that layer, so corners flash square. clip-path clips the
 * frame's whole painted output (composited layers included) with the same radius; isolation keeps
 * the stacking contained. Keep the clip-path radius equal to the frame's rounded-* class.
 */
export const slideFrameClass = "isolate overflow-hidden rounded-xl [clip-path:inset(0_round_var(--radius-xl))]";

const variants = {
  /** Text cards (offer): content decides the height, all slides stretch to the tallest. */
  cards: { slide: "basis-[72%] sm:basis-[60%]", frame: "h-full", arrows: "" },
  /** Image slides (gallery): fixed 4:3 frame, caption below; arrows centred on the image, not the caption. */
  media: {
    slide: "basis-[80%] sm:basis-[68%] lg:basis-[56%]",
    frame: "relative aspect-[4/3] bg-muted",
    arrows: "bottom-9",
  },
} as const;

/** Image `sizes` matching the media variant's slide width (page container max 80rem). */
export const mediaSlideSizes = "(min-width: 1280px) 720px, (min-width: 1024px) 56vw, (min-width: 640px) 68vw, 80vw";

type CardCarouselProps = {
  /** One slide per child. `cards`: the card should fill its height (h-full). `media`: fills the 4:3 frame. */
  children: ReactNode;
  variant?: keyof typeof variants;
  /** media only: caption per slide, rendered below the image (one line, truncated). */
  captions?: ReactNode[];
  /** Accessible name of the carousel region. */
  label: string;
  setApi?: (api: CarouselApi) => void;
  className?: string;
};

/**
 * Swipeable, looping carousel with a coverflow effect (centred slide at full size, neighbours peeking in
 * scaled down and dimmed), side arrows, dot indicators and arrow-key navigation. Bleeds to the screen
 * edges, so place it inside the page's padded container.
 */
export function CardCarousel({ children, variant = "cards", captions, label, setApi, className }: CardCarouselProps) {
  const t = useTranslations("common");
  const items = Children.toArray(children);
  const v = variants[variant];
  const [api, setOwnApi] = useState<CarouselApi>();
  const rootRef = useRef<HTMLDivElement>(null);
  const nearViewport = useInView(rootRef, { once: true, margin: "50% 0px" });
  const eager = useEagerSlides(api, nearViewport);
  const handleApi = useCallback(
    (next: CarouselApi) => {
      setOwnApi(next);
      setApi?.(next);
    },
    [setApi],
  );

  return (
    <Carousel
      ref={rootRef}
      opts={{ loop: true, align: "center" }}
      setApi={handleApi}
      aria-label={label}
      className={cn("-mx-4 sm:-mx-6 lg:-mx-8", className)}
    >
      <TweenController />
      <div className="relative">
        <CarouselContent className="-ml-3">
          {items.map((child, i) => (
            <CarouselItem
              key={i}
              aria-label={t("slideLabel", { index: i + 1, total: items.length })}
              className={cn("pl-3", v.slide)}
            >
              {/* Tween target (scale/opacity), see useTweenScale */}
              <div className="h-full will-change-transform">
                <SlideLoadingContext value={eager.has(i) ? "eager" : "lazy"}>
                  <div className={cn(slideFrameClass, v.frame)}>{child}</div>
                </SlideLoadingContext>
                {variant === "media" && captions?.[i] && (
                  <div className="flex h-9 items-end justify-between gap-3 text-sm">{captions[i]}</div>
                )}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious aria-label={t("carouselPrevious")} className={cn("left-2", roundControlClass, v.arrows)} />
        <CarouselNext aria-label={t("carouselNext")} className={cn("right-2", roundControlClass, v.arrows)} />
      </div>
      <CarouselDots />
    </Carousel>
  );
}
