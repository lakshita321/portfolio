"use client";

import React, { useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useObservatory } from "@/context/ObservatoryContext";
import { SECTION_CHOREOGRAPHY } from "@/data/portfolio";
import { AnimeCharacter } from "./AnimeCharacter";
import { CelestialWorld } from "./CelestialWorld";

function sampleCameraChoreography(p: number) {
  const clamped = THREE.MathUtils.clamp(p, 0, 1);
  const centers = SECTION_CHOREOGRAPHY.map(
    (s) => (s.scrollRange[0] + s.scrollRange[1]) * 0.5
  );

  let idxA = 0;
  let idxB = 0;
  let t = 0;

  if (clamped <= centers[0]) {
    idxA = 0;
    idxB = 0;
  } else if (clamped >= centers[centers.length - 1]) {
    idxA = centers.length - 1;
    idxB = centers.length - 1;
  } else {
    for (let i = 0; i < centers.length - 1; i++) {
      if (clamped >= centers[i] && clamped <= centers[i + 1]) {
        idxA = i;
        idxB = i + 1;
        const rawT = (clamped - centers[i]) / Math.max(0.0001, centers[i + 1] - centers[i]);
        t = rawT * rawT * (3 - 2 * rawT);
        break;
      }
    }
  }

  const a = SECTION_CHOREOGRAPHY[idxA];
  const b = SECTION_CHOREOGRAPHY[idxB];
  const lerp = THREE.MathUtils.lerp;

  return {
    pos: [
      lerp(a.cameraPos[0], b.cameraPos[0], t),
      lerp(a.cameraPos[1], b.cameraPos[1], t),
      lerp(a.cameraPos[2], b.cameraPos[2], t),
    ] as [number, number, number],
    lookAt: [
      lerp(a.cameraLookAt[0], b.cameraLookAt[0], t),
      lerp(a.cameraLookAt[1], b.cameraLookAt[1], t),
      lerp(a.cameraLookAt[2], b.cameraLookAt[2], t),
    ] as [number, number, number],
  };
}

function CameraAndLightingRig() {
  const { theme, reducedMotion, scrollProgressRef, pointerRef } = useObservatory();
  const { size } = useThree();
  const lookTargetRef = useRef(new THREE.Vector3(0.22, 0.34, 0));
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const lavenderRimRef = useRef<THREE.PointLight>(null);
  const mintRimRef = useRef<THREE.PointLight>(null);

  const isMobile = size.width < 768;

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const p = scrollProgressRef.current;
    const camTarget = sampleCameraChoreography(p);
    const motion = reducedMotion ? 0.2 : 1.0;

    const px = pointerRef.current.active ? pointerRef.current.x : 0;
    const py = pointerRef.current.active ? pointerRef.current.y : 0;

    // Responsive camera pullback & vertical offset on mobile so character sits cleanly in upper sanctuary
    const targetPosX = (isMobile ? 0 : camTarget.pos[0]) + px * 0.14 * motion;
    const targetPosY = camTarget.pos[1] + (isMobile ? 0.12 : 0) + py * 0.08 * motion;
    const targetPosZ = camTarget.pos[2] + (isMobile ? 1.15 : 0);

    const cam = state.camera;
    const nx = THREE.MathUtils.lerp(cam.position.x, targetPosX, dt * 4.2);
    const ny = THREE.MathUtils.lerp(cam.position.y, targetPosY, dt * 4.2);
    const nz = THREE.MathUtils.lerp(cam.position.z, targetPosZ, dt * 4.2);
    cam.position.set(nx, ny, nz);

    const lookX = isMobile ? 0 : camTarget.lookAt[0];
    const lookY = camTarget.lookAt[1] - (isMobile ? 0.08 : 0);
    lookTargetRef.current.x = THREE.MathUtils.lerp(lookTargetRef.current.x, lookX, dt * 4.5);
    lookTargetRef.current.y = THREE.MathUtils.lerp(lookTargetRef.current.y, lookY, dt * 4.5);
    lookTargetRef.current.z = THREE.MathUtils.lerp(lookTargetRef.current.z, camTarget.lookAt[2], dt * 4.5);
    cam.lookAt(lookTargetRef.current);

    // Smooth atmospheric lighting transition between Nocturne & Morning Conservatory
    const isDark = theme === "dark";
    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        isDark ? 0.72 : 1.15,
        dt * 4
      );
    }
    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        keyLightRef.current.intensity,
        isDark ? 1.45 : 1.85,
        dt * 4
      );
    }
    if (lavenderRimRef.current) {
      lavenderRimRef.current.intensity = THREE.MathUtils.lerp(
        lavenderRimRef.current.intensity,
        isDark ? 4.8 : 2.6,
        dt * 4
      );
    }
    if (mintRimRef.current) {
      mintRimRef.current.intensity = THREE.MathUtils.lerp(
        mintRimRef.current.intensity,
        isDark ? 3.4 : 2.1,
        dt * 4
      );
    }
  });

  const isDark = theme === "dark";

  return (
    <>
      <fogExp2 attach="fog" args={[isDark ? "#0b0918" : "#f5efe6", isDark ? 0.045 : 0.032]} />
      <ambientLight ref={ambientRef} intensity={0.75} color={isDark ? "#ede4ff" : "#fffcf6"} />
      <hemisphereLight
        args={[isDark ? "#d8c4ff" : "#fff9f0", isDark ? "#1a1430" : "#e3d6eb", isDark ? 0.65 : 0.85]}
      />
      <directionalLight
        ref={keyLightRef}
        position={[2.8, 3.6, 4.2]}
        intensity={1.55}
        color="#fff6eb"
      />
      {/* Lavender back-left rim light */}
      <pointLight
        ref={lavenderRimRef}
        position={[-2.6, 1.8, -1.8]}
        intensity={4.6}
        distance={11}
        color="#c4a7ff"
      />
      {/* Soft Emerald / Mint side rim light */}
      <pointLight
        ref={mintRimRef}
        position={[2.9, 0.8, -1.2]}
        intensity={3.2}
        distance={10}
        color="#6ee7b7"
      />
      {/* Gentle rose fill beneath face */}
      <pointLight position={[0, -0.5, 2.2]} intensity={1.15} distance={6} color="#f3c6d3" />
    </>
  );
}

export default function ObservatoryScene() {
  const { setSceneReady } = useObservatory();
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={[1, 1.85]}
        camera={{ fov: 38, near: 0.1, far: 80, position: [0, 0.42, 4.35] }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: false,
        }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.06;
          setSceneReady(true);
        }}
      >
        <CameraAndLightingRig />
        <CelestialWorld />
        <AnimeCharacter />
      </Canvas>
    </div>
  );
}
