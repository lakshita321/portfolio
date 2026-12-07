"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MapPin } from "lucide-react";
import { useObservatory } from "@/context/ObservatoryContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { StarFourPoint } from "@/components/ui/ButterflyMark";

export function ExperienceSection() {
  const { reducedMotion, triggerReaction } = useObservatory();
  const { experience } = PORTFOLIO_DATA;
  const [expandedId, setExpandedId] = useState<string>(experience.items[0].id);

  return (
    <section
      id="section-experience"
      className="relative min-h-[100svh] flex items-end md:items-center px-5 sm:px-8 lg:px-14 py-24 md:py-32 pointer-events-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--scrim-gradient-right)" }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex justify-end">
        <div className="pointer-events-auto w-full lg:max-w-[56%] space-y-6">
          <div data-gsap-reveal>
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.22em] text-[var(--accent-mint)] mb-2.5">
              <StarFourPoint className="w-3 h-3" />
              <span>{experience.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
              {experience.title}
            </h2>
          </div>

          {/* Vertical Celestial Astrolabe Timeline Spine */}
          <div data-gsap-reveal className="relative pl-6 sm:pl-8 space-y-4">
            {/* Scroll-scrubbed filament line */}
            <div
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-3 bottom-3 w-px bg-[var(--border-subtle)]"
            />
            <div
              id="experience-spine-line"
              aria-hidden="true"
              className="absolute left-2 sm:left-3 top-3 bottom-3 w-0.5 bg-gradient-to-b from-[var(--accent-lavender)] via-[var(--accent-mint)] to-[var(--accent-blush)]"
            />

            {experience.items.map((item) => {
              const isOpen = expandedId === item.id;
              const dotColor =
                item.accent === "lavender"
                  ? "bg-[var(--accent-lavender)]"
                  : item.accent === "mint"
                  ? "bg-[var(--accent-mint)]"
                  : "bg-[var(--accent-blush)]";

              return (
                <div key={item.id} className="relative">
                  {/* Astrolabe milestone star node */}
                  <span
                    className={`absolute -left-[21px] sm:-left-[25px] top-6 h-3 w-3 rounded-full ring-4 ring-[var(--bg-canvas)] ${dotColor} transition-transform ${
                      isOpen ? "scale-125" : ""
                    }`}
                  />

                  <div
                    className={`glass-panel rounded-3xl transition-all ${
                      isOpen ? "border-[var(--border-strong)] shadow-xl" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setExpandedId(isOpen ? "" : item.id);
                        triggerReaction("curious");
                      }}
                      aria-expanded={isOpen}
                      className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-code text-[11px] text-[var(--text-muted)]">
                          <span className="text-[var(--accent-lavender)]">{item.period}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {item.location}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                          {item.role}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-[var(--accent-mint)]">
                          {item.organization}
                        </p>
                      </div>

                      <span
                        className={`mt-1 rounded-full p-2 border border-[var(--border-subtle)] text-[var(--text-muted)] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[var(--text-primary)]" : ""
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-6 pt-1 space-y-4 border-t border-[var(--border-subtle)]">
                            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] pt-3">
                              {item.summary}
                            </p>
                            <ul className="space-y-2">
                              {item.highlights.map((hl, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                                >
                                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-mint)] shrink-0" />
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {item.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full px-3 py-1 text-[11px] font-mono-code border border-[var(--border-subtle)] text-[var(--text-muted)]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
