"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { EASE_EDITORIAL } from "./motion";

export interface MotionProviderProps {
  children: ReactNode;
}

export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
    >
      {children}
    </MotionConfig>
  );
}
