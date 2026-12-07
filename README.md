# Lakshita Pandey — Immersive 3D Personal Portfolio

An interactive 3D celestial observatory portfolio crafted for **Lakshita Pandey**, built with Next.js, TypeScript, Tailwind CSS, Three.js / React Three Fiber, GSAP ScrollTrigger, and Framer Motion.

## Creative & Technical Highlights

- **Procedural 3D Anime Character Rig**: Custom sculpted anime head, 2K canvas-painted iris & blush textures, tapered curved bangs, cascading multi-layer hair with spring-lag physics, twin blush hairpins, cozy cream knit sweater with chest butterfly emblem, cursor gaze tracking, organic blinking/breathing, and 7 scroll-choreographed poses.
- **Bidirectional Cinematic Scroll World**: GSAP ScrollTrigger drives seamless camera choreography, orbital astrolabe rings, fluttering 3D butterflies, section-specific 3D skill orbits, morphing holographic project artifacts, and crystalline milestone prisms — reversing smoothly on upward scroll.
- **Dual Intentional Themes**: Smoothly transitions both HTML glass UI tokens and WebGL sky shaders/lighting between **Nocturne** (deep midnight, celestial lavender, moonlit mint) and **Daylight** (warm ivory, royal iris, botanical emerald).
- **Accessibility & Resilience**: Honors `prefers-reduced-motion` (plus manual HUD toggle), provides adaptive DPR & particle budgets across desktop and mobile, and includes a graceful non-WebGL celestial fallback.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **3D & Shaders**: Three.js, React Three Fiber (`@react-three/fiber`), `@react-three/drei`, Custom GLSL
- **Motion & Scroll**: GSAP (`ScrollTrigger`), Framer Motion
- **Styling**: Tailwind CSS v4, `Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to enter the observatory.

### Production Build & Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Customizing Content

All biographical copy, skills, timeline roles, projects, achievements, and contact links live in [`src/data/portfolio.ts`](./src/data/portfolio.ts).
