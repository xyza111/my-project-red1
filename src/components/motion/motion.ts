import type { Transition } from "framer-motion";

/**
 * Shared motion tokens for RED1.
 * Restrained, weighted editorial deceleration — no bouncy gimmicks.
 */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  fast: 0.2,
  base: 0.45,
  slow: 0.72,
} as const;

export const TRANSITION_EDITORIAL: Transition = {
  duration: DURATION.slow,
  ease: EASE_EDITORIAL,
};

export const TRANSITION_UI: Transition = {
  duration: DURATION.fast,
  ease: EASE_EDITORIAL,
};
