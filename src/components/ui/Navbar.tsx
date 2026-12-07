"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sparkles, Sun, X, EyeOff, Eye } from "lucide-react";
import { useObservatory } from "@/context/ObservatoryContext";
import { PORTFOLIO_DATA, SECTION_CHOREOGRAPHY } from "@/data/portfolio";
import { ButterflyMark } from "./ButterflyMark";

export function Navbar() {
  const {
    theme,
    toggleTheme,
    reducedMotion,
    toggleReducedMotion,
    activeSection,
    scrollToSection,
    triggerReaction,
  } = useObservatory();

  const [mobileOpen, setMobileOpen] = useState(false);

  const currentChapter =
    SECTION_CHOREOGRAPHY.find((s) => s.id === activeSection) || SECTION_CHOREOGRAPHY[0];

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none px-4 pt-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-3">
        {/* Left Identity Pill */}
        <motion.button
          type="button"
          onClick={() => {
            scrollToSection("hero");
            triggerReaction("wave");
          }}
          whileHover={reducedMotion ? undefined : { scale: 1.02 }}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
          className="pointer-events-auto glass-panel rounded-full px-3.5 py-2 flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-lavender)]/15 text-[var(--accent-lavender)] border border-[var(--border-strong)] transition-transform duration-300 group-hover:rotate-12">
            <ButterflyMark className="w-4 h-4" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-[var(--text-primary)]">
              {PORTFOLIO_DATA.identity.name}
            </span>
            <span className="hidden sm:block font-mono-code text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              {currentChapter.index} · {currentChapter.label}
            </span>
          </div>
        </motion.button>

        {/* Center Desktop Navigation Links */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex pointer-events-auto glass-panel rounded-full px-2 py-1.5 items-center gap-1"
        >
          {SECTION_CHOREOGRAPHY.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-lavender)]/18 border border-[var(--border-strong)]"
                  />
                )}
                <span className="relative z-10">{sec.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Motion toggle, Animated Theme Toggle, Mobile Drawer */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={toggleReducedMotion}
            title={reducedMotion ? "Enable full animations" : "Switch to reduced motion"}
            aria-label={reducedMotion ? "Enable full animations" : "Enable reduced motion"}
            className="glass-panel rounded-full h-10 w-10 flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            {reducedMotion ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="glass-panel rounded-full h-10 px-3.5 flex items-center gap-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-all cursor-pointer group"
          >
            <span className="relative w-4 h-4 flex items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                {theme === "dark" ? (
                  <motion.span
                    key="moon"
                    initial={{ rotate: -45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.25 }}
                    className="text-[var(--accent-lavender)]"
                  >
                    <Moon className="w-4 h-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={{ rotate: 45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.25 }}
                    className="text-[var(--accent-mint)]"
                  >
                    <Sun className="w-4 h-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
            <span className="hidden sm:inline tracking-wide">
              {theme === "dark" ? "Nocturne" : "Daylight"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden glass-panel rounded-full h-10 w-10 flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden pointer-events-auto mt-3 mx-auto max-w-md glass-panel-strong rounded-3xl p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-[var(--border-subtle)]">
              <span className="font-mono-code text-[11px] uppercase tracking-widest text-[var(--text-muted)]">
                Observatory Chapters
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent-mint)]" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SECTION_CHOREOGRAPHY.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => {
                      scrollToSection(sec.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-left text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-[var(--accent-lavender)]/20 text-[var(--text-primary)] border border-[var(--border-strong)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--accent-lavender)]/10"
                    }`}
                  >
                    <span className="font-mono-code text-[10px] text-[var(--accent-mint)]">
                      {sec.index}
                    </span>
                    <span>{sec.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
