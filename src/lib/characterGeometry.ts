"use client";

import * as THREE from "three";

/**
 * Sculpts a smooth stylized anime head from a high-resolution sphere:
 * softly flattened face plane, subtle cheek roundness, delicate tapered jawline/chin,
 * and a tiny subtle nose tip projection.
 */
export function createSculptedAnimeHeadGeometry(): THREE.BufferGeometry {
  const geom = new THREE.SphereGeometry(0.34, 52, 52);
  // Rotate so UV center u=0.5 sits at +Z front
  geom.rotateY(-Math.PI / 2);

  const pos = geom.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const nx = v.x / 0.34;
    const ny = v.y / 0.34;
    const nz = v.z / 0.34;

    // Taper lower jaw & chin smoothly
    if (ny < 0.05) {
      const t = Math.min(1, (0.05 - ny) / 1.05);
      const jawTaper = 1 - Math.pow(t, 1.45) * 0.42;
      v.x *= jawTaper;

      if (nz > 0) {
        // Gentle anime chin forward tuck
        v.z *= 1 - Math.pow(t, 1.7) * 0.24;
        v.y -= Math.pow(t, 1.9) * 0.035 * Math.max(0, nz);
      } else {
        // Back of skull stays fuller higher up, tucks neatly at nape
        v.z *= 1 - Math.pow(t, 1.35) * 0.32;
      }
    }

    // Softly flatten face front slightly for clean eye placement
    if (nz > 0.35 && ny > -0.45 && ny < 0.55) {
      const faceMask =
        Math.max(0, 1 - Math.abs(nx) * 1.15) *
        Math.max(0, 1 - Math.abs(ny - 0.02) * 1.45);
      v.z -= faceMask * 0.024;
    }

    // Subtle plump cheek contour
    if (nz > 0.25 && ny < -0.02 && ny > -0.52) {
      const cheek =
        Math.exp(-Math.pow((Math.abs(nx) - 0.52) / 0.26, 2)) *
        Math.exp(-Math.pow((ny + 0.22) / 0.24, 2));
      v.z += cheek * 0.022;
      v.x += Math.sign(v.x) * cheek * 0.012;
    }

    // Tiny delicate anime nose bridge/tip
    if (nz > 0.78 && Math.abs(nx) < 0.14 && ny > -0.26 && ny < 0.06) {
      const nose =
        Math.exp(-Math.pow(nx / 0.075, 2)) *
        Math.exp(-Math.pow((ny + 0.12) / 0.09, 2));
      v.z += nose * 0.026;
    }

    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Generates a custom tapered, oval-cross-section anime hair strand along a 3D CatmullRomCurve3.
 * Tapered to a sleek point at the tip so bangs and hair locks look silky and organic.
 */
export function createHairStrandGeometry(
  controlPoints: [number, number, number][],
  baseWidth = 0.055,
  baseThickness = 0.022,
  tubularSegments = 22,
  radialSegments = 8,
  tipTaper = 0.06
): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(
    controlPoints.map(([x, y, z]) => new THREE.Vector3(x, y, z))
  );
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= tubularSegments; i++) {
    const t = i / tubularSegments;
    const pt = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    // Smooth taper: slight flare at mid-root, silky point at tip
    const rootEase = Math.min(1, t * 4.5);
    const endTaper = Math.pow(Math.max(0, 1 - t), 0.72);
    const profile = (0.35 + 0.65 * rootEase) * (tipTaper + (1 - tipTaper) * endTaper);

    const w = baseWidth * profile;
    const th = baseThickness * profile;

    for (let j = 0; j <= radialSegments; j++) {
      const theta = (j / radialSegments) * Math.PI * 2;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);

      // Almond/ribbon-like cross-section for flat silky anime hair lock
      const px = pt.x + (cos * w * N.x + sin * th * B.x);
      const py = pt.y + (cos * w * N.y + sin * th * B.y);
      const pz = pt.z + (cos * w * N.z + sin * th * B.z);

      positions.push(px, py, pz);
      uvs.push(j / radialSegments, t);
    }
  }

  const stride = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/**
 * Cozy oversized cream crewneck sweater torso geometry using LatheGeometry + gentle front/back oval flattening.
 */
export function createSweaterTorsoGeometry(): THREE.BufferGeometry {
  const profilePoints = [
    new THREE.Vector2(0.0, -0.34),
    new THREE.Vector2(0.23, -0.34),
    new THREE.Vector2(0.245, -0.28),
    new THREE.Vector2(0.235, -0.14),
    new THREE.Vector2(0.228, 0.02),
    new THREE.Vector2(0.245, 0.16),
    new THREE.Vector2(0.235, 0.28),
    new THREE.Vector2(0.15, 0.34),
    new THREE.Vector2(0.095, 0.365),
  ];

  const geom = new THREE.LatheGeometry(profilePoints, 40);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    // Subtle natural torso breadth (wider across shoulders X, slimmer Z depth)
    const shoulderBlend = THREE.MathUtils.clamp((y + 0.1) / 0.42, 0, 1);
    const xScale = 1.06 + shoulderBlend * 0.12;
    const zScale = 0.76 - shoulderBlend * 0.04;

    // Gentle feminine bust contour at upper chest front
    let chestBoost = 0;
    if (z > 0 && y > 0.04 && y < 0.28) {
      const yFactor = Math.sin(((y - 0.04) / 0.24) * Math.PI);
      const xFactor = Math.exp(-Math.pow(x / 0.19, 2));
      chestBoost = yFactor * xFactor * 0.032;
    }

    pos.setXYZ(i, x * xScale, y, z * zScale + chestBoost);
  }
  geom.computeVertexNormals();
  return geom;
}

/**
 * Soft pleated A-line skirt geometry for cohesive full/3-quarter figure silhouette.
 */
export function createPleatedSkirtGeometry(): THREE.BufferGeometry {
  const radialSegs = 72;
  const heightSegs = 12;
  const geom = new THREE.CylinderGeometry(0.195, 0.33, 0.38, radialSegs, heightSegs, false);

  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);

    const t = THREE.MathUtils.clamp((0.19 - y) / 0.38, 0, 1); // 0 top, 1 hem
    const angle = Math.atan2(z, x);
    const pleatWave = Math.sin(angle * 18) * 0.014 * Math.pow(t, 0.85);
    const radiusScale = 1 + pleatWave * 3.2;

    pos.setXYZ(i, x * radiusScale * 1.08, y, z * radiusScale * 0.84);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Curved 3D anime eyelash arc ribbon along the upper eye rim.
 */
export function createEyelashArcGeometry(side: 1 | -1): THREE.BufferGeometry {
  const pts: [number, number, number][] = [
    [-0.056 * side, -0.008, 0.01],
    [-0.025 * side, 0.036, 0.022],
    [0.022 * side, 0.038, 0.022],
    [0.058 * side, 0.008, 0.006],
    [0.072 * side, 0.022, -0.002], // delicate outer anime lash flick
  ];
  return createHairStrandGeometry(pts, 0.009, 0.006, 16, 6, 0.2);
}

/**
 * Delicate curved eyebrow geometry.
 */
export function createEyebrowGeometry(side: 1 | -1): THREE.BufferGeometry {
  const pts: [number, number, number][] = [
    [-0.048 * side, -0.003, 0.005],
    [0.0, 0.012, 0.01],
    [0.052 * side, -0.005, -0.002],
  ];
  return createHairStrandGeometry(pts, 0.0055, 0.004, 12, 6, 0.25);
}
