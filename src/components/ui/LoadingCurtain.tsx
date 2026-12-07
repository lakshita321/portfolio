"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useObservatory } from "@/context/ObservatoryContext";
import { ButterflyMark, StarFourPoint } from "./ButterflyMark";

export function LoadingCurtain() {
  const { sceneReady, reducedMotion } = useObservatory();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (sceneReady) {
      const t = window.setTimeout(() => setDismissed(true), reducedMotion ? 120 : 420);
      return () => window.clearTimeout(t);
    }
    // Safety fallback so curtain never blocks interaction if GPU compiles slowly
    const maxTimer = window.setTimeout(() => setDismissed(true), 1650);
    return () => window.clearTimeout(maxTimer);
  }, [sceneReady, reducedMotion]);

  return (
    <AnimatePresence>
      {!dismissed && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reducedMotion ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-canvas)] text-[var(--text-primary)] pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center gap-4 text-center px-6"
          >
            <div className="relative flex items-center justify-center w-16 h-16 rounded-full border border-[var(--border-strong)] bg-[var(--accent-lavender)]/10 text-[var(--accent-lavender)]">
              <ButterflyMark className="w-8 h-8" />
              <span className="absolute -top-1 -right-1 text-[var(--accent-mint)]">
                <StarFourPoint className="w-3.5 h-3.5" />
              </span>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl italic tracking-wide">
                Lakshita Pandey
              </p>
              <p className="font-mono-code text-[11px] uppercase tracking-[0.25em] text-[var(--text-muted)] mt-1">
                Awakening the Observatory
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
