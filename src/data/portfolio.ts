export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "achievements"
  | "contact";

export type SkillCategoryId = "all" | "creative-3d" | "frontend" | "ai" | "systems";

export interface SectionChoreography {
  id: SectionId;
  index: string;
  label: string;
  chapterTitle: string;
  moodLabel: string;
  scrollRange: [number, number];
  /** Target world X/Y/Z on desktop (mirrored or lifted dynamically on mobile) */
  characterPos: [number, number, number];
  characterRotY: number;
  cameraPos: [number, number, number];
  cameraLookAt: [number, number, number];
}

export interface SkillNode {
  id: string;
  name: string;
  category: Exclude<SkillCategoryId, "all">;
  level: string;
  years: string;
  context: string;
  angleDeg: number;
  ringIndex: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
  accent: "lavender" | "mint" | "blush";
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  tagline: string;
  description: string;
  architecture: string[];
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  hologramShape: "torus-knot" | "icosa-lattice" | "gyro-rings" | "prism-cluster";
  primaryHue: string;
  secondaryHue: string;
  demoUrl: string;
  repoUrl: string;
  interactivePreset: {
    paramLabel: string;
    defaultSpeed: number;
    defaultComplexity: number;
  };
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: "Hackathons & Awards" | "Open Source & Research" | "Speaking & Leadership";
  metric: string;
  story: string;
}

export const SECTION_CHOREOGRAPHY: SectionChoreography[] = [
  {
    id: "hero",
    index: "01",
    label: "Prologue",
    chapterTitle: "Prologue in Starlight",
    moodLabel: "Tracking your gaze",
    scrollRange: [0.0, 0.14],
    characterPos: [1.18, -0.58, 0.0],
    characterRotY: -0.26,
    cameraPos: [0.0, 0.42, 4.35],
    cameraLookAt: [0.22, 0.34, 0.0],
  },
  {
    id: "about",
    index: "02",
    label: "About",
    chapterTitle: "The Mind Behind the Craft",
    moodLabel: "Reflecting on craft",
    scrollRange: [0.14, 0.28],
    characterPos: [-1.18, -0.54, 0.12],
    characterRotY: 0.34,
    cameraPos: [-0.18, 0.56, 3.88],
    cameraLookAt: [-0.22, 0.46, 0.0],
  },
  {
    id: "skills",
    index: "03",
    label: "Skills",
    chapterTitle: "Constellation of Capabilities",
    moodLabel: "Conducting skill orbits",
    scrollRange: [0.28, 0.44],
    characterPos: [1.05, -0.52, -0.15],
    characterRotY: -0.22,
    cameraPos: [0.15, 0.48, 4.65],
    cameraLookAt: [0.18, 0.32, 0.0],
  },
  {
    id: "experience",
    index: "04",
    label: "Experience",
    chapterTitle: "Trajectory Across Time",
    moodLabel: "Tracing milestones",
    scrollRange: [0.44, 0.60],
    characterPos: [-1.22, -0.56, 0.08],
    characterRotY: 0.32,
    cameraPos: [-0.12, 0.44, 4.25],
    cameraLookAt: [-0.2, 0.38, 0.0],
  },
  {
    id: "projects",
    index: "05",
    label: "Projects",
    chapterTitle: "Interactive Holographic Atelier",
    moodLabel: "Showcasing live artifact",
    scrollRange: [0.60, 0.78],
    characterPos: [1.34, -0.58, -0.25],
    characterRotY: -0.38,
    cameraPos: [0.08, 0.46, 4.75],
    cameraLookAt: [0.12, 0.32, 0.0],
  },
  {
    id: "achievements",
    index: "06",
    label: "Achievements",
    chapterTitle: "Crystalline Milestones",
    moodLabel: "Basking in starlight",
    scrollRange: [0.78, 0.90],
    characterPos: [-1.12, -0.52, 0.06],
    characterRotY: 0.24,
    cameraPos: [-0.08, 0.52, 4.18],
    cameraLookAt: [-0.18, 0.42, 0.0],
  },
  {
    id: "contact",
    index: "07",
    label: "Contact",
    chapterTitle: "Send a Signal",
    moodLabel: "Waving goodbye & hello",
    scrollRange: [0.90, 1.0],
    characterPos: [1.08, -0.52, 0.18],
    characterRotY: -0.22,
    cameraPos: [0.0, 0.48, 3.92],
    cameraLookAt: [0.18, 0.42, 0.0],
  },
];

