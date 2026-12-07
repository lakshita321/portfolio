"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Layers, Sparkles, Terminal } from "lucide-react";
import { useObservatory } from "@/context/ObservatoryContext";
import { PORTFOLIO_DATA, SkillCategoryId } from "@/data/portfolio";
import { StarFourPoint } from "@/components/ui/ButterflyMark";

const CATEGORY_ICON: Record<Exclude<SkillCategoryId, "all">, React.ReactNode> = {
  "creative-3d": <Sparkles className="w-3.5 h-3.5" />,
  frontend: <Layers className="w-3.5 h-3.5" />,
  ai: <Cpu className="w-3.5 h-3.5" />,
  systems: <Terminal className="w-3.5 h-3.5" />,
};

export function SkillsSection() {
  const {
    activeSkillCategory,
    setActiveSkillCategory,
    hoveredSkillId,
    setHoveredSkillId,
    triggerReaction,
  } = useObservatory();

  const { skills } = PORTFOLIO_DATA;

  const visibleNodes =
    activeSkillCategory === "all"
      ? skills.nodes
      : skills.nodes.filter((n) => n.category === activeSkillCategory);

  const inspectedSkill =
    skills.nodes.find((n) => n.id === hoveredSkillId) || visibleNodes[0];

  return (
    <section
      id="section-skills"
      className="relative min-h-[100svh] flex items-end md:items-center px-5 sm:px-8 lg:px-14 py-24 md:py-32 pointer-events-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--scrim-gradient)" }}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="pointer-events-auto w-full lg:max-w-[57%] space-y-6">
          {/* Title */}
          <div data-gsap-reveal>
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.22em] text-[var(--accent-lavender)] mb-2.5">
              <StarFourPoint className="w-3 h-3" />
              <span>{skills.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
              {skills.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[var(--text-secondary)] max-w-xl">
              {skills.subtitle}
            </p>
          </div>

          {/* Interactive Discipline Lenses (syncs directly with 3D orbital rings!) */}
          <div data-gsap-reveal className="flex flex-wrap gap-2">
            {skills.categories.map((cat) => {
              const isActive = activeSkillCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveSkillCategory(cat.id);
                    triggerReaction("sparkle");
                  }}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? "text-[#090814] font-semibold"
                      : "glass-panel text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skill-cat-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[var(--accent-mint)] shadow-[0_6px_22px_var(--glow-mint)]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Orbital Constellation Nodes (Interactive fluid pill constellation, zero boring grid bars) */}
          <div data-gsap-reveal className="glass-panel rounded-3xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap gap-2.5">
              {visibleNodes.map((node) => {
                const isSelected = inspectedSkill?.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setHoveredSkillId(node.id)}
                    onFocus={() => setHoveredSkillId(node.id)}
                    onClick={() => {
                      setHoveredSkillId(node.id);
                      triggerReaction("curious");
                    }}
                    className={`group flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[var(--accent-lavender)]/20 border-[var(--accent-lavender)] text-[var(--text-primary)] shadow-[0_0_20px_var(--glow-lavender)]"
                        : "bg-[var(--bg-canvas)]/40 border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    <span className="text-[var(--accent-mint)]">
                      {CATEGORY_ICON[node.category]}
                    </span>
                    <span>{node.name}</span>
                    <span className="font-mono-code text-[10px] opacity-65">{node.years}</span>
                  </button>
                );
              })}
            </div>

            {/* Live Skill Telemetry Inspector */}
            {inspectedSkill && (
              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-2xl font-medium text-[var(--text-primary)]">
                      {inspectedSkill.name}
                    </span>
                    <span className="rounded-full px-2.5 py-0.5 text-[10px] font-mono-code uppercase tracking-wider bg-[var(--accent-mint)]/15 text-[var(--accent-mint)] border border-[var(--accent-mint)]/35">
                      {inspectedSkill.level}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
                    {inspectedSkill.context}
                  </p>
                </div>
                <div className="shrink-0 font-mono-code text-[11px] text-[var(--text-muted)]">
                  Orbit Ring #{inspectedSkill.ringIndex + 1} · {inspectedSkill.years}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
