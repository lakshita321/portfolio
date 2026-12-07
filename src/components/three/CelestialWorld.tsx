"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useObservatory } from "@/context/ObservatoryContext";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  createButterflyWingTexture,
  createStarSparkleTexture,
} from "@/lib/characterTextures";

function smoothBand(value: number, start: number, peakIn: number, peakOut: number, end: number) {
  if (value <= start || value >= end) return 0;
  if (value < peakIn) return (value - start) / Math.max(0.0001, peakIn - start);
  if (value > peakOut) return (end - value) / Math.max(0.0001, end - peakOut);
  return 1;
}

const SKY_VERTEX = /* glsl */ `
  varying vec3 vWorldPos;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const SKY_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uThemeMix;
  uniform float uScroll;
  varying vec3 vWorldPos;

  void main() {
    vec3 dir = normalize(vWorldPos);
    float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);

    // Dark theme: Deep Midnight -> Royal Plum -> Violet-Mint nebula
    vec3 darkBottom = vec3(0.031, 0.027, 0.075);
    vec3 darkMid = vec3(0.075, 0.055, 0.165);
    vec3 darkTop = vec3(0.115, 0.085, 0.245);
    vec3 darkCol = mix(darkBottom, darkMid, smoothstep(0.0, 0.55, h));
    darkCol = mix(darkCol, darkTop, smoothstep(0.45, 1.0, h));

    // Subtle aurora ribbon in midnight mode
    float wave = sin(dir.x * 3.2 + uTime * 0.14 + uScroll * 4.5) * cos(dir.z * 2.5 - uTime * 0.11);
    float auroraMask = smoothstep(0.18, 0.72, h) * (1.0 - smoothstep(0.7, 0.98, h));
    darkCol += vec3(0.14, 0.09, 0.26) * max(0.0, wave) * auroraMask * 0.45;
    darkCol += vec3(0.05, 0.21, 0.17) * max(0.0, -wave) * auroraMask * 0.35;

    // Light theme: Warm Ivory -> Soft Lavender Mist -> Sunlit Mint Horizon
    vec3 lightBottom = vec3(0.955, 0.925, 0.875);
    vec3 lightMid = vec3(0.968, 0.945, 0.925);
    vec3 lightTop = vec3(0.915, 0.890, 0.965);
    vec3 lightCol = mix(lightBottom, lightMid, smoothstep(0.0, 0.52, h));
    lightCol = mix(lightCol, lightTop, smoothstep(0.48, 1.0, h));
    lightCol += vec3(0.015, 0.045, 0.035) * max(0.0, wave) * auroraMask;

    vec3 finalCol = mix(darkCol, lightCol, uThemeMix);
    gl_FragColor = vec4(finalCol, 1.0);
  }
`;

interface ButterflySeed {
  radius: number;
  speed: number;
  yOffset: number;
  phase: number;
  scale: number;
  hue: string;
}

