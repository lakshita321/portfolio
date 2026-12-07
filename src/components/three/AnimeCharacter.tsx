"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useObservatory } from "@/context/ObservatoryContext";
import { SECTION_CHOREOGRAPHY } from "@/data/portfolio";
import {
  createAnimeFaceTexture,
  createAnimeHairTexture,
  createAnimeIrisTexture,
  createButterflyEmblemTexture,
  createSweaterBumpTexture,
  createSweaterKnitTexture,
  createToonGradientMap,
} from "@/lib/characterTextures";
import {
  createEyebrowGeometry,
  createEyelashArcGeometry,
  createHairStrandGeometry,
  createPleatedSkirtGeometry,
  createSculptedAnimeHeadGeometry,
  createSweaterTorsoGeometry,
} from "@/lib/characterGeometry";

interface PoseTarget {
  spineX: number;
  spineY: number;
  spineZ: number;
  headTiltZ: number;
  rShoulder: [number, number, number];
  rElbow: [number, number, number];
  rHand: [number, number, number];
  lShoulder: [number, number, number];
  lElbow: [number, number, number];
  lHand: [number, number, number];
}

// 7 section poses matching the 7 chapters of SECTION_CHOREOGRAPHY
const POSE_KEYFRAMES: PoseTarget[] = [
  // 01 Hero: Reference-inspired gentle cheek-cradle pose
  {
    spineX: 0.04,
    spineY: -0.06,
    spineZ: -0.03,
    headTiltZ: 0.09,
    rShoulder: [-0.88, -0.22, -0.34],
    rElbow: [-1.58, 0.18, 0.36],
    rHand: [0.15, 0.1, 0.2],
    lShoulder: [-0.18, 0.08, 0.16],
    lElbow: [-0.46, 0.0, -0.1],
    lHand: [0.05, 0.0, -0.08],
  },
  // 02 About: Thoughtful hand near chest butterfly emblem
  {
    spineX: 0.05,
    spineY: 0.08,
    spineZ: 0.02,
    headTiltZ: -0.06,
    rShoulder: [-0.42, 0.32, -0.14],
    rElbow: [-1.32, 0.48, 0.32],
    rHand: [0.1, -0.18, 0.1],
    lShoulder: [-0.22, -0.1, 0.18],
    lElbow: [-0.52, -0.08, -0.1],
    lHand: [0.08, 0.0, -0.06],
  },
  // 03 Skills: Open conductor pose guiding the 3D orbital rings
  {
    spineX: -0.03,
    spineY: 0.0,
    spineZ: 0.0,
    headTiltZ: 0.04,
    rShoulder: [-0.58, -0.34, -0.62],
    rElbow: [-0.72, -0.24, 0.22],
    rHand: [-0.24, 0.25, 0.12],
    lShoulder: [-0.64, 0.36, 0.64],
    lElbow: [-0.76, 0.24, -0.22],
    lHand: [-0.24, -0.25, -0.12],
  },
  // 04 Experience: Storyteller presenting milestones along spine
  {
    spineX: 0.04,
    spineY: 0.12,
    spineZ: -0.02,
    headTiltZ: -0.05,
    rShoulder: [-0.22, 0.08, -0.18],
    rElbow: [-0.45, 0.06, 0.08],
    rHand: [0.06, 0.0, 0.0],
    lShoulder: [-0.78, 0.28, 0.36],
    lElbow: [-0.95, -0.15, -0.18],
    lHand: [-0.25, -0.18, 0.08],
  },
  // 05 Projects: Framing active 3D holographic showcase artifact
  {
    spineX: 0.02,
    spineY: -0.14,
    spineZ: 0.02,
    headTiltZ: 0.06,
    rShoulder: [-0.68, -0.32, -0.4],
    rElbow: [-0.92, -0.28, 0.18],
    rHand: [-0.18, 0.12, 0.12],
    lShoulder: [-0.45, 0.16, 0.24],
    lElbow: [-0.72, 0.08, -0.16],
    lHand: [0.08, -0.08, 0.04],
  },
  // 06 Achievements: Poised upward gaze in starlight celebration
  {
    spineX: -0.04,
    spineY: 0.06,
    spineZ: 0.02,
    headTiltZ: -0.07,
    rShoulder: [-0.36, 0.14, -0.24],
    rElbow: [-0.84, 0.24, 0.22],
    rHand: [0.12, 0.08, 0.1],
    lShoulder: [-0.52, -0.12, 0.42],
    lElbow: [-0.96, 0.1, -0.18],
    lHand: [-0.15, -0.12, 0.06],
  },
  // 07 Contact: Warm interactive wave & welcoming smile
  {
    spineX: 0.03,
    spineY: -0.04,
    spineZ: -0.02,
    headTiltZ: 0.08,
    rShoulder: [-0.24, 0.06, -0.2],
    rElbow: [-0.44, 0.05, 0.06],
    rHand: [0.05, 0.0, 0.0],
    lShoulder: [-0.42, 0.15, 2.15],
    lElbow: [-0.34, 0.12, 0.42],
    lHand: [0.0, 0.18, 0.12],
  },
];

