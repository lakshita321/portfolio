"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  PORTFOLIO_DATA,
  ProjectItem,
  SECTION_CHOREOGRAPHY,
  SectionId,
  SkillCategoryId,
} from "@/data/portfolio";

export type ThemeMode = "dark" | "light";

export type CharacterReactionType = "wave" | "sparkle" | "curious" | "celebrate";

export interface CharacterReaction {
  type: CharacterReactionType;
  timestamp: number;
}

export interface ObservatoryContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;
  activeSkillCategory: SkillCategoryId;
  setActiveSkillCategory: (id: SkillCategoryId) => void;
  hoveredSkillId: string | null;
  setHoveredSkillId: (id: string | null) => void;
  activeProjectId: string;
  setActiveProjectId: (id: string) => void;
  projectSimSpeed: number;
  setProjectSimSpeed: (val: number) => void;
  projectSimComplexity: number;
  setProjectSimComplexity: (val: number) => void;
  selectedProjectModal: ProjectItem | null;
  setSelectedProjectModal: (proj: ProjectItem | null) => void;
  sceneReady: boolean;
  setSceneReady: (ready: boolean) => void;
  webglSupported: boolean;
  setWebglSupported: (supported: boolean) => void;
  reaction: CharacterReaction;
  triggerReaction: (type: CharacterReactionType) => void;
  characterHovered: boolean;
  setCharacterHovered: (hovered: boolean) => void;
  isThemeTransitioning: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  scrollVelocityRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
  scrollToSection: (id: SectionId) => void;
}

const ObservatoryContext = createContext<ObservatoryContextValue | null>(null);

export function ObservatoryProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [isThemeTransitioning, setIsThemeTransitioning] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [activeSkillCategory, setActiveSkillCategory] = useState<SkillCategoryId>("all");
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null);
  const [activeProjectId, setActiveProjectIdState] = useState<string>(
    PORTFOLIO_DATA.projects.items[0].id
  );
  const [projectSimSpeed, setProjectSimSpeed] = useState<number>(
    PORTFOLIO_DATA.projects.items[0].interactivePreset.defaultSpeed
  );
  const [projectSimComplexity, setProjectSimComplexity] = useState<number>(
    PORTFOLIO_DATA.projects.items[0].interactivePreset.defaultComplexity
  );
  const [selectedProjectModal, setSelectedProjectModal] = useState<ProjectItem | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);
  const [characterHovered, setCharacterHovered] = useState(false);
  const [reaction, setReaction] = useState<CharacterReaction>({
    type: "wave",
    timestamp: 0,
  });

  // High-frequency refs updated outside React render cycle for 60fps 3D animation
  const scrollProgressRef = useRef<number>(0);
  const scrollVelocityRef = useRef<number>(0);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  // Sync saved theme, reduced-motion, and WebGL support asynchronously on mount
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onMqChange);

    const rafId = window.requestAnimationFrame(() => {
      try {
        const savedTheme = window.localStorage.getItem("lakshita-theme") as ThemeMode | null;
        if (savedTheme === "light" || savedTheme === "dark") {
          setThemeState(savedTheme);
          document.documentElement.dataset.theme = savedTheme;
        } else {
          document.documentElement.dataset.theme = "dark";
        }
      } catch {
        document.documentElement.dataset.theme = "dark";
      }

      if (mq.matches) {
        setReducedMotion(true);
      }

      try {
        const testCanvas = document.createElement("canvas");
        const gl =
          testCanvas.getContext("webgl2") ||
          testCanvas.getContext("webgl") ||
          testCanvas.getContext("experimental-webgl");
        if (!gl) {
          setWebglSupported(false);
          setSceneReady(true);
        }
      } catch {
        setWebglSupported(false);
        setSceneReady(true);
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      mq.removeEventListener("change", onMqChange);
    };
  }, []);

  // Global cursor tracking so Lakshita tracks everywhere seamlessly
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = -((e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1);
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
      pointerRef.current.active = true;
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  const triggerReaction = useCallback((type: CharacterReactionType) => {
    setReaction({ type, timestamp: Date.now() });
  }, []);

  const setTheme = useCallback(
    (mode: ThemeMode) => {
      setIsThemeTransitioning(true);
      setThemeState(mode);
      document.documentElement.dataset.theme = mode;
      try {
        window.localStorage.setItem("lakshita-theme", mode);
      } catch {
        // Ignore storage restriction
      }
      triggerReaction("sparkle");
      window.setTimeout(() => setIsThemeTransitioning(false), 650);
    },
    [triggerReaction]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => !prev);
  }, []);

  const setActiveProjectId = useCallback(
    (id: string) => {
      setActiveProjectIdState(id);
      const found = PORTFOLIO_DATA.projects.items.find((p) => p.id === id);
      if (found) {
        setProjectSimSpeed(found.interactivePreset.defaultSpeed);
        setProjectSimComplexity(found.interactivePreset.defaultComplexity);
      }
      triggerReaction("curious");
    },
    [triggerReaction]
  );

  const scrollToSection = useCallback((id: SectionId) => {
    const el = document.getElementById(`section-${id}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  // Derive section safety fallback from scroll if GSAP listener misses fast jump
  useEffect(() => {
    const onScrollFallback = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const p = Math.max(0, Math.min(1, window.scrollY / docHeight));
      scrollProgressRef.current = p;

      for (let i = SECTION_CHOREOGRAPHY.length - 1; i >= 0; i--) {
        const s = SECTION_CHOREOGRAPHY[i];
        if (p >= s.scrollRange[0] - 0.02) {
          setActiveSection((prev) => (prev === s.id ? prev : s.id));
          break;
        }
      }
    };
    window.addEventListener("scroll", onScrollFallback, { passive: true });
    return () => window.removeEventListener("scroll", onScrollFallback);
  }, []);

  const value = useMemo<ObservatoryContextValue>(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      reducedMotion,
      toggleReducedMotion,
      activeSection,
      setActiveSection,
      activeSkillCategory,
      setActiveSkillCategory,
      hoveredSkillId,
      setHoveredSkillId,
      activeProjectId,
      setActiveProjectId,
      projectSimSpeed,
      setProjectSimSpeed,
      projectSimComplexity,
      setProjectSimComplexity,
      selectedProjectModal,
      setSelectedProjectModal,
      sceneReady,
      setSceneReady,
      webglSupported,
      setWebglSupported,
      reaction,
      triggerReaction,
      characterHovered,
      setCharacterHovered,
      isThemeTransitioning,
      scrollProgressRef,
      scrollVelocityRef,
      pointerRef,
      scrollToSection,
    }),
    [
      theme,
      toggleTheme,
      setTheme,
      reducedMotion,
      toggleReducedMotion,
      activeSection,
      activeSkillCategory,
      hoveredSkillId,
      activeProjectId,
      setActiveProjectId,
      projectSimSpeed,
      projectSimComplexity,
      selectedProjectModal,
      sceneReady,
      webglSupported,
      reaction,
      triggerReaction,
      characterHovered,
      isThemeTransitioning,
      scrollToSection,
    ]
  );

  return <ObservatoryContext.Provider value={value}>{children}</ObservatoryContext.Provider>;
}

export function useObservatory(): ObservatoryContextValue {
  const ctx = useContext(ObservatoryContext);
  if (!ctx) {
    throw new Error("useObservatory must be used inside ObservatoryProvider");
  }
  return ctx;
}
