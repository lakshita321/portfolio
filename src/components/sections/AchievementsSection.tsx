"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, Mic } from "lucide-react";
import { useObservatory } from "@/context/ObservatoryContext";
import { AchievementItem, PORTFOLIO_DATA } from "@/data/portfolio";
import { StarFourPoint } from "@/components/ui/ButterflyMark";

type AchFilter = "All" | AchievementItem["category"];

const FILTERS: AchFilter[] = [
  "All",
  "Hackathons & Awards",
  "Open Source & Research",
  "Speaking & Leadership",
];

function getCategoryIcon(cat: AchievementItem["category"]) {
  switch (cat) {
    case "Hackathons & Awards":
      return <Award className="w-4 h-4 text-[var(--accent-lavender)]" />;
    case "Open Source & Research":
      return <BookOpen className="w-4 h-4 text-[var(--accent-mint)]" />;
    case "Speaking & Leadership":
      return <Mic className="w-4 h-4 text-[var(--accent-blush)]" />;
  }
}

export function AchievementsSection() {
  const { triggerReaction, reducedMotion } = useObservatory();
  const { achievements } = PORTFOLIO_DATA;
  const [filter, setFilter] = useState<AchFilter>("All");
  const [selectedId, setSelectedId] = useState<string>(achievements.items[0].id);

  const visibleItems =
    filter === "All"
      ? achievements.items
      : achievements.items.filter((a) => a.category === filter);

  return (
    <section
      id="section-achievements"
      className="relative min-h-[100svh] flex items-end md:items-center px-5 sm:px-8 lg:px-14 py-24 md:py-32 pointer-events-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--scrim-gradient-right)" }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex justify-end">
        <div className="pointer-events-auto w-full lg:max-w-[58%] space-y-6">
          <div data-gsap-reveal>
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.22em] text-[var(--accent-mint)] mb-2.5">
              <StarFourPoint className="w-3 h-3" />
              <span>{achievements.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
              {achievements.title}
            </h2>
          </div>

          {/* Filter Pills */}
          <div data-gsap-reveal className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    triggerReaction("sparkle");
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? "bg-[var(--accent-lavender)] text-[#090814] font-semibold shadow-[0_6px_20px_var(--glow-lavender)]"
                      : "glass-panel text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Staggered Crystalline Prism Gallery */}
          <div data-gsap-reveal className="grid sm:grid-cols-2 gap-3.5">
            {visibleItems.map((item, idx) => {
              const isHighlighted = selectedId === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  layout={!reducedMotion}
                  onClick={() => {
                    setSelectedId(item.id);
                    triggerReaction("celebrate");
                  }}
                  whileHover={reducedMotion ? undefined : { y: -3 }}
                  className={`glass-panel text-left rounded-3xl p-5 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    idx % 2 === 1 ? "sm:translate-y-2" : ""
                  } ${
                    isHighlighted
                      ? "border-[var(--border-strong)] shadow-[0_14px_34px_var(--glow-lavender)]"
                      : "hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--bg-canvas)]/55 border border-[var(--border-subtle)]">
                        {getCategoryIcon(item.category)}
                      </span>
                      <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                        {item.year}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-medium leading-snug text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-[var(--accent-mint)]">
                      {item.issuer} · {item.metric}
                    </p>
                  </div>

                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.story}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
