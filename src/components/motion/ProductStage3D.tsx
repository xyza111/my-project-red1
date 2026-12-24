"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

export interface ProductStage3DProps {
  children: ReactNode;
  /** Maximum rotation angle in degrees (restrained for luxury feel). */
  maxTilt?: number;
  className?: string;
}

const SPRING_CONFIG = { stiffness: 180, damping: 24, mass: 0.6 };

/**
 * Tasteful 3D-inspired gallery pedestal using GPU-only CSS perspective transforms.
 * No WebGL overhead; automatically degrades to a static presentation when reduced
 * motion is preferred or on non-hover touch pointers.
 */
export function ProductStage3D({
  children,
  maxTilt = 5,
  className,
}: ProductStage3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, SPRING_CONFIG);
  const smoothY = useSpring(pointerY, SPRING_CONFIG);

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt]);

  const shadowX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const shadowY = useTransform(smoothY, [-0.5, 0.5], [10, -6]);

  const sheenX = useTransform(smoothX, [-0.5, 0.5], [20, 80]);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], [20, 80]);
  const sheenBg = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.42), transparent 58%)`;

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType === "touch") return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative flex items-center justify-center [perspective:1200px]",
        className
      )}
    >
      {/* Grounded ambient contact shadow decoupled slightly from object tilt */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: shadowX, y: shadowY }}
        className="pointer-events-none absolute bottom-6 h-10 w-[56%] rounded-full bg-ink/12 blur-2xl"
      />

      {/* Tilting editorial stage frame */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="relative w-full will-change-transform"
      >
        {children}

        {/* Subtle gallery specular highlight */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBg }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-35 mix-blend-soft-light"
          />
        )}
      </motion.div>
    </div>
  );
}