function sampleChoreographyPose(p: number): {
  pos: [number, number, number];
  rotY: number;
  pose: PoseTarget;
} {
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
        // Smoothstep easing for zero abrupt jumps
        t = rawT * rawT * (3 - 2 * rawT);
        break;
      }
    }
  }

  const cA = SECTION_CHOREOGRAPHY[idxA];
  const cB = SECTION_CHOREOGRAPHY[idxB];
  const pA = POSE_KEYFRAMES[idxA];
  const pB = POSE_KEYFRAMES[idxB];

  const lerp = THREE.MathUtils.lerp;
  const lerp3 = (a: [number, number, number], b: [number, number, number]): [number, number, number] => [
    lerp(a[0], b[0], t),
    lerp(a[1], b[1], t),
    lerp(a[2], b[2], t),
  ];

  return {
    pos: lerp3(cA.characterPos, cB.characterPos),
    rotY: lerp(cA.characterRotY, cB.characterRotY, t),
    pose: {
      spineX: lerp(pA.spineX, pB.spineX, t),
      spineY: lerp(pA.spineY, pB.spineY, t),
      spineZ: lerp(pA.spineZ, pB.spineZ, t),
      headTiltZ: lerp(pA.headTiltZ, pB.headTiltZ, t),
      rShoulder: lerp3(pA.rShoulder, pB.rShoulder),
      rElbow: lerp3(pA.rElbow, pB.rElbow),
      rHand: lerp3(pA.rHand, pB.rHand),
      lShoulder: lerp3(pA.lShoulder, pB.lShoulder),
      lElbow: lerp3(pA.lElbow, pB.lElbow),
      lHand: lerp3(pA.lHand, pB.lHand),
    },
  };
}

