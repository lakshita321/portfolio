"use client";

import React from "react";
import { motion } from "framer-motion";
import { useObservatory } from "@/context/ObservatoryContext";
import { SECTION_CHOREOGRAPHY } from "@/data/portfolio";
import { StarFourPoint } from "./ButterflyMark";

export function ScrollConstellationRail() {
  const { activeSection, scrollToSection, characterHovered, triggerReaction, webglSupported } =
    useObservatory();

  const current =
    SECTION_CHOREOGRAPHY.find((s) => s.id === activeSection) || SECTION_CHOREOGRAPHY[0];

  return (
    <>
      {/* Right-side Constellation Navigation Rail (Desktop/Tablet) */}
      <aside
        aria-label="Chapter progress rail"
        className="hidden md:flex fixed right-5 lg:right-7 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 pointer-events-none"
      >
        <div className="pointer-events-auto glass-panel rounded-full py-3.5 px-2.5 flex flex-col items-center gap-2.5">
          {SECTION_CHOREOGRAPHY.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                title={`${sec.index} · ${sec.label}`}
                aria-label={`Jump to ${sec.label}`}
                className="group relative flex items-center justify-center w-6 h-6 cursor-pointer"
              >
                <span className="pointer-events-none absolute right-8 whitespace-nowrap rounded-full glass-panel-strong px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
                  {sec.index} · {sec.label}
                </span>
                {isActive ? (
                  <motion.span
                    layoutId="constellation-star"
                    className="text-[var(--accent-mint)] drop-shadow-[0_0_8px_var(--glow-mint)]"
                  >
                    <StarFourPoint className="w-3.5 h-3.5" />
                  </motion.span>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)]/45 group-hover:bg-[var(--accent-lavender)] transition-colors" />
                )}
              </button>
            );
          })}
        </div>
      </aside>

      {/* Subtle Character Mood & Interaction Pill (bottom-right desktop / hidden on tight mobile overlap) */}
      <div className="hidden sm:flex fixed bottom-5 right-5 lg:right-8 z-30 pointer-events-none">
        <button
          type="button"
          onClick={() => triggerReaction("celebrate")}
          className="pointer-events-auto glass-panel rounded-full px-3.5 py-1.5 flex items-center gap-2 text-[11px] text-[var(--text-secondary)] hover:border-[var(--border-strong)] transition-all cursor-pointer"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-mint)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-mint)]" />
          </span>
          <span className="font-medium">
            {!webglSupported
              ? "Celestial 2D Mode"
              : characterHovered
              ? "Tap to send butterflies ✦"
              : current.moodLabel}
          </span>
        </button>
      </div>
    </>
  );
}
