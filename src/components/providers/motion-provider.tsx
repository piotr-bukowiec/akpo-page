"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

/**
 * motion with the small `domAnimation` feature set (animations + exit, no layout/drag), downloaded after
 * the page instead of with it: components use `m.*` (enforced by `strict`), which render immediately
 * and start animating once the features have arrived. reducedMotion="user" turns transform animations
 * off for users who ask for reduced motion; components with non-transform animations (height, opacity)
 * check useReducedMotion() themselves.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