export function AnimeCharacter() {
  const {
    theme,
    reducedMotion,
    scrollProgressRef,
    scrollVelocityRef,
    pointerRef,
    triggerReaction,
    reaction,
    characterHovered,
    setCharacterHovered,
  } = useObservatory();

  const { size } = useThree();

  // Rig group refs
  const rootRef = useRef<THREE.Group>(null);
  const bodyBounceRef = useRef<THREE.Group>(null);
  const spineRef = useRef<THREE.Group>(null);
  const neckRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  const leftIrisRef = useRef<THREE.Group>(null);
  const rightIrisRef = useRef<THREE.Group>(null);
  const leftUpperLidRef = useRef<THREE.Group>(null);
  const rightUpperLidRef = useRef<THREE.Group>(null);
  const leftBrowRef = useRef<THREE.Mesh>(null);
  const rightBrowRef = useRef<THREE.Mesh>(null);
  const mouthRef = useRef<THREE.Group>(null);

  // Hair physics refs
  const bangsRef = useRef<THREE.Group>(null);
  const leftSideHairRef = useRef<THREE.Group>(null);
  const rightSideHairRef = useRef<THREE.Group>(null);
  const backHairCenterRef = useRef<THREE.Group>(null);
  const backHairLeftRef = useRef<THREE.Group>(null);
  const backHairRightRef = useRef<THREE.Group>(null);

  // Arm & hand joints
  const rShoulderRef = useRef<THREE.Group>(null);
  const rElbowRef = useRef<THREE.Group>(null);
  const rHandRef = useRef<THREE.Group>(null);
  const lShoulderRef = useRef<THREE.Group>(null);
  const lElbowRef = useRef<THREE.Group>(null);
  const lHandRef = useRef<THREE.Group>(null);

  // Aura ring at feet
  const auraRingRef = useRef<THREE.Mesh>(null);
  const reactionHaloRef = useRef<THREE.Mesh>(null);

  // Blink state
  const blinkStateRef = useRef({
    nextBlinkAt: 2.2,
    blinking: false,
    progress: 0,
    doubleBlink: false,
  });

  // Smoothed spring state
  const smoothPointer = useRef({ x: 0, y: 0 });
  const hairVel = useRef({ swayX: 0, swayZ: 0 });
  const lastReactionTime = useRef(0);
  const waveBurstRef = useRef(0);

  useEffect(() => {
    if (reaction.timestamp > lastReactionTime.current) {
      lastReactionTime.current = reaction.timestamp;
      waveBurstRef.current = 1.0;
    }
  }, [reaction]);

  // Memoized procedural textures & sculpted geometries
  const assets = useMemo(() => {
    const gradientMap = createToonGradientMap();
    const faceTex = createAnimeFaceTexture();
    const irisTex = createAnimeIrisTexture();
    const hairTex = createAnimeHairTexture();
    const sweaterTex = createSweaterKnitTexture();
    const sweaterBump = createSweaterBumpTexture();
    const butterflyTex = createButterflyEmblemTexture();

    const headGeom = createSculptedAnimeHeadGeometry();
    const torsoGeom = createSweaterTorsoGeometry();
    const skirtGeom = createPleatedSkirtGeometry();
    const lashLeftGeom = createEyelashArcGeometry(-1);
    const lashRightGeom = createEyelashArcGeometry(1);
    const browLeftGeom = createEyebrowGeometry(-1);
    const browRightGeom = createEyebrowGeometry(1);

    // Smile curve
    const smileCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.028, 0.004, -0.002),
      new THREE.Vector3(0, -0.005, 0.004),
      new THREE.Vector3(0.028, 0.004, -0.002),
    ]);
    const mouthGeom = new THREE.TubeGeometry(smileCurve, 14, 0.0038, 6, false);

    // Wispy forehead bangs (7 overlapping asymmetric locks)
    const bangGeoms = [
      createHairStrandGeometry(
        [
          [-0.14, 0.25, 0.16],
          [-0.18, 0.16, 0.28],
          [-0.16, 0.04, 0.315],
        ],
        0.042,
        0.015
      ),
      createHairStrandGeometry(
        [
          [-0.08, 0.28, 0.18],
          [-0.1, 0.17, 0.315],
          [-0.08, 0.035, 0.335],
        ],
        0.038,
        0.014
      ),
      createHairStrandGeometry(
        [
          [-0.03, 0.29, 0.19],
          [-0.035, 0.17, 0.325],
          [-0.022, 0.02, 0.342],
        ],
        0.03,
        0.012
      ),
      createHairStrandGeometry(
        [
          [0.018, 0.295, 0.19],
          [0.02, 0.18, 0.326],
          [0.014, 0.038, 0.342],
        ],
        0.032,
        0.012
      ),
      createHairStrandGeometry(
        [
          [0.075, 0.28, 0.18],
          [0.085, 0.175, 0.318],
          [0.068, 0.04, 0.335],
        ],
        0.036,
        0.013
      ),
      createHairStrandGeometry(
        [
          [0.135, 0.25, 0.16],
          [0.168, 0.16, 0.286],
          [0.155, 0.035, 0.312],
        ],
        0.042,
        0.015
      ),
      createHairStrandGeometry(
        [
          [0.19, 0.21, 0.12],
          [0.245, 0.1, 0.235],
          [0.235, -0.04, 0.26],
        ],
        0.048,
        0.017
      ),
    ];

    // Cheek framing sidelocks (right & left)
    const rightSidelocks = [
      createHairStrandGeometry(
        [
          [-0.25, 0.22, 0.06],
          [-0.34, 0.02, 0.16],
          [-0.31, -0.22, 0.22],
          [-0.22, -0.44, 0.22],
        ],
        0.056,
        0.022
      ),
      createHairStrandGeometry(
        [
          [-0.29, 0.16, -0.02],
          [-0.37, -0.08, 0.08],
          [-0.34, -0.34, 0.16],
          [-0.26, -0.58, 0.18],
        ],
        0.062,
        0.024
      ),
    ];

    const leftSidelocks = [
      createHairStrandGeometry(
        [
          [0.25, 0.22, 0.06],
          [0.34, 0.02, 0.16],
          [0.31, -0.22, 0.22],
          [0.22, -0.44, 0.22],
        ],
        0.056,
        0.022
      ),
      createHairStrandGeometry(
        [
          [0.29, 0.16, -0.02],
          [0.37, -0.08, 0.08],
          [0.34, -0.34, 0.16],
          [0.26, -0.58, 0.18],
        ],
        0.062,
        0.024
      ),
    ];

    // Cascading back hair layers (left, center, right)
    const backLeftGeoms = [
      createHairStrandGeometry(
        [
          [-0.24, 0.22, -0.14],
          [-0.34, -0.12, -0.2],
          [-0.38, -0.48, -0.16],
          [-0.32, -0.82, -0.08],
        ],
        0.095,
        0.036
      ),
      createHairStrandGeometry(
        [
          [-0.14, 0.26, -0.2],
          [-0.21, -0.14, -0.28],
          [-0.24, -0.54, -0.24],
          [-0.19, -0.88, -0.18],
        ],
        0.105,
        0.038
      ),
    ];

    const backCenterGeoms = [
      createHairStrandGeometry(
        [
          [-0.04, 0.28, -0.22],
          [-0.06, -0.15, -0.31],
          [-0.07, -0.56, -0.28],
          [-0.04, -0.92, -0.2],
        ],
        0.115,
        0.042
      ),
      createHairStrandGeometry(
        [
          [0.05, 0.28, -0.22],
          [0.07, -0.15, -0.31],
          [0.08, -0.58, -0.28],
          [0.05, -0.94, -0.21],
        ],
        0.115,
        0.042
      ),
    ];

    const backRightGeoms = [
      createHairStrandGeometry(
        [
          [0.14, 0.26, -0.2],
          [0.21, -0.14, -0.28],
          [0.25, -0.54, -0.24],
          [0.2, -0.88, -0.16],
        ],
        0.105,
        0.038
      ),
      createHairStrandGeometry(
        [
          [0.24, 0.22, -0.14],
          [0.34, -0.12, -0.2],
          [0.39, -0.48, -0.15],
          [0.33, -0.8, -0.06],
        ],
        0.095,
        0.036
      ),
    ];

    // Back crown dome
    const hairCapGeom = new THREE.SphereGeometry(0.362, 40, 32, 0, Math.PI * 2, 0, Math.PI * 0.68);
    hairCapGeom.rotateX(-0.22);

    return {
      gradientMap,
      faceTex,
      irisTex,
      hairTex,
      sweaterTex,
      sweaterBump,
      butterflyTex,
      headGeom,
      torsoGeom,
      skirtGeom,
      lashLeftGeom,
      lashRightGeom,
      browLeftGeom,
      browRightGeom,
      mouthGeom,
      bangGeoms,
      rightSidelocks,
      leftSidelocks,
      backLeftGeoms,
      backCenterGeoms,
      backRightGeoms,
      hairCapGeom,
    };
  }, []);

  // Materials sensitive to Dark/Light theme emissive atmosphere
  const materials = useMemo(() => {
    const isDark = theme === "dark";
    const skinMat = new THREE.MeshToonMaterial({
      map: assets.faceTex,
      gradientMap: assets.gradientMap,
      color: new THREE.Color("#ffffff"),
      emissive: new THREE.Color(isDark ? "#281822" : "#221514"),
      emissiveIntensity: isDark ? 0.22 : 0.14,
    });

    const bodySkinMat = new THREE.MeshToonMaterial({
      gradientMap: assets.gradientMap,
      color: new THREE.Color("#fcebe1"),
      emissive: new THREE.Color(isDark ? "#281822" : "#221514"),
      emissiveIntensity: isDark ? 0.22 : 0.14,
    });

    const hairMat = new THREE.MeshStandardMaterial({
      map: assets.hairTex,
      color: new THREE.Color("#362926"),
      roughness: 0.44,
      metalness: 0.08,
      emissive: new THREE.Color(isDark ? "#1a1126" : "#181012"),
      emissiveIntensity: 0.22,
    });

    const sweaterMat = new THREE.MeshStandardMaterial({
      map: assets.sweaterTex,
      bumpMap: assets.sweaterBump,
      bumpScale: 0.008,
      color: new THREE.Color("#f4eee4"),
      roughness: 0.88,
      metalness: 0.02,
      emissive: new THREE.Color(isDark ? "#1d162c" : "#1c1814"),
      emissiveIntensity: isDark ? 0.18 : 0.08,
    });

    const cuffMat = new THREE.MeshStandardMaterial({
      map: assets.sweaterTex,
      bumpMap: assets.sweaterBump,
      bumpScale: 0.014,
      color: new THREE.Color("#ebe2d6"),
      roughness: 0.92,
      metalness: 0.02,
    });

    const skirtMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(isDark ? "#2a203e" : "#433463"),
      roughness: 0.65,
      metalness: 0.05,
      emissive: new THREE.Color(isDark ? "#1c1330" : "#251a3b"),
      emissiveIntensity: 0.2,
    });

    const hairpinMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#f4cad4"),
      roughness: 0.24,
      metalness: 0.18,
      emissive: new THREE.Color("#e89eb2"),
      emissiveIntensity: 0.24,
    });

    const lashMat = new THREE.MeshBasicMaterial({ color: "#231918" });
    const scleraMat = new THREE.MeshBasicMaterial({ color: "#fffdfb" });
    const irisMat = new THREE.MeshBasicMaterial({
      map: assets.irisTex,
      transparent: true,
    });
    const mouthMat = new THREE.MeshBasicMaterial({ color: "#b66d66" });
    const shoeMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#292038"),
      roughness: 0.38,
      metalness: 0.15,
    });

    return {
      skinMat,
      bodySkinMat,
      hairMat,
      sweaterMat,
      cuffMat,
      skirtMat,
      hairpinMat,
      lashMat,
      scleraMat,
      irisMat,
      mouthMat,
      shoeMat,
    };
  }, [assets, theme]);

  // Clean up materials on theme change / unmount
  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [materials]);

  // Responsive factor helper
  const isMobile = size.width < 768;
  const isTablet = size.width >= 768 && size.width < 1024;

  // Main 60fps animation loop
  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const elapsed = state.clock.elapsedTime;
    const motionScale = reducedMotion ? 0.18 : 1.0;

    // 1. Sample scroll choreography cleanly
    const p = scrollProgressRef.current;
    const { pos, rotY, pose } = sampleChoreographyPose(p);

    // Responsive positioning so she is never clipped or blocking mobile text
    let targetX = pos[0];
    let targetY = pos[1];
    let targetZ = pos[2];
    let targetScale = 1.0;

    if (isMobile) {
      targetX = pos[0] * 0.12;
      targetY = pos[1] + 0.36;
      targetZ = pos[2] - 0.35;
      targetScale = 0.78;
    } else if (isTablet) {
      targetX = pos[0] * 0.65;
      targetY = pos[1] + 0.08;
      targetScale = 0.9;
    }

    // Smooth cursor tracking
    const px = pointerRef.current.active ? pointerRef.current.x : Math.sin(elapsed * 0.4) * 0.15;
    const py = pointerRef.current.active ? pointerRef.current.y : Math.cos(elapsed * 0.3) * 0.08;
    smoothPointer.current.x = THREE.MathUtils.lerp(smoothPointer.current.x, px, dt * 6.5);
    smoothPointer.current.y = THREE.MathUtils.lerp(smoothPointer.current.y, py, dt * 6.5);

    const lookX = smoothPointer.current.x;
    const lookY = smoothPointer.current.y;

    // Decay wave/click burst
    waveBurstRef.current = Math.max(0, waveBurstRef.current - dt * 0.85);

    // 2. Root position & gentle hover levitation
    if (rootRef.current) {
      const lerpRate = dt * 5.2;
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, lerpRate);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, lerpRate);
      rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, lerpRate);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        rotY + lookX * 0.07 * motionScale,
        lerpRate
      );
      const currentScale = THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, lerpRate);
      rootRef.current.scale.setScalar(currentScale);
    }

    // Breathing & floating levitation
    const breath = Math.sin(elapsed * 1.85) * 0.5 + 0.5;
    if (bodyBounceRef.current) {
      bodyBounceRef.current.position.y =
        Math.sin(elapsed * 1.45) * 0.032 * motionScale +
        Math.sin(waveBurstRef.current * Math.PI) * 0.06;
      bodyBounceRef.current.rotation.z = Math.sin(elapsed * 0.72) * 0.016 * motionScale;
    }

    // 3. Upper spine & chest breathing
    if (spineRef.current) {
      spineRef.current.rotation.x = THREE.MathUtils.lerp(
        spineRef.current.rotation.x,
        pose.spineX - lookY * 0.055 * motionScale,
        dt * 5.5
      );
      spineRef.current.rotation.y = THREE.MathUtils.lerp(
        spineRef.current.rotation.y,
        pose.spineY + lookX * 0.12 * motionScale,
        dt * 5.5
      );
      spineRef.current.rotation.z = THREE.MathUtils.lerp(
        spineRef.current.rotation.z,
        pose.spineZ,
        dt * 5.5
      );
      const chestScale = 1 + breath * 0.015 * motionScale;
      spineRef.current.scale.set(1 + breath * 0.008 * motionScale, 1, chestScale);
    }

    // 4. Neck & Head gaze tracking + expressive tilt
    if (neckRef.current && headRef.current) {
      const hoverTilt = characterHovered ? 0.09 : 0;
      const burstTilt = Math.sin(waveBurstRef.current * Math.PI * 2) * 0.08;
      neckRef.current.rotation.y = THREE.MathUtils.lerp(
        neckRef.current.rotation.y,
        lookX * 0.28 * motionScale,
        dt * 7.5
      );
      neckRef.current.rotation.x = THREE.MathUtils.lerp(
        neckRef.current.rotation.x,
        -lookY * 0.18 * motionScale,
        dt * 7.5
      );
      headRef.current.rotation.z = THREE.MathUtils.lerp(
        headRef.current.rotation.z,
        pose.headTiltZ + hoverTilt + burstTilt + Math.sin(elapsed * 0.9) * 0.025 * motionScale,
        dt * 5.5
      );
    }

    // 5. Eye iris cursor tracking
    const irisYaw = THREE.MathUtils.clamp(lookX * 0.24, -0.24, 0.24);
    const irisPitch = THREE.MathUtils.clamp(-lookY * 0.16, -0.16, 0.16);
    if (leftIrisRef.current && rightIrisRef.current) {
      leftIrisRef.current.rotation.y = THREE.MathUtils.lerp(leftIrisRef.current.rotation.y, irisYaw, dt * 15);
      leftIrisRef.current.rotation.x = THREE.MathUtils.lerp(leftIrisRef.current.rotation.x, irisPitch, dt * 15);
      rightIrisRef.current.rotation.y = THREE.MathUtils.lerp(rightIrisRef.current.rotation.y, irisYaw, dt * 15);
      rightIrisRef.current.rotation.x = THREE.MathUtils.lerp(rightIrisRef.current.rotation.x, irisPitch, dt * 15);
    }

    // 6. Natural blinking + happy squint on click/hover
    const b = blinkStateRef.current;
    if (elapsed >= b.nextBlinkAt && !b.blinking) {
      b.blinking = true;
      b.progress = 0;
      b.doubleBlink = Math.random() < 0.24;
    }

    let blinkAmt = 0;
    if (b.blinking) {
      b.progress += dt * 7.5; // ~133ms close, 133ms open
      if (b.progress >= 2) {
        if (b.doubleBlink) {
          b.doubleBlink = false;
          b.progress = 0;
        } else {
          b.blinking = false;
          b.progress = 0;
          b.nextBlinkAt = elapsed + 2.6 + Math.random() * 2.8;
        }
      } else {
        blinkAmt = b.progress <= 1 ? b.progress : 2 - b.progress;
      }
    }
    if (waveBurstRef.current > 0.65) {
      blinkAmt = Math.max(blinkAmt, (waveBurstRef.current - 0.65) * 2.5);
    }

    const applyLid = (lid: THREE.Group | null) => {
      if (!lid) return;
      lid.position.y = THREE.MathUtils.lerp(0.036, -0.012, blinkAmt);
      lid.scale.y = THREE.MathUtils.lerp(0.22, 1.15, blinkAmt);
    };
    applyLid(leftUpperLidRef.current);
    applyLid(rightUpperLidRef.current);

    // Expressive eyebrows & smile
    const browRaise = (characterHovered ? 0.012 : 0) + waveBurstRef.current * 0.015 + lookY * 0.005;
    if (leftBrowRef.current && rightBrowRef.current) {
      leftBrowRef.current.position.y = THREE.MathUtils.lerp(leftBrowRef.current.position.y, 0.095 + browRaise, dt * 8);
      rightBrowRef.current.position.y = THREE.MathUtils.lerp(rightBrowRef.current.position.y, 0.095 + browRaise, dt * 8);
    }
    if (mouthRef.current) {
      const smileBoost = 1 + (characterHovered ? 0.22 : 0) + waveBurstRef.current * 0.28;
      mouthRef.current.scale.x = THREE.MathUtils.lerp(mouthRef.current.scale.x, smileBoost, dt * 8);
      mouthRef.current.scale.y = THREE.MathUtils.lerp(mouthRef.current.scale.y, smileBoost, dt * 8);
    }

    // 7. Hair spring physics reacting to breeze + scroll velocity + head movement
    const scrollVel = THREE.MathUtils.clamp(scrollVelocityRef.current, -2.5, 2.5);
    scrollVelocityRef.current = THREE.MathUtils.lerp(scrollVelocityRef.current, 0, dt * 4);

    const targetHairSwayX = (scrollVel * 0.14 + Math.sin(elapsed * 1.9) * 0.04) * motionScale;
    const targetHairSwayZ = (-lookX * 0.08 + Math.cos(elapsed * 1.55) * 0.035) * motionScale;
    hairVel.current.swayX = THREE.MathUtils.lerp(hairVel.current.swayX, targetHairSwayX, dt * 4.5);
    hairVel.current.swayZ = THREE.MathUtils.lerp(hairVel.current.swayZ, targetHairSwayZ, dt * 4.5);

    if (bangsRef.current) {
      bangsRef.current.rotation.x = hairVel.current.swayX * 0.25;
      bangsRef.current.rotation.z = hairVel.current.swayZ * 0.4;
    }
    if (leftSideHairRef.current && rightSideHairRef.current) {
      leftSideHairRef.current.rotation.z = 0.02 + hairVel.current.swayZ * 0.8 + Math.sin(elapsed * 2.1) * 0.02 * motionScale;
      rightSideHairRef.current.rotation.z = -0.02 + hairVel.current.swayZ * 0.8 - Math.sin(elapsed * 2.1 + 0.6) * 0.02 * motionScale;
      leftSideHairRef.current.rotation.x = hairVel.current.swayX * 0.55;
      rightSideHairRef.current.rotation.x = hairVel.current.swayX * 0.55;
    }
    if (backHairCenterRef.current && backHairLeftRef.current && backHairRightRef.current) {
      backHairCenterRef.current.rotation.x = 0.04 + Math.abs(hairVel.current.swayX) * 0.9 + Math.sin(elapsed * 1.6) * 0.025 * motionScale;
      backHairLeftRef.current.rotation.z = -0.03 + hairVel.current.swayZ * 1.1;
      backHairRightRef.current.rotation.z = 0.03 + hairVel.current.swayZ * 1.1;
      backHairLeftRef.current.rotation.x = backHairCenterRef.current.rotation.x * 0.9;
      backHairRightRef.current.rotation.x = backHairCenterRef.current.rotation.x * 0.9;
    }

    // 8. Articulated arms & wave oscillation (Contact pose or click reaction!)
    const isContactWave = p > 0.84;
    const waveOsc =
      (isContactWave ? Math.sin(elapsed * 4.2) * 0.22 : 0) +
      Math.sin(elapsed * 6.5) * 0.28 * waveBurstRef.current;

    const armLerp = dt * 6.0;
    const lerpEuler = (grp: THREE.Group | null, target: [number, number, number], addZ = 0, addX = 0) => {
      if (!grp) return;
      grp.rotation.x = THREE.MathUtils.lerp(grp.rotation.x, target[0] + addX, armLerp);
      grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, target[1], armLerp);
      grp.rotation.z = THREE.MathUtils.lerp(grp.rotation.z, target[2] + addZ, armLerp);
    };

    lerpEuler(rShoulderRef.current, pose.rShoulder, 0, Math.sin(elapsed * 1.8) * 0.015 * motionScale);
    lerpEuler(rElbowRef.current, pose.rElbow);
    lerpEuler(rHandRef.current, pose.rHand);

    // If user clicked Lakshita anywhere in earlier sections, trigger a friendly gentle wave on her left arm too
    const burstArmRaise = waveBurstRef.current > 0.05 && !isContactWave ? waveBurstRef.current * 1.45 : 0;
    lerpEuler(
      lShoulderRef.current,
      pose.lShoulder,
      burstArmRaise + waveOsc * 0.35,
      -burstArmRaise * 0.25
    );
    lerpEuler(lElbowRef.current, pose.lElbow, waveOsc * 0.65);
    lerpEuler(lHandRef.current, pose.lHand, waveOsc * 0.45);

    // 9. Foot aura ring & click reaction glow
    if (auraRingRef.current) {
      auraRingRef.current.rotation.z = elapsed * 0.32 * motionScale;
      const pulse = 1 + Math.sin(elapsed * 2.2) * 0.04 * motionScale;
      auraRingRef.current.scale.set(pulse, pulse, 1);
    }
    if (reactionHaloRef.current) {
      const mat = reactionHaloRef.current.material as THREE.MeshBasicMaterial;
      const haloIntensity = characterHovered ? 0.42 : waveBurstRef.current * 0.55;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, haloIntensity, dt * 8);
      reactionHaloRef.current.rotation.z = -elapsed * 0.5;
    }
  });

  const isDark = theme === "dark";
  const accentColor = isDark ? "#c4a7ff" : "#7c55c7";
  const mintColor = isDark ? "#6ee7b7" : "#129474";

  return (
    <group
      ref={rootRef}
      position={[1.18, -0.58, 0]}
      onClick={(e) => {
        e.stopPropagation();
        triggerReaction("celebrate");
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setCharacterHovered(true);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setCharacterHovered(false);
        document.body.style.cursor = "auto";
      }}
    >
      {/* Grounded celestial ripple halo beneath feet */}
      <mesh ref={auraRingRef} position={[0, -0.78, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.38, 0.54, 48]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={isDark ? 0.28 : 0.22}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -0.79, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.64, 0.67, 64]} />
        <meshBasicMaterial
          color={mintColor}
          transparent
          opacity={isDark ? 0.34 : 0.26}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Main animated levitating character body */}
      <group ref={bodyBounceRef}>
        {/* LOWER BODY: Pleated Skirt, Legs, Cozy Knee Socks & Shoes */}
        <group position={[0, -0.18, 0]}>
          {/* Pleated A-line skirt */}
          <mesh geometry={assets.skirtGeom} material={materials.skirtMat} position={[0, -0.05, 0]} castShadow />
          {/* Subtle lavender skirt hem ribbon */}
          <mesh position={[0, -0.23, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.08, 0.84, 1]}>
            <torusGeometry args={[0.322, 0.007, 8, 56]} />
            <meshBasicMaterial color={accentColor} transparent opacity={0.78} />
          </mesh>

          {/* Left & Right Legs */}
          {([-1, 1] as const).map((side) => (
            <group key={side} position={[side * 0.1, -0.22, 0]}>
              {/* Upper leg skin */}
              <mesh material={materials.bodySkinMat} position={[0, -0.06, 0]}>
                <cylinderGeometry args={[0.064, 0.052, 0.22, 18]} />
              </mesh>
              {/* Cozy cream knee-high sock */}
              <mesh material={materials.cuffMat} position={[0, -0.26, 0]}>
                <cylinderGeometry args={[0.053, 0.044, 0.24, 18]} />
              </mesh>
              {/* Minimalist studio shoe */}
              <group position={[0, -0.4, 0.03]}>
                <mesh material={materials.shoeMat} scale={[0.85, 0.65, 1.35]}>
                  <sphereGeometry args={[0.058, 18, 14]} />
                </mesh>
                <mesh position={[0, 0.02, -0.01]}>
                  <torusGeometry args={[0.046, 0.006, 6, 18]} />
                  <meshStandardMaterial color="#f3c6d3" roughness={0.3} />
                </mesh>
              </group>
            </group>
          ))}
        </group>

        {/* UPPER SPINE: Oversized Cream Sweater, Butterfly Emblem, Neck, Head & Arms */}
        <group ref={spineRef} position={[0, 0.06, 0]}>
          {/* Cozy oversized cream knit sweater torso */}
          <mesh geometry={assets.torsoGeom} material={materials.sweaterMat} position={[0, 0.06, 0]} castShadow />

          {/* Ribbed crewneck collar */}
          <mesh material={materials.cuffMat} position={[0, 0.415, 0.005]} rotation={[Math.PI / 2 + 0.08, 0, 0]}>
            <torusGeometry args={[0.105, 0.026, 12, 32]} />
          </mesh>

          {/* Signature Butterfly Emblem embroidered on her left chest (+X side) */}
          <group position={[0.125, 0.17, 0.185]} rotation={[-0.08, 0.36, -0.06]}>
            <mesh>
              <planeGeometry args={[0.11, 0.11]} />
              <meshBasicMaterial
                map={assets.butterflyTex}
                transparent
                depthWrite={false}
                opacity={0.95}
              />
            </mesh>
          </group>

          {/* Delicate neck */}
          <mesh material={materials.bodySkinMat} position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.058, 0.068, 0.14, 22]} />
          </mesh>

          {/* NECK & HEAD RIG */}
          <group ref={neckRef} position={[0, 0.5, 0]}>
            <group ref={headRef} position={[0, 0.25, 0.01]}>
              {/* Subtle glowing halo behind head on hover / click */}
              <mesh ref={reactionHaloRef} position={[0, 0.02, -0.28]}>
                <ringGeometry args={[0.39, 0.42, 48]} />
                <meshBasicMaterial color={mintColor} transparent opacity={0} side={THREE.DoubleSide} />
              </mesh>

              {/* Sculpted porcelain anime head */}
              <mesh geometry={assets.headGeom} material={materials.skinMat} castShadow />

              {/* Soft ears */}
              {([-1, 1] as const).map((side) => (
                <mesh
                  key={`ear-${side}`}
                  material={materials.bodySkinMat}
                  position={[side * 0.31, -0.035, -0.02]}
                  rotation={[0, side * 0.3, side * -0.15]}
                  scale={[0.48, 0.9, 0.55]}
                >
                  <sphereGeometry args={[0.065, 16, 14]} />
                </mesh>
              ))}

              {/* EYES ASSEMBLY (Right = -X, Left = +X) */}
              {([-1, 1] as const).map((side) => (
                <group
                  key={`eye-${side}`}
                  position={[side * 0.112, -0.018, 0.282]}
                  rotation={[0.03, side * 0.22, 0]}
                >
                  {/* Almond sclera backing */}
                  <mesh material={materials.scleraMat} position={[0, 0, 0.002]} scale={[1.05, 1.12, 1]}>
                    <circleGeometry args={[0.062, 28]} />
                  </mesh>

                  {/* Rotating iris pivot (smooth gaze tracking inside eye opening) */}
                  <group ref={side === -1 ? rightIrisRef : leftIrisRef} position={[0, 0, -0.04]}>
                    <mesh material={materials.irisMat} position={[0, 0, 0.048]} scale={[0.96, 1.08, 1]}>
                      <circleGeometry args={[0.05, 32]} />
                    </mesh>
                  </group>

                  {/* Lower subtle lash accent */}
                  <mesh material={materials.lashMat} position={[0, -0.064, 0.011]} rotation={[0, 0, Math.PI / 2]}>
                    <capsuleGeometry args={[0.0025, 0.048, 4, 8]} />
                  </mesh>

                  {/* Blinking upper eyelid + curved 3D eyelash */}
                  <group ref={side === -1 ? rightUpperLidRef : leftUpperLidRef} position={[0, 0.036, 0.014]}>
                    {/* Skin-tone lid occluder */}
                    <mesh material={materials.bodySkinMat} position={[0, 0.015, -0.002]} scale={[1.25, 0.72, 0.4]}>
                      <sphereGeometry args={[0.056, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
                    </mesh>
                    {/* Crisp curved 3D eyelash arc */}
                    <mesh
                      geometry={side === -1 ? assets.lashLeftGeom : assets.lashRightGeom}
                      material={materials.lashMat}
                      position={[0, -0.025, 0.002]}
                    />
                  </group>

                  {/* Expressive eyebrow */}
                  <mesh
                    ref={side === -1 ? rightBrowRef : leftBrowRef}
                    geometry={side === -1 ? assets.browLeftGeom : assets.browRightGeom}
                    material={materials.lashMat}
                    position={[0, 0.095, 0.015]}
                  />
                </group>
              ))}

              {/* Gentle smile mouth */}
              <group ref={mouthRef} position={[0, -0.15, 0.285]}>
                <mesh geometry={assets.mouthGeom} material={materials.mouthMat} />
              </group>

              {/* HAIR ARCHITECTURE */}
              {/* Top & back hair crown cap */}
              <mesh geometry={assets.hairCapGeom} material={materials.hairMat} position={[0, 0.015, -0.025]} />

              {/* Wispy forehead bangs */}
              <group ref={bangsRef}>
                {assets.bangGeoms.map((g, idx) => (
                  <mesh key={`bang-${idx}`} geometry={g} material={materials.hairMat} />
                ))}
              </group>

              {/* Twin Pastel Blush Hairpins on her left temple (+X, matching reference portrait!) */}
              <group position={[0.205, 0.155, 0.235]} rotation={[0.18, 0.62, -0.36]}>
                <mesh material={materials.hairpinMat} position={[0, 0.015, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <capsuleGeometry args={[0.01, 0.075, 6, 12]} />
                </mesh>
                <mesh material={materials.hairpinMat} position={[0.006, -0.016, -0.004]} rotation={[0, 0, Math.PI / 2]}>
                  <capsuleGeometry args={[0.01, 0.075, 6, 12]} />
                </mesh>
              </group>

              {/* Cheek-framing sidelocks */}
              <group ref={rightSideHairRef}>
                {assets.rightSidelocks.map((g, idx) => (
                  <mesh key={`rside-${idx}`} geometry={g} material={materials.hairMat} />
                ))}
              </group>
              <group ref={leftSideHairRef}>
                {assets.leftSidelocks.map((g, idx) => (
                  <mesh key={`lside-${idx}`} geometry={g} material={materials.hairMat} />
                ))}
              </group>

              {/* Flowing multi-layered back hair cascade */}
              <group ref={backHairLeftRef}>
                {assets.backLeftGeoms.map((g, idx) => (
                  <mesh key={`bleft-${idx}`} geometry={g} material={materials.hairMat} />
                ))}
              </group>
              <group ref={backHairCenterRef}>
                {assets.backCenterGeoms.map((g, idx) => (
                  <mesh key={`bmid-${idx}`} geometry={g} material={materials.hairMat} />
                ))}
              </group>
              <group ref={backHairRightRef}>
                {assets.backRightGeoms.map((g, idx) => (
                  <mesh key={`bright-${idx}`} geometry={g} material={materials.hairMat} />
                ))}
              </group>
            </group>
          </group>

          {/* RIGHT ARM (-X, viewer's left — cradles cheek in Hero pose!) */}
          <group ref={rShoulderRef} position={[-0.25, 0.27, 0.01]}>
            {/* Puffed shoulder cap */}
            <mesh material={materials.sweaterMat}>
              <sphereGeometry args={[0.078, 18, 16]} />
            </mesh>
            {/* Upper arm sleeve */}
            <mesh material={materials.sweaterMat} position={[0, -0.13, 0]}>
              <cylinderGeometry args={[0.068, 0.074, 0.26, 20]} />
            </mesh>

            {/* Elbow pivot */}
            <group ref={rElbowRef} position={[0, -0.25, 0]}>
              <mesh material={materials.sweaterMat}>
                <sphereGeometry args={[0.072, 16, 14]} />
              </mesh>
              {/* Forearm oversized sleeve */}
              <mesh material={materials.sweaterMat} position={[0, -0.11, 0]}>
                <cylinderGeometry args={[0.07, 0.078, 0.22, 20]} />
              </mesh>
              {/* Cozy ribbed wrist cuff */}
              <mesh material={materials.cuffMat} position={[0, -0.23, 0]}>
                <cylinderGeometry args={[0.074, 0.056, 0.075, 22]} />
              </mesh>

              {/* Sculpted porcelain right hand */}
              <group ref={rHandRef} position={[0, -0.275, 0]}>
                {/* Palm */}
                <mesh material={materials.bodySkinMat} scale={[0.9, 1.1, 0.52]}>
                  <sphereGeometry args={[0.042, 16, 14]} />
                </mesh>
                {/* Delicate fingers cluster */}
                {[-0.02, -0.006, 0.008, 0.021].map((fx, i) => (
                  <mesh
                    key={`rf-${i}`}
                    material={materials.bodySkinMat}
                    position={[fx, -0.042, 0.004]}
                    rotation={[0.12, 0, fx * -1.4]}
                  >
                    <capsuleGeometry args={[0.0072, 0.036 - (i === 3 ? 0.008 : 0), 4, 8]} />
                  </mesh>
                ))}
                {/* Thumb */}
                <mesh
                  material={materials.bodySkinMat}
                  position={[0.034, -0.015, 0.014]}
                  rotation={[0.2, 0, -0.6]}
                >
                  <capsuleGeometry args={[0.008, 0.028, 4, 8]} />
                </mesh>
              </group>
            </group>
          </group>

          {/* LEFT ARM (+X, viewer's right — relaxed in Hero, waves warmly in Contact!) */}
          <group ref={lShoulderRef} position={[0.25, 0.27, 0.01]}>
            <mesh material={materials.sweaterMat}>
              <sphereGeometry args={[0.078, 18, 16]} />
            </mesh>
            <mesh material={materials.sweaterMat} position={[0, -0.13, 0]}>
              <cylinderGeometry args={[0.068, 0.074, 0.26, 20]} />
            </mesh>

            <group ref={lElbowRef} position={[0, -0.25, 0]}>
              <mesh material={materials.sweaterMat}>
                <sphereGeometry args={[0.072, 16, 14]} />
              </mesh>
              <mesh material={materials.sweaterMat} position={[0, -0.11, 0]}>
                <cylinderGeometry args={[0.07, 0.078, 0.22, 20]} />
              </mesh>
              <mesh material={materials.cuffMat} position={[0, -0.23, 0]}>
                <cylinderGeometry args={[0.074, 0.056, 0.075, 22]} />
              </mesh>

              {/* Sculpted porcelain left hand */}
              <group ref={lHandRef} position={[0, -0.275, 0]}>
                <mesh material={materials.bodySkinMat} scale={[0.9, 1.1, 0.52]}>
                  <sphereGeometry args={[0.042, 16, 14]} />
                </mesh>
                {[-0.021, -0.008, 0.006, 0.02].map((fx, i) => (
                  <mesh
                    key={`lf-${i}`}
                    material={materials.bodySkinMat}
                    position={[fx, -0.042, 0.004]}
                    rotation={[0.12, 0, fx * -1.4]}
                  >
                    <capsuleGeometry args={[0.0072, 0.036 - (i === 0 ? 0.008 : 0), 4, 8]} />
                  </mesh>
                ))}
                <mesh
                  material={materials.bodySkinMat}
                  position={[-0.034, -0.015, 0.014]}
                  rotation={[0.2, 0, 0.6]}
                >
                  <capsuleGeometry args={[0.008, 0.028, 4, 8]} />
                </mesh>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
