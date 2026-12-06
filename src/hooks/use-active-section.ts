"use client";

import { useEffect, useState } from "react";

/**
 * Id of the section currently crossing a thin line 30% down the viewport,
 * or null (e.g. while the hero is in view). Sections are contiguous, so at
 * most one crosses the line at a time.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const crossing = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) crossing.add(entry.target.id);
          else crossing.delete(entry.target.id);
        }
        setActive(ids.find((id) => crossing.has(id)) ?? null);
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

/**
 * Scroll to an in-page section with the browser's native smooth scroll (instant under
 * prefers-reduced-motion) and record it in the URL without a second jump. Used by every nav
 * link (desktop and mobile menu), so all of them behave the same regardless of distance.
 */
export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "instant" : "smooth", block: "start" });
  // pushState never scrolls (unlike assigning location.hash); Next.js supports native history calls.
  if (location.hash !== `#${id}`) window.history.pushState(null, "", `#${id}`);
  // Move the sequential focus start point to the section, like native anchor navigation does.
  target.focus({ preventScroll: true });
}