export function CelestialWorld() {
  const {
    theme,
    reducedMotion,
    scrollProgressRef,
    activeSkillCategory,
    activeProjectId,
    projectSimSpeed,
    projectSimComplexity,
    reaction,
  } = useObservatory();

  const { size } = useThree();
  const isMobile = size.width < 768;

  const skyMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const skyUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uThemeMix: { value: theme === "light" ? 1 : 0 },
      uScroll: { value: 0 },
    }),
    // Intentionally initialize once; live lerp runs via skyMaterialRef.current.uniforms
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const starTexture = useMemo(() => createStarSparkleTexture(), []);
  const wingTexture = useMemo(() => createButterflyWingTexture(), []);

  const astrolabeGroupRef = useRef<THREE.Group>(null);
  const starsRef = useRef<THREE.Points>(null);
  const butterfliesGroupRef = useRef<THREE.Group>(null);
  const skillRingsGroupRef = useRef<THREE.Group>(null);
  const projectArtifactGroupRef = useRef<THREE.Group>(null);
  const projectCoreMeshRef = useRef<THREE.Mesh>(null);
  const projectCageMeshRef = useRef<THREE.Mesh>(null);
  const achievementGroupRef = useRef<THREE.Group>(null);

  const reactionBurstRef = useRef(0);
  const lastReactionTs = useRef(0);

  useEffect(() => {
    if (reaction.timestamp > lastReactionTs.current) {
      lastReactionTs.current = reaction.timestamp;
      reactionBurstRef.current = 1.0;
    }
  }, [reaction]);

  // Deterministic starfield buffer geometry (pure across renders)
  const starCount = isMobile ? 65 : 150;
  const starGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color("#faf5eb"),
      new THREE.Color("#c4a7ff"),
      new THREE.Color("#6ee7b7"),
      new THREE.Color("#f3c6d3"),
    ];

    const fract = (n: number) => n - Math.floor(n);

    for (let i = 0; i < starCount; i++) {
      const h1 = fract(Math.sin((i + 1) * 127.1) * 43758.5453);
      const h2 = fract(Math.sin((i + 1) * 269.5) * 43758.5453);
      const h3 = fract(Math.sin((i + 1) * 419.2) * 43758.5453);

      const r = 3.2 + h1 * 11.5;
      const theta = h2 * Math.PI * 2;
      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = (h3 - 0.5) * 9.5;
      positions[i * 3 + 2] = -Math.abs(Math.sin(theta) * r) + 1.5;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geom;
  }, [starCount]);

  useEffect(() => {
    return () => {
      starGeometry.dispose();
    };
  }, [starGeometry]);

  // Butterfly swarm seeds
  const butterflies = useMemo<ButterflySeed[]>(() => {
    const count = isMobile ? 7 : 12;
    const hues = ["#c4a7ff", "#6ee7b7", "#f3c6d3", "#e8dcff", "#9df3d2"];
    return Array.from({ length: count }, (_, i) => ({
      radius: 1.35 + (i % 4) * 0.55,
      speed: 0.28 + (i % 5) * 0.08,
      yOffset: -0.45 + (i % 6) * 0.34,
      phase: (i / count) * Math.PI * 2,
      scale: 0.08 + (i % 3) * 0.025,
      hue: hues[i % hues.length],
    }));
  }, [isMobile]);

  const activeProject = useMemo(
    () =>
      PORTFOLIO_DATA.projects.items.find((p) => p.id === activeProjectId) ||
      PORTFOLIO_DATA.projects.items[0],
    [activeProjectId]
  );

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const motion = reducedMotion ? 0.15 : 1.0;
    const p = scrollProgressRef.current;

    // 1. Update atmospheric sky shader uniforms via ref
    if (skyMaterialRef.current) {
      const u = skyMaterialRef.current.uniforms;
      u.uTime.value = t * motion;
      u.uScroll.value = p;
      const targetMix = theme === "light" ? 1.0 : 0.0;
      u.uThemeMix.value = THREE.MathUtils.lerp(u.uThemeMix.value, targetMix, dt * 3.2);
    }

    reactionBurstRef.current = Math.max(0, reactionBurstRef.current - dt * 0.65);

    // 2. Astrolabe background orbital rings rotate with scroll + gentle drift
    if (astrolabeGroupRef.current) {
      astrolabeGroupRef.current.rotation.z = p * Math.PI * 0.8 + t * 0.03 * motion;
      astrolabeGroupRef.current.rotation.y = Math.sin(p * Math.PI * 2) * 0.25;
      astrolabeGroupRef.current.position.y = 0.2 + (p - 0.5) * -0.4;
    }

    // 3. Starfield parallax drift
    if (starsRef.current) {
      starsRef.current.rotation.y = t * 0.015 * motion + p * 0.35;
      starsRef.current.position.y = (p - 0.5) * 1.4;
    }

    // 4. Fluttering 3D butterflies along organic orbital splines
    if (butterfliesGroupRef.current) {
      butterfliesGroupRef.current.children.forEach((child, idx) => {
        const seed = butterflies[idx];
        if (!seed) return;
        const burst = reactionBurstRef.current;
        const orbitAngle = t * seed.speed * motion + seed.phase + p * 3.0 + burst * 2.2;
        const r = seed.radius + burst * 0.45 + Math.sin(t * 0.9 + idx) * 0.2;
        const x = Math.cos(orbitAngle) * r + (isMobile ? 0 : Math.sin(p * Math.PI * 3) * 0.6);
        const z = Math.sin(orbitAngle) * r * 0.65 - 0.4;
        const y = seed.yOffset + Math.sin(t * 1.4 + seed.phase) * 0.24 + burst * 0.35;

        child.position.set(x, y, z);
        child.rotation.y = -orbitAngle + Math.PI * 0.5;
        child.rotation.z = Math.sin(t * 2.2 + seed.phase) * 0.18;

        // Wing flap animation on child[0] (left wing) & child[1] (right wing)
        const flap = Math.sin(t * (9.5 + (idx % 3) * 1.6) * motion + seed.phase) * 0.85;
        if (child.children[0]) child.children[0].rotation.y = flap;
        if (child.children[1]) child.children[1].rotation.y = -flap;
      });
    }

    // 5. Skills Constellation Rings (active around p in [0.22, 0.50])
    if (skillRingsGroupRef.current) {
      const skillVis = smoothBand(p, 0.18, 0.28, 0.44, 0.52);
      const targetScale = Math.max(0.001, skillVis);
      skillRingsGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(skillRingsGroupRef.current.scale.x, targetScale, dt * 6)
      );
      skillRingsGroupRef.current.visible = skillRingsGroupRef.current.scale.x > 0.02;

      const xPos = isMobile ? 0 : 0.95;
      skillRingsGroupRef.current.position.set(xPos, 0.05, -0.2);

      const categoryOrder = ["creative-3d", "frontend", "ai", "systems"];
      skillRingsGroupRef.current.children.forEach((ringMesh, i) => {
        const cat = categoryOrder[i];
        const isSelected = activeSkillCategory === "all" || activeSkillCategory === cat;
        const speed = (i % 2 === 0 ? 1 : -1) * (0.28 + i * 0.08) * motion;
        ringMesh.rotation.z += dt * speed;
        const targetRingScale = isSelected ? 1.06 : 0.88;
        ringMesh.scale.setScalar(THREE.MathUtils.lerp(ringMesh.scale.x, targetRingScale, dt * 6));
        const mat = (ringMesh as THREE.Mesh).material as THREE.MeshBasicMaterial;
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, isSelected ? 0.52 : 0.14, dt * 6);
      });
    }

    // 6. Projects Holographic Artifact (active around p in [0.54, 0.82])
    if (projectArtifactGroupRef.current) {
      const projVis = smoothBand(p, 0.52, 0.61, 0.77, 0.84);
      const s = Math.max(0.001, projVis);
      projectArtifactGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(projectArtifactGroupRef.current.scale.x, s, dt * 6)
      );
      projectArtifactGroupRef.current.visible = projectArtifactGroupRef.current.scale.x > 0.02;

      projectArtifactGroupRef.current.position.set(
        isMobile ? 0.0 : -1.02,
        isMobile ? 0.72 : 0.15,
        isMobile ? -0.45 : -0.15
      );

      if (projectCoreMeshRef.current) {
        projectCoreMeshRef.current.rotation.y += dt * 0.75 * projectSimSpeed * motion;
        projectCoreMeshRef.current.rotation.x += dt * 0.42 * projectSimSpeed * motion;
        const pulse = 0.88 + projectSimComplexity * 0.32 + Math.sin(t * 2.1) * 0.04 * motion;
        projectCoreMeshRef.current.scale.setScalar(pulse);
      }
      if (projectCageMeshRef.current) {
        projectCageMeshRef.current.rotation.y -= dt * 0.5 * projectSimSpeed * motion;
        projectCageMeshRef.current.rotation.z += dt * 0.35 * projectSimSpeed * motion;
      }
    }

    // 7. Achievements Crystalline Star Prisms (active around p in [0.74, 0.94])
    if (achievementGroupRef.current) {
      const achVis = smoothBand(p, 0.73, 0.8, 0.89, 0.96);
      const s = Math.max(0.001, achVis);
      achievementGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(achievementGroupRef.current.scale.x, s, dt * 6)
      );
      achievementGroupRef.current.visible = achievementGroupRef.current.scale.x > 0.02;
      achievementGroupRef.current.children.forEach((prism, idx) => {
        prism.rotation.y += dt * (0.4 + idx * 0.12) * motion;
        prism.rotation.x = Math.sin(t * 0.9 + idx) * 0.25;
        prism.position.y = Math.sin(t * 1.1 + idx * 1.3) * 0.16 + (idx - 2) * 0.28;
      });
    }
  });

  const isDark = theme === "dark";
  const ringLavender = isDark ? "#c4a7ff" : "#7c55c7";
  const ringMint = isDark ? "#6ee7b7" : "#129474";
  const ringBlush = isDark ? "#f3c6d3" : "#c75c7a";

  return (
    <group>
      {/* Atmospheric Gradient Sky Dome */}
      <mesh>
        <sphereGeometry args={[28, 32, 24]} />
        <shaderMaterial
          ref={skyMaterialRef}
          vertexShader={SKY_VERTEX}
          fragmentShader={SKY_FRAGMENT}
          uniforms={skyUniforms}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Concentric Celestial Astrolabe Rings */}
      <group ref={astrolabeGroupRef} position={[0, 0.2, -2.5]}>
        <mesh rotation={[0.45, 0.2, 0]}>
          <torusGeometry args={[2.8, 0.011, 12, 120]} />
          <meshBasicMaterial color={ringLavender} transparent opacity={isDark ? 0.28 : 0.2} />
        </mesh>
        <mesh rotation={[-0.38, -0.35, 0.4]}>
          <torusGeometry args={[3.55, 0.009, 12, 120]} />
          <meshBasicMaterial color={ringMint} transparent opacity={isDark ? 0.22 : 0.18} />
        </mesh>
        <mesh rotation={[0.75, -0.2, 0.2]}>
          <torusGeometry args={[4.4, 0.007, 12, 120]} />
          <meshBasicMaterial color={ringBlush} transparent opacity={isDark ? 0.16 : 0.14} />
        </mesh>
      </group>

      {/* 4-Point Twinkling Starlight Field */}
      <points ref={starsRef} geometry={starGeometry}>
        <pointsMaterial
          map={starTexture}
          size={isMobile ? 0.22 : 0.26}
          vertexColors
          transparent
          alphaTest={0.01}
          depthWrite={false}
          opacity={isDark ? 0.92 : 0.65}
          blending={isDark ? THREE.AdditiveBlending : THREE.NormalBlending}
        />
      </points>

      {/* Fluttering Bioluminescent Butterflies */}
      <group ref={butterfliesGroupRef}>
        {butterflies.map((b, i) => (
          <group key={`bf-${i}`} scale={b.scale}>
            {/* Left wing */}
            <mesh position={[0.48, 0, 0]}>
              <planeGeometry args={[1, 1.1]} />
              <meshBasicMaterial
                map={wingTexture}
                color={b.hue}
                transparent
                opacity={isDark ? 0.88 : 0.78}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
            {/* Right wing (mirrored) */}
            <mesh position={[-0.48, 0, 0]} scale={[-1, 1, 1]}>
              <planeGeometry args={[1, 1.1]} />
              <meshBasicMaterial
                map={wingTexture}
                color={b.hue}
                transparent
                opacity={isDark ? 0.88 : 0.78}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Section 3: Skills Orbital Rings around Lakshita */}
      <group ref={skillRingsGroupRef} scale={0.001}>
        <mesh rotation={[1.15, 0.25, 0]}>
          <torusGeometry args={[1.28, 0.014, 12, 84]} />
          <meshBasicMaterial color={ringLavender} transparent opacity={0.45} />
        </mesh>
        <mesh rotation={[0.92, -0.45, 0.3]}>
          <torusGeometry args={[1.56, 0.012, 12, 84]} />
          <meshBasicMaterial color={ringMint} transparent opacity={0.45} />
        </mesh>
        <mesh rotation={[1.38, 0.4, -0.25]}>
          <torusGeometry args={[1.82, 0.011, 12, 84]} />
          <meshBasicMaterial color={ringBlush} transparent opacity={0.42} />
        </mesh>
        <mesh rotation={[0.7, 0.12, 0.5]}>
          <torusGeometry args={[2.06, 0.01, 12, 84]} />
          <meshBasicMaterial color={isDark ? "#93c5fd" : "#4f46e5"} transparent opacity={0.35} />
        </mesh>
      </group>

      {/* Section 5: Projects Interactive Holographic Artifact */}
      <group ref={projectArtifactGroupRef} scale={0.001}>
        <mesh ref={projectCoreMeshRef}>
          {activeProject.hologramShape === "torus-knot" && (
            <torusKnotGeometry args={[0.38, 0.11, 110, 20]} />
          )}
          {activeProject.hologramShape === "icosa-lattice" && (
            <icosahedronGeometry args={[0.5, 1]} />
          )}
          {activeProject.hologramShape === "gyro-rings" && (
            <torusGeometry args={[0.45, 0.08, 18, 64]} />
          )}
          {activeProject.hologramShape === "prism-cluster" && (
            <octahedronGeometry args={[0.52, 0]} />
          )}
          <meshPhysicalMaterial
            color={activeProject.primaryHue}
            emissive={activeProject.secondaryHue}
            emissiveIntensity={isDark ? 0.38 : 0.22}
            roughness={0.14}
            metalness={0.25}
            wireframe={activeProject.hologramShape === "icosa-lattice"}
            clearcoat={0.9}
          />
        </mesh>

        <mesh ref={projectCageMeshRef}>
          <icosahedronGeometry args={[0.72, 0]} />
          <meshBasicMaterial
            color={activeProject.secondaryHue}
            wireframe
            transparent
            opacity={isDark ? 0.32 : 0.25}
          />
        </mesh>
      </group>

      {/* Section 6: Achievements Crystalline Star Prisms */}
      <group ref={achievementGroupRef} position={[-0.95, 0.2, -1.2]} scale={0.001}>
        {[-1.5, -0.7, 0.35, 1.35, 2.0].map((px, idx) => (
          <mesh key={`prism-${idx}`} position={[px, 0, -0.4 - (idx % 2) * 0.6]}>
            <octahedronGeometry args={[0.14 + (idx % 2) * 0.05, 0]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? ringLavender : ringMint}
              emissive={idx % 2 === 0 ? ringLavender : ringMint}
              emissiveIntensity={isDark ? 0.55 : 0.28}
              roughness={0.12}
              metalness={0.4}
              transparent
              opacity={0.82}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
