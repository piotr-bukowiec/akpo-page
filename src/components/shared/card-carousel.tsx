"use client";

import { useTranslations } from "next-intl";
import { Children, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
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

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
function subscribeReducedMotion(onChange: () => void) {
  const mql = window.matchMedia(reducedMotionQuery);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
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
    <div className="mt-5 flex justify-center gap-1">
      {snaps.map((_, i) => (
        <button
          key={i}
          type="button"
          aria-label={t("goToSlide", { index: i + 1 })}
          aria-current={i === selected ? "true" : undefined}
          onClick={() => api?.scrollTo(i)}
          // 24px hit area around a small dot
          className="group/dot grid size-6 place-items-center rounded-full"
        >
          <span
            aria-hidden
            className="h-2 w-2 rounded-full bg-foreground/25 transition-[width,background-color] duration-300 group-aria-[current]/dot:w-5 group-aria-[current]/dot:bg-primary motion-reduce:transition-none dark:group-aria-[current]/dot:bg-gold"
          />
        </button>
      ))}
    </div>
  );
}

function TweenController() {
  const { api } = useCarousel();
  useTweenScale(api, !usePrefersReducedMotion());
  return null;
}

type CardCarouselProps = {
  /** One card per child; cards should fill their height (h-full) so all slides match. */
  children: ReactNode;
  /** Accessible name of the carousel region. */
  label: string;
  className?: string;
};

/**
 * Swipeable, looping card carousel with a coverflow effect (centred card at full size,
 * neighbours peeking in scaled down and dimmed), side arrows, dot indicators and arrow-key
 * navigation. Bleeds to the screen edges, so place it inside the page's padded container.
 */
export function CardCarousel({ children, label, className }: CardCarouselProps) {
  const t = useTranslations("common");
  const items = Children.toArray(children);

  return (
    <Carousel opts={{ loop: true, align: "center" }} aria-label={label} className={cn("-mx-4 sm:-mx-6", className)}>
      <TweenController />
      <div className="relative">
        <CarouselContent className="-ml-3">
          {items.map((child, i) => (
            <CarouselItem
              key={i}
              aria-label={t("slideLabel", { index: i + 1, total: items.length })}
              className="basis-[72%] pl-3 sm:basis-[60%]"
            >
              <div className="h-full will-change-transform">{child}</div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious
          aria-label={t("carouselPrevious")}
          size="icon"
          className="left-2 bg-background/90 shadow-md backdrop-blur"
        />
        <CarouselNext
          aria-label={t("carouselNext")}
          size="icon"
          className="right-2 bg-background/90 shadow-md backdrop-blur"
        />
      </div>
      <CarouselDots />
    </Carousel>
  );
}
