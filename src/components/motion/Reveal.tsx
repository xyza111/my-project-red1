"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { DURATION, EASE_EDITORIAL } from "./motion";

export interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  immediate?: boolean;
}

/**
 * Subtle vertical reveal primitive for editorial headings, cards, and media.
 * Uses GPU-composited properties only (opacity + transform).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  duration = DURATION.slow,
  immediate = false,
}: RevealProps) {
  const hidden = { opacity: 0, y };
  const visible = { opacity: 1, y: 0 };

  if (immediate) {
    return (
      <motion.div
        className={className}
        initial={hidden}
        animate={visible}
        transition={{ duration, delay, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={visible}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: EASE_EDITORIAL }}
    >
      {children}
    </motion.div>
  );
}
