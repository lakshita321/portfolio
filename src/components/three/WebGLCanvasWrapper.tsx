"use client";

import React, { Component, ReactNode } from "react";
import dynamic from "next/dynamic";
import { useObservatory } from "@/context/ObservatoryContext";

const DynamicObservatoryScene = dynamic(() => import("./ObservatoryScene"), {
  ssr: false,
});

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<{ children: ReactNode; onFail: () => void }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onFail();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

/**
 * Artistic non-WebGL celestial fallback backdrop with subtle orbital SVG astrolabe & butterfly crest
 */
function CelestialFallbackBackdrop() {
  const { theme } = useObservatory();
  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none transition-colors duration-700"
      style={{
        background: isDark
          ? "radial-gradient(circle at 72% 28%, rgba(196,167,255,0.22), transparent 48%), radial-gradient(circle at 22% 72%, rgba(110,231,183,0.14), transparent 52%), #090814"
          : "radial-gradient(circle at 72% 28%, rgba(109,68,184,0.12), transparent 50%), radial-gradient(circle at 22% 72%, rgba(14,136,105,0.10), transparent 52%), #faf5ec",
      }}
    >
      <svg
        viewBox="0 0 1200 900"
        className="w-full h-full opacity-55"
        preserveAspectRatio="xMidYMid slice"
      >
        <g fill="none" stroke="currentColor" className="text-[var(--accent-lavender)]">
          <circle cx="820" cy="390" r="240" strokeWidth="1" strokeOpacity="0.28" strokeDasharray="6 10" />
          <circle cx="820" cy="390" r="320" strokeWidth="0.9" strokeOpacity="0.18" />
          <ellipse
            cx="820"
            cy="390"
            rx="380"
            ry="150"
            transform="rotate(-22 820 390)"
            strokeWidth="1"
            strokeOpacity="0.24"
          />
        </g>
        <g className="text-[var(--accent-mint)]" fill="currentColor" opacity="0.55">
          <circle cx="240" cy="210" r="3" />
          <circle cx="520" cy="140" r="2.5" />
          <circle cx="960" cy="190" r="3.5" />
          <circle cx="1040" cy="640" r="2.5" />
          <circle cx="180" cy="690" r="3" />
        </g>
      </svg>
    </div>
  );
}

export function WebGLCanvasWrapper() {
  const { webglSupported, setWebglSupported, setSceneReady } = useObservatory();

  if (!webglSupported) {
    return <CelestialFallbackBackdrop />;
  }

  return (
    <>
      <CelestialFallbackBackdrop />
      <WebGLErrorBoundary
        onFail={() => {
          setWebglSupported(false);
          setSceneReady(true);
        }}
      >
        <DynamicObservatoryScene />
      </WebGLErrorBoundary>
    </>
  );
}
