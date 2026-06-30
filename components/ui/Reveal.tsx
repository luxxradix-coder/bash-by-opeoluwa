"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { reveal } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Override the default reveal variant. */
  variants?: Variants;
  /** Delay in seconds before the animation starts. */
  delay?: number;
  /** Render as a different element (default div). */
  as?: "div" | "section" | "li" | "figure";
};

/*
  Scroll-triggered reveal. Animates once when ~20% in view.
  Honours prefers-reduced-motion: when set, content renders
  immediately with no transform.
*/
export function Reveal({
  children,
  className,
  variants = reveal,
  delay = 0,
  as = "div",
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as];

  if (reduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
