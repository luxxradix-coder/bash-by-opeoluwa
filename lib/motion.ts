import type { Variants } from "motion/react";

/*
  Shared Framer Motion variants — slow, confident, gallery-grade.
  Components pair these with `useReducedMotion()` so motion is
  disabled for users who prefer reduced motion.
*/

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade + gentle rise, used for most scroll reveals. */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

/** Container that staggers its children's reveals. */
export const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  },
};

/** A child item inside a staggered container. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export const EDITORIAL_EASE = EASE;