export const PORTFOLIO_DATA = {
  identity: {
    name: "Lakshita Pandey",
    monogram: "LP",
    role: "Creative Technologist · Interactive 3D & Applied AI Engineer",
    location: "Bengaluru / Remote Worldwide",
    availability: "Open to creative engineering & founding product roles",
    email: "hello@lakshitapandey.dev",
    socials: [
      { label: "GitHub", handle: "@lakshita321", href: "https://github.com/lakshita321" },
      { label: "LinkedIn", handle: "/in/lakshita-pandey", href: "https://linkedin.com/in/lakshita-pandey" },
      { label: "X / Twitter", handle: "@lakshita_builds", href: "https://x.com/lakshita_builds" },
      { label: "Read.cv", handle: "lakshitapandey", href: "https://read.cv/lakshitapandey" },
    ],
  },

  hero: {
    eyebrow: "Chapter 01 — Astral Digital Universe",
    headlineLine1: "Engineering",
    headlineItalic: "poetic worlds",
    headlineLine2: "in motion & code.",
    subcopy:
      "I am Lakshita Pandey — building expressive 3D web experiences, tactile design systems, and real-time AI interfaces that feel unmistakably alive.",
    primaryCta: "Enter the Observatory",
    secondaryCta: "Inspect Works",
  },

  about: {
    eyebrow: "Chapter 02 — Manifesto",
    title: "Where rigorous systems meet gentle animation.",
    chapters: [
      {
        id: "philosophy",
        tab: "01 Philosophy",
        heading: "Software should breathe, not merely render.",
        body: "Most interfaces treat screens like paper forms. I treat the viewport as a miniature stage where shaders, physics, typography, and low-latency intelligence collaborate so complex tools feel intuitive at first glance.",
        quote: "Precision in architecture creates the freedom for art to feel effortless.",
      },
      {
        id: "craft",
        tab: "02 Craft & Dualities",
        heading: "Fluent across GPU pipelines and React state graphs.",
        body: "From authoring custom GLSL rim-lighting and procedural geometries to tuning TypeScript compilers, Web Workers, and streaming multimodal AI UX, I bridge the gap between visual direction and production reliability.",
        quote: "Every 60fps interaction is a quiet promise kept to the person holding the cursor.",
      },
      {
        id: "beyond",
        tab: "03 Beyond Code",
        heading: "Anime character aesthetics, botanical order, nocturnal skies.",
        body: "Inspired by expressive character art, starlight astronomy, and architectural glass, my design language favors deliberate negative space, tactile physics, and emotional warmth over sterile enterprise templates.",
        quote: "Like a butterfly wing, delicate detail relies on microscopic geometry.",
      },
    ],
    stats: [
      { value: "3.5+", label: "Years crafting web & 3D" },
      { value: "18+", label: "Shipped systems & worlds" },
      { value: "60fps", label: "Target frame discipline" },
    ],
  },

  skills: {
    eyebrow: "Chapter 03 — Capabilities",
    title: "Orbital Stack & Craft",
    subtitle:
      "Select a discipline lens to pulse the 3D orbital rings around Lakshita and inspect how each capability anchors shipped work.",
    categories: [
      { id: "all" as SkillCategoryId, label: "Full Constellation" },
      { id: "creative-3d" as SkillCategoryId, label: "3D & Shaders" },
      { id: "frontend" as SkillCategoryId, label: "Motion & UI" },
      { id: "ai" as SkillCategoryId, label: "Applied AI" },
      { id: "systems" as SkillCategoryId, label: "Systems & Cloud" },
    ],
    nodes: [
      {
        id: "threejs",
        name: "Three.js & R3F",
        category: "creative-3d",
        level: "Architect",
        years: "3 yrs",
        context: "Procedural character rigs, instanced worlds, adaptive DPR pipelines.",
        angleDeg: 18,
        ringIndex: 0,
      },
      {
        id: "glsl",
        name: "GLSL Shaders",
        category: "creative-3d",
        level: "Advanced",
        years: "2.5 yrs",
        context: "Custom anime rim lighting, sky domes, holographic SDF transitions.",
        angleDeg: 108,
        ringIndex: 0,
      },
      {
        id: "blender",
        name: "Blender & Rigging",
        category: "creative-3d",
        level: "Proficient",
        years: "2 yrs",
        context: "Topology optimization, armature kinematics, bake workflows.",
        angleDeg: 215,
        ringIndex: 0,
      },
      {
        id: "nextjs",
        name: "React 19 & Next.js",
        category: "frontend",
        level: "Architect",
        years: "3.5 yrs",
        context: "App Router streaming, zero-CLS animation shells, strict TypeScript.",
        angleDeg: 45,
        ringIndex: 1,
      },
      {
        id: "gsap",
        name: "GSAP & ScrollTrigger",
        category: "frontend",
        level: "Architect",
        years: "3 yrs",
        context: "Bidirectional scroll timelines, pinned narratives, reversible choreography.",
        angleDeg: 162,
        ringIndex: 1,
      },
      {
        id: "framer",
        name: "Framer Motion & Tailwind",
        category: "frontend",
        level: "Architect",
        years: "3.5 yrs",
        context: "Spring micro-interactions, layout morphs, dual-theme design tokens.",
        angleDeg: 288,
        ringIndex: 1,
      },
      {
        id: "agents",
        name: "Multimodal AI UX",
        category: "ai",
        level: "Advanced",
        years: "2 yrs",
        context: "Streaming tool-use canvases, spatial copilots, semantic indexing.",
        angleDeg: 74,
        ringIndex: 2,
      },
      {
        id: "webgpu",
        name: "On-Device Inference",
        category: "ai",
        level: "Advanced",
        years: "1.5 yrs",
        context: "WebGPU / ONNX vision tracking, client embeddings, latency budgets.",
        angleDeg: 196,
        ringIndex: 2,
      },
      {
        id: "python",
        name: "Python & FastAPI",
        category: "ai",
        level: "Advanced",
        years: "3 yrs",
        context: "Async vector retrieval pipelines, evaluation harnesses, SSE streams.",
        angleDeg: 312,
        ringIndex: 2,
      },
      {
        id: "typescript",
        name: "TypeScript & Node",
        category: "systems",
        level: "Architect",
        years: "3.5 yrs",
        context: "End-to-end type safety, edge workers, real-time WebSocket engines.",
        angleDeg: 128,
        ringIndex: 3,
      },
      {
        id: "perf",
        name: "Web Perf & A11y",
        category: "systems",
        level: "Advanced",
        years: "3 yrs",
        context: "Frame profiling, reduced-motion parity, WebGL fallback design.",
        angleDeg: 256,
        ringIndex: 3,
      },
    ] as SkillNode[],
  },

  experience: {
    eyebrow: "Chapter 04 — Trajectory",
    title: "Built Across Studios & Labs",
    items: [
      {
        id: "lumina-labs",
        role: "Senior Creative Frontend & 3D Engineer",
        organization: "Lumina Spatial Labs",
        period: "2025 — Present",
        location: "Bengaluru · Hybrid",
        summary:
          "Leading interactive WebGL product storytelling and spatial AI workspace surfaces for next-generation creative tooling.",
        highlights: [
          "Architected a unified React Three Fiber + GSAP scroll engine sustaining 60fps across desktop and mobile Safari.",
          "Designed a procedural shader & theme system allowing instant brand atmosphere shifts with zero frame drops.",
          "Mentored 4 frontend engineers on TypeScript architecture, motion ergonomics, and accessibility parity.",
        ],
        stack: ["Next.js", "Three.js", "GLSL", "GSAP", "TypeScript"],
        accent: "lavender",
      },
      {
        id: "kinetix-ai",
        role: "Product Engineer — Interactive AI Interfaces",
        organization: "Kinetix Neural Studio",
        period: "2023 — 2025",
        location: "Remote",
        summary:
          "Built low-latency generative design canvases and streaming multimodal evaluation dashboards for visual creators.",
        highlights: [
          "Engineered a node-based live prompt & shader preview canvas handling 1,200+ concurrent elements smoothly.",
          "Cut time-to-first-frame by 48% using progressive worker hydration and GPU resource pooling.",
          "Collaborated directly with design directors to ship an accessible dual-theme component system.",
        ],
        stack: ["React", "Framer Motion", "Web Workers", "FastAPI", "WebGL"],
        accent: "mint",
      },
      {
        id: "atelier-open",
        role: "Creative Developer Fellow",
        organization: "Atelier Web Graphics Collective",
        period: "2022 — 2023",
        location: "New Delhi · Fellowship",
        summary:
          "Researched expressive non-photorealistic (NPR) cel-shading pipelines and tactile scroll storytelling for cultural archives.",
        highlights: [
          "Published open-source Three.js anime rim-lighting and procedural hair physics demos.",
          "Created lightweight SVG + CSS fallback renderers ensuring full parity on constrained devices.",
        ],
        stack: ["Three.js", "TypeScript", "SVG Kinematics", "Tailwind CSS"],
        accent: "blush",
      },
    ] as ExperienceItem[],
  },

  projects: {
    eyebrow: "Chapter 05 — Holographic Atelier",
    title: "Selected Interactive Worlds",
    subtitle:
      "Select a work below to morph the live 3D holographic artifact beside Lakshita, tune its live simulation parameters, or open its architectural deep dive.",
    items: [
      {
        id: "aethersynth",
        title: "AetherSynth",
        subtitle: "Spatial WebGL Sound & Particle Sanctuary",
        year: "2026",
        category: "Creative 3D · Audio-Visual",
        tagline: "An interactive celestial instrument where harmonic chords sculpt glass ribbons in real time.",
        description:
          "A browser-native spatial synthesizer combining Web Audio spectral analysis with custom GLSL ribbon shaders and instanced butterfly-wing emitters.",
        architecture: [
          "AudioWorklet FFT analyzer streaming 64 frequency bands into GPU uniform buffers with zero GC allocation.",
          "Custom curl-noise vertex shader driving 8,000 iridescent glass motes at locked 60fps.",
          "Accessible keyboard-playable harmonic grid and reduced-motion static spectrogram mode.",
        ],
        challenge:
          "Standard WebGL particle demos allocate arrays per frame and stall mobile browsers within seconds.",
        solution:
          "Moved all harmonic envelope interpolation into pre-allocated Float32Arrays and instanced custom shaders with adaptive mobile density scaling.",
        metrics: [
          { label: "Frame Budget", value: "60 fps" },
          { label: "Instanced Motes", value: "8,000+" },
          { label: "Bundle Gzipped", value: "94 KB" },
        ],
        stack: ["React Three Fiber", "GLSL", "Web Audio API", "TypeScript"],
        hologramShape: "torus-knot",
        primaryHue: "#c4a7ff",
        secondaryHue: "#6ee7b7",
        demoUrl: "https://github.com/lakshita321",
        repoUrl: "https://github.com/lakshita321",
        interactivePreset: {
          paramLabel: "Harmonic Resonance",
          defaultSpeed: 1.2,
          defaultComplexity: 0.72,
        },
      },
      {
        id: "kinetix-canvas",
        title: "Kinetix Neural Canvas",
        subtitle: "Multimodal Spatial AI Graph Workspace",
        year: "2025",
        category: "Applied AI · Spatial UI",
        tagline: "An infinite tactile whiteboard where visual references, code, and live AI streams converse.",
        description:
          "A collaborative creative intelligence canvas allowing designers and engineers to branch multimodal prompts visually with instant React + shader previews.",
        architecture: [
          "Quadtree spatial viewport culling supporting smooth pan/zoom across hundreds of live preview cards.",
          "Streaming Server-Sent Events parser hydrating structured UI diffs without layout thrashing.",
          "Dual Nocturne & Daylight design themes engineered for 8-hour studio comfort.",
        ],
        challenge:
          "Streaming AI responses inside infinite zoomable canvases commonly trigger jarring DOM reflows and dropped frames.",
        solution:
          "Isolated streaming token buffers inside virtualized leaf layers and stabilized card geometry ahead of token arrival.",
        metrics: [
          { label: "Stream Latency", value: "42 ms" },
          { label: "Render Savings", value: "-48% TTI" },
          { label: "Daily Creators", value: "4.2k+" },
        ],
        stack: ["Next.js", "Framer Motion", "FastAPI", "WebSockets", "Tailwind"],
        hologramShape: "icosa-lattice",
        primaryHue: "#6ee7b7",
        secondaryHue: "#c4a7ff",
        demoUrl: "https://github.com/lakshita321",
        repoUrl: "https://github.com/lakshita321",
        interactivePreset: {
          paramLabel: "Synapse Pulse",
          defaultSpeed: 0.95,
          defaultComplexity: 0.85,
        },
      },
      {
        id: "chronos-orrery",
        title: "Chronos Orrery",
        subtitle: "3D Distributed Systems Telemetry",
        year: "2025",
        category: "Systems · Data Visualization",
        tagline: "Replacing dense observability spreadsheets with an intuitive orbital system map.",
        description:
          "Transforms microservice traces, queue backpressure, and edge latency into living concentric planetary orbits with instant root-cause drilldowns.",
        architecture: [
          "Web Worker graph layout solver computing orbital stability off the main UI thread.",
          "GSAP-synchronized time-scrubber letting engineers rewind production incidents smoothly.",
          "Keyboard-navigable table mirror ensuring full screen-reader parity alongside 3D visualization.",
        ],
        challenge:
          "3D telemetry tools often prioritize flashiness over actionable diagnostics during real outages.",
        solution:
          "Paired the 3D orbital health view with an immediate split-pane trace inspector and deterministic colorblind-safe emerald/amber/violet states.",
        metrics: [
          { label: "Triage Speed", value: "2.4x faster" },
          { label: "Live Nodes", value: "350+" },
          { label: "CPU Overhead", value: "< 4%" },
        ],
        stack: ["Three.js", "TypeScript", "Web Workers", "GSAP", "D3"],
        hologramShape: "gyro-rings",
        primaryHue: "#f3c6d3",
        secondaryHue: "#c4a7ff",
        demoUrl: "https://github.com/lakshita321",
        repoUrl: "https://github.com/lakshita321",
        interactivePreset: {
          paramLabel: "Orbital Cadence",
          defaultSpeed: 1.45,
          defaultComplexity: 0.65,
        },
      },
      {
        id: "vespera-tokens",
        title: "Vespera Prism Engine",
        subtitle: "Atmospheric Design System & Shader Kit",
        year: "2024",
        category: "Design Systems · Open Source",
        tagline: "A unified CSS + GLSL token compiler keeping 2D glass UI and 3D worlds in chromatic harmony.",
        description:
          "Open-source styling toolkit generating synchronized Tailwind tokens, accessible contrast pairs, and Three.js uniform palettes from a single mood seed.",
        architecture: [
          "OKLCH perceptual contrast solver guaranteeing WCAG AA compliance across both dark and light atmospheres.",
          "Zero-runtime CSS variable compiler paired with typed Three.js color lerp hooks.",
          "Interactive playground featuring live theme-ripple transitions and WCAG contrast telemetry.",
        ],
        challenge:
          "Maintaining aesthetic coherence when a WebGL canvas transitions between dark night and bright daylight palettes.",
        solution:
          "Built a shared perceptual color-space interpolation layer so sky gradients, rim lights, and HTML glass surfaces shift together seamlessly.",
        metrics: [
          { label: "GitHub Stars", value: "1.6k+" },
          { label: "WCAG Score", value: "AAA/AA" },
          { label: "Zero Deps", value: "11 KB" },
        ],
        stack: ["TypeScript", "OKLCH", "GLSL", "Tailwind CSS", "Vite"],
        hologramShape: "prism-cluster",
        primaryHue: "#a78bfa",
        secondaryHue: "#f3c6d3",
        demoUrl: "https://github.com/lakshita321",
        repoUrl: "https://github.com/lakshita321",
        interactivePreset: {
          paramLabel: "Refraction Spin",
          defaultSpeed: 0.85,
          defaultComplexity: 0.9,
        },
      },
    ] as ProjectItem[],
  },

  achievements: {
    eyebrow: "Chapter 06 — Recognition",
    title: "Milestones & Highlights",
    items: [
      {
        id: "webgraphics-award",
        title: "Site of the Month Finalist — Interactive Storytelling",
        issuer: "Creative Web Showcase",
        year: "2026",
        category: "Hackathons & Awards",
        metric: "Top 1% of 1,400 submissions",
        story:
          "Recognized for seamless bidirectional scroll choreography and procedural anime NPR shading without heavy video assets.",
      },
      {
        id: "ai-spatial-hack",
        title: "1st Place — Multimodal Spatial UX Hackathon",
        issuer: "Global AI Builders Summit",
        year: "2025",
        category: "Hackathons & Awards",
        metric: "Winner · 320 competing teams",
        story:
          "Built a voice-and-cursor steered 3D architecture inspector powered by real-time tool calling in under 36 hours.",
      },
      {
        id: "vespera-oss",
        title: "Vespera Prism — 1,600+ GitHub Stars",
        issuer: "Open Source Community",
        year: "2025",
        category: "Open Source & Research",
        metric: "1.6k ★ · 42 contributors",
        story:
          "Adopted by creative dev studios to synchronize OKLCH light/dark UI themes with Three.js lighting rigs.",
      },
      {
        id: "npr-paper",
        title: "Author — Expressive Cel-Shading on the Mobile Web",
        issuer: "Frontend Graphics Journal",
        year: "2024",
        category: "Open Source & Research",
        metric: "18k+ engineering reads",
        story:
          "Detailed guide on replacing heavy rigged FBX/GLB assets with lightweight procedural spline hair & rim-lit shaders.",
      },
      {
        id: "conf-talk",
        title: "Invited Speaker — Designing Emotional 3D Interfaces",
        issuer: "React & WebGL Conf India",
        year: "2025",
        category: "Speaking & Leadership",
        metric: "600+ live attendees",
        story:
          "Demonstrated live how damped spring physics, eye tracking, and reduced-motion fallbacks coexist cleanly in production.",
      },
      {
        id: "mentorship",
        title: "Design-Engineering Guild Lead",
        issuer: "Women in Creative Tech Collective",
        year: "2024 — 2026",
        category: "Speaking & Leadership",
        metric: "120+ mentored builders",
        story:
          "Hosted bi-weekly shader workshops helping frontend developers build their first interactive 3D worlds.",
      },
    ] as AchievementItem[],
  },

  contact: {
    eyebrow: "Chapter 07 — Epilogue",
    title: "Let's build something unforgettable.",
    subtitle:
      "Whether you are shaping an ambitious product, an interactive brand universe, or an AI-native creative tool — send a signal across the observatory.",
    topics: [
      "Creative 3D Engineering",
      "Full-Time Product Role",
      "Applied AI & UX",
      "Speaking & Advisory",
      "Just Saying Hello",
    ],
  },
} as const;
