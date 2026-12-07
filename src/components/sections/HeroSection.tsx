"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Compass, Sparkles } from "lucide-react";
import { useObservatory } from "@/context/ObservatoryContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ButterflyMark, StarFourPoint } from "@/components/ui/ButterflyMark";

export function HeroSection() {
  const { scrollToSection, triggerReaction, reducedMotion } = useObservatory();
  const { hero, identity } = PORTFOLIO_DATA;

  const fadeUp = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="section-hero"
      className="relative min-h-[100svh] flex items-end md:items-center px-5 sm:px-8 lg:px-14 pt-24 pb-12 md:py-28 pointer-events-none"
    >
      {/* Atmospheric subtle left scrim for effortless contrast over 3D world */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--scrim-gradient)" }}
      />

      {/* Parallax editorial watermark */}
      <div
        data-gsap-parallax
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-10 top-1/4 font-display text-[11rem] leading-none italic select-none opacity-[0.035] text-[var(--accent-lavender)]"
      >
        Aetheria
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="pointer-events-auto max-w-xl lg:max-w-[54%] glass-panel md:bg-transparent md:border-0 md:backdrop-blur-none rounded-3xl p-5 sm:p-7 md:p-0">
          {/* Availability Beacon */}
          <motion.div
            {...fadeUp(0.05)}
            className="inline-flex items-center gap-2.5 rounded-full glass-panel px-3.5 py-1.5 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-mint)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-mint)]" />
            </span>
            <span className="font-mono-code text-[11px] tracking-[0.12em] uppercase text-[var(--text-secondary)]">
              {identity.availability}
            </span>
          </motion.div>

          {/* Eyebrow */}
          <motion.div
            {...fadeUp(0.12)}
            className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-[0.22em] text-[var(--accent-lavender)] mb-3"
          >
            <StarFourPoint className="w-3 h-3" />
            <span>{hero.eyebrow}</span>
          </motion.div>

          {/* Sculptural Editorial Display Title */}
          <motion.h1
            {...fadeUp(0.18)}
            className="font-display text-4xl sm:text-6xl lg:text-[4.65rem] font-medium leading-[1.03] tracking-tight text-[var(--text-primary)]"
          >
            {hero.headlineLine1}{" "}
            <span className="italic font-normal text-[var(--accent-lavender)] relative inline-block">
              {hero.headlineItalic}
              <span className="absolute -top-2 -right-5 text-[var(--accent-mint)]">
                <ButterflyMark className="w-5 h-5" />
              </span>
            </span>{" "}
            <span className="block mt-1">{hero.headlineLine2}</span>
          </motion.h1>

          {/* Subcopy */}
          <motion.p
            {...fadeUp(0.28)}
            className="mt-5 text-sm sm:text-base lg:text-lg leading-relaxed text-[var(--text-secondary)] max-w-lg"
          >
            {hero.subcopy}
          </motion.p>

          {/* Interactive Action Controls */}
          <motion.div
            {...fadeUp(0.36)}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => {
                scrollToSection("about");
                triggerReaction("sparkle");
              }}
              className="group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold bg-[var(--accent-lavender)] text-[#0a0816] shadow-[0_10px_32px_var(--glow-lavender)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>{hero.primaryCta}</span>
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                scrollToSection("projects");
                triggerReaction("curious");
              }}
              className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium glass-panel text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[var(--accent-mint)]" />
              <span>{hero.secondaryCta}</span>
            </button>

            <button
              type="button"
              onClick={() => triggerReaction("celebrate")}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--accent-blush)] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Tap Lakshita</span>
            </button>
          </motion.div>

          {/* Subtle role metadata strip */}
          <motion.div
            {...fadeUp(0.45)}
            className="mt-8 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--text-muted)] font-mono-code"
          >
            <span>{identity.role}</span>
            <span className="hidden sm:inline">·</span>
            <span>{identity.location}</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
