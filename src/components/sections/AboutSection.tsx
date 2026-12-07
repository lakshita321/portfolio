"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useObservatory } from "@/context/ObservatoryContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ButterflyMark, StarFourPoint } from "@/components/ui/ButterflyMark";

export function AboutSection() {
  const { reducedMotion, triggerReaction } = useObservatory();
  const { about } = PORTFOLIO_DATA;
  const [activeIdx, setActiveIdx] = useState(0);
  const current = about.chapters[activeIdx];

  return (
    <section
      id="section-about"
      className="relative min-h-[100svh] flex items-end md:items-center px-5 sm:px-8 lg:px-14 py-24 md:py-32 pointer-events-none"
    >
      {/* Right-aligned scrim so Lakshita shines cleanly on the left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--scrim-gradient-right)" }}
      />

      <div
        data-gsap-parallax
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute right-12 top-24 font-display text-[9.5rem] italic leading-none select-none opacity-[0.035] text-[var(--accent-mint)]"
      >
        Chrysalis
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto flex justify-end">
        <div className="pointer-events-auto w-full lg:max-w-[55%] space-y-6">
          {/* Header */}
          <div data-gsap-reveal>
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.22em] text-[var(--accent-mint)] mb-2.5">
              <StarFourPoint className="w-3 h-3" />
              <span>{about.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium leading-[1.08] text-[var(--text-primary)]">
              {about.title}
            </h2>
          </div>

          {/* Interactive Story Chapter Switcher */}
          <div data-gsap-reveal className="glass-panel rounded-3xl p-5 sm:p-7 shadow-xl">
            <div
              role="tablist"
              aria-label="About chapters"
              className="flex flex-wrap gap-2 pb-4 border-b border-[var(--border-subtle)]"
            >
              {about.chapters.map((ch, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveIdx(idx);
                      triggerReaction("curious");
                    }}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      isSelected
                        ? "text-[var(--text-primary)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="about-tab-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[var(--accent-mint)]/18 border border-[var(--accent-mint)]/45"
                      />
                    )}
                    <span className="relative z-10">{ch.tab}</span>
                  </button>
                );
              })}
            </div>

            <div className="min-h-[168px] pt-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-4"
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                    {current.heading}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {current.body}
                  </p>
                  <blockquote className="flex items-start gap-3 pt-2 text-xs sm:text-sm italic text-[var(--accent-lavender)]">
                    <Quote className="w-4 h-4 shrink-0 mt-0.5 opacity-80" />
                    <span>{current.quote}</span>
                  </blockquote>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Sculptural Stats Ribbon */}
          <div data-gsap-reveal className="grid grid-cols-3 gap-3">
            {about.stats.map((st, idx) => (
              <div
                key={st.label}
                className="glass-panel rounded-2xl p-4 flex flex-col justify-between group hover:border-[var(--border-strong)] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                    {st.value}
                  </span>
                  {idx === 1 && (
                    <ButterflyMark className="w-4 h-4 text-[var(--accent-blush)] opacity-75 group-hover:scale-110 transition-transform" />
                  )}
                </div>
                <span className="text-[11px] sm:text-xs text-[var(--text-muted)] mt-1 leading-snug">
                  {st.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
