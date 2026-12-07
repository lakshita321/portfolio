"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, Layers, Sparkles, X } from "lucide-react";
import { useObservatory } from "@/context/ObservatoryContext";

export function ProjectModal() {
  const { selectedProjectModal, setSelectedProjectModal, reducedMotion } = useObservatory();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProjectModal(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSelectedProjectModal]);

  return (
    <AnimatePresence>
      {selectedProjectModal && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setSelectedProjectModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md"
        >
          <motion.div
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
              <div>
                <div className="flex items-center gap-2.5 font-mono-code text-[11px] uppercase tracking-[0.18em] text-[var(--accent-mint)]">
                  <span>{selectedProjectModal.year}</span>
                  <span>·</span>
                  <span>{selectedProjectModal.category}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] mt-1"
                >
                  {selectedProjectModal.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-1">
                  {selectedProjectModal.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProjectModal(null)}
                aria-label="Close case study"
                className="rounded-full p-2 glass-panel text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Key Metrics Row */}
            <div className="grid grid-cols-3 gap-3 my-6">
              {selectedProjectModal.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/45 p-3.5"
                >
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[var(--accent-lavender)]">
                    {m.value}
                  </div>
                  <div className="font-mono-code text-[10px] uppercase tracking-wider text-[var(--text-muted)] mt-0.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Narrative & Architecture */}
            <div className="space-y-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <p>{selectedProjectModal.description}</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-[var(--border-subtle)] p-4 bg-[var(--bg-canvas)]/35">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-blush)] mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    Core Challenge
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {selectedProjectModal.challenge}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--border-subtle)] p-4 bg-[var(--bg-canvas)]/35">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent-mint)] mb-2">
                    <Layers className="w-3.5 h-3.5" />
                    Engineered Solution
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {selectedProjectModal.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono-code text-xs uppercase tracking-widest text-[var(--text-muted)] mb-2.5">
                  Architecture Notes
                </h4>
                <ul className="space-y-2">
                  {selectedProjectModal.architecture.map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-lavender)] shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack & External Links */}
              <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProjectModal.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full px-3 py-1 text-[11px] font-medium border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={selectedProjectModal.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--accent-lavender)]/15 transition-colors"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    Source
                  </a>
                  <a
                    href={selectedProjectModal.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold bg-[var(--accent-lavender)] text-[#090814] hover:opacity-90 transition-opacity"
                  >
                    Live Preview
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
