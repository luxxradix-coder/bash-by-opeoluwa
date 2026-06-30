"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { Media } from "@/components/ui/Media";
import { hero } from "@/content/editorial";
import { EDITORIAL_EASE } from "@/lib/motion";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease: EDITORIAL_EASE } },
};

/*
  Full-bleed editorial hero. Architectural, minimal overlay text.
  A muted autoplay video can replace <Media> later — see the comment
  below for where to drop a <video> element.
*/
export function Hero() {
  const reduceMotion = useReducedMotion();
  const lines = hero.headline.split("\n");

  return (
    <section id="top" className="relative h-[92vh] min-h-[600px] w-full">
      {/* Background image (replace with a muted autoplay <video> for motion).
          Example:
          <video autoPlay muted loop playsInline poster="/images/hero-main.svg"
                 className="absolute inset-0 h-full w-full object-cover">
            <source src="/video/hero.mp4" type="video/mp4" />
          </video>
      */}
      <div className="absolute inset-0">
        <Media
          image={hero.image}
          aspect="hero"
          priority
          sizes="100vw"
          className="h-full"
        />
        {/* Soft gradient scrim for text legibility */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/35 via-ink/5 to-ink/10"
        />
      </div>

      {/* Overlay copy */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <motion.div
          variants={container}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="max-w-2xl text-bone"
        >
          <motion.p variants={item} className="text-eyebrow text-bone/80">
            {hero.eyebrow}
          </motion.p>
          <motion.h1
            variants={item}
            className="font-display mt-5 text-[2.75rem] font-light leading-[1] tracking-[-0.02em] sm:text-5xl lg:text-6xl"
          >
            {lines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-md text-base leading-relaxed text-bone/85">
            {hero.statement}
          </motion.p>
          <motion.div variants={item} className="mt-9">
            <a
              href={hero.ctaHref}
              className="group inline-flex items-center gap-3 border border-bone/40 bg-bone/0 px-7 py-3.5 text-eyebrow text-bone transition-colors duration-300 hover:bg-bone hover:text-ink"
            >
              {hero.ctaLabel}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
