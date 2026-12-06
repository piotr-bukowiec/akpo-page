"use client";

import { ArrowUpIcon } from "lucide-react";
import { AnimatePresence, m, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { roundControlClass } from "@/components/shared/card-carousel";

/** Shown once the page is scrolled this many viewport heights down. */
const SHOW_AFTER_VIEWPORTS = 1.5;
/** Never drawn over these: carousels (their arrows and dots) hide it while they pass underneath. */
const AVOID = '[data-slot="carousel"]';
const GAP = 16;

const overlaps = (a: DOMRect, b: DOMRect) =>
  a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;

/**
 * Floating "back to top" button (bottom-right, safe-area aware). Fades in after ~1.5 viewport heights,
 * fades out near the top and while a carousel is underneath, and rides up on top of the footer instead
 * of covering it. Smooth scroll, instant under prefers-reduced-motion.
 */
export function BackToTop() {
  const t = useTranslations("common");
  const reduce = useReducedMotion();
  const anchorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const lift = useMotionValue(0);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const anchor = anchorRef.current;
    if (!anchor) return;
    // Rest on the footer's top edge once the footer scrolls into view
    const rect = anchor.getBoundingClientRect(); // includes the current lift
    const footerTop = document.querySelector("footer")?.getBoundingClientRect().top ?? Infinity;
    const nextLift = -Math.max(0, rect.bottom - lift.get() - footerTop + GAP);
    // motion applies the new lift on its next frame; test overlaps at the position it is moving to
    const zone = new DOMRect(rect.x, rect.y + nextLift - lift.get(), rect.width, rect.height);
    lift.set(nextLift);
    const blocked = [...document.querySelectorAll(AVOID)].some((el) => overlaps(el.getBoundingClientRect(), zone));
    setVisible(y > window.innerHeight * SHOW_AFTER_VIEWPORTS && !blocked);
  });

  function toTop() {
    window.scrollTo({ top: 0, behavior: reduce ? "instant" : "smooth" });
    // Keyboard users continue from the top of the page (the button itself fades out)
    document.querySelector<HTMLElement>('header a[href="#top"]')?.focus({ preventScroll: true });
  }

  return (
    <m.div
      ref={anchorRef}
      style={{ y: lift }}
      className="pointer-events-none fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 size-10 sm:right-6"
    >
      <AnimatePresence>
        {visible && (
          <m.div
            key="back-to-top"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
            className="pointer-events-auto"
          >
            <Button
              variant="outline"
              size="icon"
              onClick={toTop}
              aria-label={t("backToTop")}
              className={`${roundControlClass} size-10`}
            >
              <ArrowUpIcon aria-hidden className="size-5" />
            </Button>
          </m.div>
        )}
      </AnimatePresence>
    </m.div>
  );
}
