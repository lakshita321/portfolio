"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Maximize2, Sliders } from "lucide-react";
import { useObservatory } from "@/context/ObservatoryContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { StarFourPoint } from "@/components/ui/ButterflyMark";

export function ProjectsSection() {
  const {
    activeProjectId,
    setActiveProjectId,
    projectSimSpeed,
    setProjectSimSpeed,
    projectSimComplexity,
    setProjectSimComplexity,
    setSelectedProjectModal,
    reducedMotion,
  } = useObservatory();

  const { projects } = PORTFOLIO_DATA;
  const activeProject =
    projects.items.find((p) => p.id === activeProjectId) || projects.items[0];

  return (
    <section
      id="section-projects"
      className="relative min-h-[100svh] flex items-end md:items-center px-5 sm:px-8 lg:px-14 py-24 md:py-32 pointer-events-none"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--scrim-gradient)" }}
      />

      <div
        data-gsap-parallax
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-8 bottom-24 font-display text-[9rem] italic leading-none select-none opacity-[0.035] text-[var(--accent-lavender)]"
      >
        Atelier
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="pointer-events-auto w-full lg:max-w-[58%] space-y-6">
          {/* Header */}
          <div data-gsap-reveal>
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-[0.22em] text-[var(--accent-lavender)] mb-2.5">
              <StarFourPoint className="w-3 h-3" />
              <span>{projects.eyebrow}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[var(--text-primary)]">
              {projects.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] max-w-xl">
              {projects.subtitle}
            </p>
          </div>

          {/* Sculptural Project Dock */}
          <div data-gsap-reveal className="flex flex-wrap gap-2">
            {projects.items.map((proj, idx) => {
              const isSelected = proj.id === activeProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveProjectId(proj.id)}
                  className={`relative rounded-2xl px-4 py-2.5 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "text-[#090814]"
                      : "glass-panel text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-dock-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-[var(--accent-lavender)] shadow-[0_8px_28px_var(--glow-lavender)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2 text-xs sm:text-sm font-semibold">
                    <span className="font-mono-code text-[10px] opacity-75">
                      0{idx + 1}
                    </span>
                    <span>{proj.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Holographic Project Stage Card */}
          <div data-gsap-reveal className="glass-panel-strong rounded-3xl p-5 sm:p-7 shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-5"
              >
                {/* Top Metadata + Open Case Study */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono-code text-[11px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                      <span>{activeProject.year}</span>
                      <span>·</span>
                      <span>{activeProject.category}</span>
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] mt-1">
                      {activeProject.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                      {activeProject.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProjectModal(activeProject)}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold bg-[var(--accent-mint)] text-[#090814] hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Open Case Study</span>
                  </button>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  {activeProject.tagline}
                </p>

                {/* Metrics Strip */}
                <div className="grid grid-cols-3 gap-2.5">
                  {activeProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/45 px-3 py-2.5"
                    >
                      <div className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                        {m.value}
                      </div>
                      <div className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Live 3D Artifact Simulation Controls */}
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/35 p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono-code text-[var(--accent-lavender)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5" />
                      Live 3D Artifact Controls · {activeProject.interactivePreset.paramLabel}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {(projectSimSpeed * 100).toFixed(0)}%
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5 text-[11px] text-[var(--text-muted)]">
                      <span className="flex justify-between">
                        <span>Motion Cadence</span>
                        <span className="font-mono-code">{projectSimSpeed.toFixed(2)}x</span>
                      </span>
                      <input
                        type="range"
                        min={0.2}
                        max={2.4}
                        step={0.05}
                        value={projectSimSpeed}
                        onChange={(e) => setProjectSimSpeed(parseFloat(e.target.value))}
                        className="w-full accent-[var(--accent-lavender)] cursor-pointer"
                      />
                    </label>

                    <label className="block space-y-1.5 text-[11px] text-[var(--text-muted)]">
                      <span className="flex justify-between">
                        <span>Artifact Scale Resonance</span>
                        <span className="font-mono-code">
                          {Math.round(projectSimComplexity * 100)}%
                        </span>
                      </span>
                      <input
                        type="range"
                        min={0.35}
                        max={1.25}
                        step={0.05}
                        value={projectSimComplexity}
                        onChange={(e) => setProjectSimComplexity(parseFloat(e.target.value))}
                        className="w-full accent-[var(--accent-mint)] cursor-pointer"
                      />
                    </label>
                  </div>
                </div>

                {/* Stack & Links */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full px-3 py-1 text-[11px] font-mono-code border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-lavender)] hover:underline"
                  >
                    <span>Explore Repository</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
