"use client";

import * as THREE from "three";

const textureCache = new Map<string, THREE.CanvasTexture>();

function getOrCreateTexture(
  key: string,
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  options?: { srgb?: boolean; repeat?: [number, number] }
): THREE.CanvasTexture {
  const existing = textureCache.get(key);
  if (existing) return existing;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    draw(ctx, width, height);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = options?.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  if (options?.repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(options.repeat[0], options.repeat[1]);
  }
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Smooth gradient map for MeshToonMaterial giving soft 3-step cel anime shading
 */
export function createToonGradientMap(): THREE.DataTexture {
  const colors = new Uint8Array([
    158, 148, 168, 255, // soft lavender-tinted shadow band
    218, 212, 224, 255, // mid-tone band
    255, 253, 252, 255, // bright clean lit band
  ]);
  const tex = new THREE.DataTexture(colors, 3, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Porcelain anime face skin texture with rose-peach cheek blush and nose warmth.
 * Sphere UV maps u=0.5 around +X or +Z depending on rotation; we orient head so u=0.5 faces +Z.
 */
export function createAnimeFaceTexture(): THREE.CanvasTexture {
  return getOrCreateTexture("anime-face-v1", 1024, 512, (ctx, w, h) => {
    // Base warm porcelain ivory
    ctx.fillStyle = "#fcebe1";
    ctx.fillRect(0, 0, w, h);

    // Subtle crown/jaw shading
    const verticalGrad = ctx.createLinearGradient(0, 0, 0, h);
    verticalGrad.addColorStop(0, "rgba(232, 204, 192, 0.25)");
    verticalGrad.addColorStop(0.45, "rgba(255, 244, 238, 0.0)");
    verticalGrad.addColorStop(0.82, "rgba(244, 214, 198, 0.2)");
    verticalGrad.addColorStop(1, "rgba(222, 184, 168, 0.45)");
    ctx.fillStyle = verticalGrad;
    ctx.fillRect(0, 0, w, h);

    // Front of sphere is u=0.25 when rotated -PI/2, or u=0.5 if rotated appropriately.
    // Let's center face at u = 0.5 (x = w * 0.5) by rotating head mesh Y by -Math.PI/2.
    const cx = w * 0.5;
    const cy = h * 0.56;

    // Left & right cheek rose-peach blush (aligned cleanly beneath anime eyes)
    for (const offset of [-0.075, 0.075]) {
      const bx = cx + w * offset;
      const by = cy + h * 0.025;
      const blushGrad = ctx.createRadialGradient(bx, by, 4, bx, by, w * 0.068);
      blushGrad.addColorStop(0, "rgba(244, 148, 134, 0.52)");
      blushGrad.addColorStop(0.55, "rgba(244, 165, 150, 0.24)");
      blushGrad.addColorStop(1, "rgba(244, 165, 150, 0)");
      ctx.fillStyle = blushGrad;
      ctx.beginPath();
      ctx.ellipse(bx, by, w * 0.068, h * 0.062, 0, 0, Math.PI * 2);
      ctx.fill();

      // Delicate anime blush hash strokes
      ctx.strokeStyle = "rgba(232, 128, 118, 0.28)";
      ctx.lineWidth = 2;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(bx + i * 10 - 3, by + 6);
        ctx.lineTo(bx + i * 10 + 3, by - 6);
        ctx.stroke();
      }
    }

    // Subtle nose tip warmth
    const noseGrad = ctx.createRadialGradient(cx, cy - h * 0.01, 1, cx, cy - h * 0.01, 22);
    noseGrad.addColorStop(0, "rgba(242, 164, 148, 0.26)");
    noseGrad.addColorStop(1, "rgba(242, 164, 148, 0)");
    ctx.fillStyle = noseGrad;
    ctx.beginPath();
    ctx.arc(cx, cy - h * 0.01, 22, 0, Math.PI * 2);
    ctx.fill();
  });
}

/**
 * Detailed 512x512 anime eye iris texture matching the smoky amethyst-plum eyes in the portrait.
 */
export function createAnimeIrisTexture(): THREE.CanvasTexture {
  return getOrCreateTexture("anime-iris-v1", 512, 512, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;
    const rx = w * 0.43;
    const ry = h * 0.47;

    // Outer limbal ring
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.clip();

    // Vertical iris gradient: deep espresso-plum upper shadow -> smoky violet -> soft lavender glow
    const grad = ctx.createLinearGradient(0, cy - ry, 0, cy + ry);
    grad.addColorStop(0, "#211827");
    grad.addColorStop(0.28, "#382c42");
    grad.addColorStop(0.6, "#665573");
    grad.addColorStop(0.84, "#9d89ae");
    grad.addColorStop(1, "#baa7ca");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Radial iris striations for rich anime jewel depth
    ctx.strokeStyle = "rgba(220, 200, 240, 0.16)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 42; i++) {
      const a = (i / 42) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * rx * 0.28, cy + Math.sin(a) * ry * 0.28);
      ctx.lineTo(cx + Math.cos(a) * rx * 0.92, cy + Math.sin(a) * ry * 0.92);
      ctx.stroke();
    }

    // Soft lower crescent glow
    const lowerGlow = ctx.createRadialGradient(
      cx,
      cy + ry * 0.45,
      10,
      cx,
      cy + ry * 0.35,
      rx * 0.72
    );
    lowerGlow.addColorStop(0, "rgba(236, 218, 250, 0.52)");
    lowerGlow.addColorStop(1, "rgba(236, 218, 250, 0)");
    ctx.fillStyle = lowerGlow;
    ctx.fillRect(0, 0, w, h);

    // Crisp central pupil
    const pupilGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx * 0.34);
    pupilGrad.addColorStop(0, "#150e1c");
    pupilGrad.addColorStop(0.75, "#1f1629");
    pupilGrad.addColorStop(1, "rgba(31, 22, 41, 0)");
    ctx.fillStyle = pupilGrad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx * 0.33, ry * 0.36, 0, 0, Math.PI * 2);
    ctx.fill();

    // Upper eyelid cast shadow across top 28% of iris
    const lidShadow = ctx.createLinearGradient(0, cy - ry, 0, cy - ry * 0.12);
    lidShadow.addColorStop(0, "rgba(22, 14, 28, 0.75)");
    lidShadow.addColorStop(1, "rgba(22, 14, 28, 0)");
    ctx.fillStyle = lidShadow;
    ctx.fillRect(0, 0, w, h);

    // Main bright anime catchlight (upper-left)
    ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
    ctx.beginPath();
    ctx.ellipse(cx - rx * 0.34, cy - ry * 0.32, rx * 0.17, ry * 0.14, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // Secondary crisp bottom-right sparkle
    ctx.fillStyle = "rgba(255, 250, 255, 0.88)";
    ctx.beginPath();
    ctx.arc(cx + rx * 0.32, cy + ry * 0.36, rx * 0.065, 0, Math.PI * 2);
    ctx.fill();

    // Tiny micro star glint
    ctx.fillStyle = "rgba(240, 228, 255, 0.72)";
    ctx.beginPath();
    ctx.arc(cx + rx * 0.42, cy - ry * 0.18, rx * 0.04, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Outer limbal ring outline
    ctx.strokeStyle = "#1f1526";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx - 3, ry - 3, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
}

/**
 * Dark espresso hair texture with soft anime angel-ring highlight band.
 */
export function createAnimeHairTexture(): THREE.CanvasTexture {
  return getOrCreateTexture("anime-hair-v1", 512, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#241b19");
    grad.addColorStop(0.32, "#352825");
    grad.addColorStop(0.42, "#59433d"); // anime angel-ring sheen
    grad.addColorStop(0.52, "#332623");
    grad.addColorStop(1, "#271d1b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Fine silky vertical hair strands
    for (let x = 0; x < w; x += 4) {
      const alpha = 0.04 + ((x * 17) % 10) * 0.008;
      ctx.fillStyle = x % 8 === 0 ? `rgba(255, 228, 214, ${alpha})` : `rgba(18, 12, 12, ${alpha + 0.04})`;
      ctx.fillRect(x, 0, 2, h);
    }
  });
}

/**
 * Cozy warm cream knit sweater texture with subtle ribbed wool grain.
 */
export function createSweaterKnitTexture(): THREE.CanvasTexture {
  return getOrCreateTexture(
    "sweater-knit-v1",
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#f2ebe1";
      ctx.fillRect(0, 0, w, h);

      // Subtle knit V-stitch rows
      ctx.strokeStyle = "rgba(196, 182, 166, 0.34)";
      ctx.lineWidth = 1.5;
      const stepX = 10;
      const stepY = 12;
      for (let y = 0; y < h + stepY; y += stepY) {
        for (let x = 0; x < w + stepX; x += stepX) {
          ctx.beginPath();
          ctx.moveTo(x - 3, y - 4);
          ctx.lineTo(x, y + 3);
          ctx.lineTo(x + 3, y - 4);
          ctx.stroke();
        }
      }
    },
    { repeat: [4, 4] }
  );
}

/**
 * Subtle bump map for knitted sweater texture.
 */
export function createSweaterBumpTexture(): THREE.CanvasTexture {
  return getOrCreateTexture(
    "sweater-bump-v1",
    256,
    256,
    (ctx, w, h) => {
      ctx.fillStyle = "#808080";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#b5b5b5";
      ctx.lineWidth = 2;
      const stepX = 10;
      const stepY = 12;
      for (let y = 0; y < h + stepY; y += stepY) {
        for (let x = 0; x < w + stepX; x += stepX) {
          ctx.beginPath();
          ctx.moveTo(x - 3, y - 4);
          ctx.lineTo(x, y + 3);
          ctx.lineTo(x + 3, y - 4);
          ctx.stroke();
        }
      }
    },
    { srgb: false, repeat: [4, 4] }
  );
}

/**
 * Crisp embroidered butterfly decal texture inspired directly by the chest butterfly on her sweater.
 */
export function createButterflyEmblemTexture(): THREE.CanvasTexture {
  return getOrCreateTexture("butterfly-emblem-v1", 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = "#31262c";
    ctx.fillStyle = "rgba(196, 167, 255, 0.22)";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.scale(dir, 1);

      // Upper wing
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(4, -6);
      ctx.bezierCurveTo(38, -58, 94, -52, 84, -8);
      ctx.bezierCurveTo(78, 16, 36, 18, 6, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Lower wing
      ctx.beginPath();
      ctx.moveTo(5, 8);
      ctx.bezierCurveTo(42, 16, 66, 52, 34, 62);
      ctx.bezierCurveTo(14, 68, 8, 40, 4, 18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Delicate filigree veins inside upper wing
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(14, -6);
      ctx.quadraticCurveTo(42, -30, 66, -24);
      ctx.moveTo(16, 0);
      ctx.quadraticCurveTo(42, -6, 60, 4);
      ctx.stroke();

      // Antenna
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(3, -18);
      ctx.quadraticCurveTo(14, -46, 28, -52);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(28, -52, 3, 0, Math.PI * 2);
      ctx.fillStyle = "#31262c";
      ctx.fill();

      ctx.restore();
    }

    // Center thorax/body
    ctx.fillStyle = "#31262c";
    ctx.beginPath();
    ctx.ellipse(0, 6, 4.5, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  });
}

/**
 * 4-point celestial star sparkle texture matching the anime portrait's floating sparkles.
 */
export function createStarSparkleTexture(): THREE.CanvasTexture {
  return getOrCreateTexture("star-sparkle-v1", 128, 128, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const cy = h / 2;

    const glow = ctx.createRadialGradient(cx, cy, 2, cx, cy, w * 0.45);
    glow.addColorStop(0, "rgba(255, 255, 255, 0.98)");
    glow.addColorStop(0.28, "rgba(218, 200, 255, 0.55)");
    glow.addColorStop(1, "rgba(218, 200, 255, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Crisp 4-point star silhouette
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(cx, cy - 52);
    ctx.quadraticCurveTo(cx + 4, cy - 4, cx + 52, cy);
    ctx.quadraticCurveTo(cx + 4, cy + 4, cx, cy + 52);
    ctx.quadraticCurveTo(cx - 4, cy + 4, cx - 52, cy);
    ctx.quadraticCurveTo(cx - 4, cy - 4, cx, cy - 52);
    ctx.closePath();
    ctx.fill();
  });
}

/**
 * Translucent glowing butterfly wing sprite for 3D fluttering butterflies.
 */
export function createButterflyWingTexture(): THREE.CanvasTexture {
  return getOrCreateTexture("butterfly-wing-v1", 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    // Wing attached along left edge (x=0) extending right toward x=w
    ctx.save();
    const wingGrad = ctx.createLinearGradient(0, 0, w, h);
    wingGrad.addColorStop(0, "rgba(255, 252, 255, 0.95)");
    wingGrad.addColorStop(0.55, "rgba(210, 186, 255, 0.85)");
    wingGrad.addColorStop(1, "rgba(130, 240, 200, 0.72)");

    ctx.fillStyle = wingGrad;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    ctx.lineWidth = 4;

    // Upper forewing
    ctx.beginPath();
    ctx.moveTo(6, h * 0.48);
    ctx.bezierCurveTo(w * 0.28, h * 0.04, w * 0.96, h * 0.06, w * 0.9, h * 0.42);
    ctx.bezierCurveTo(w * 0.85, h * 0.56, w * 0.35, h * 0.56, 6, h * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lower hindwing
    ctx.beginPath();
    ctx.moveTo(6, h * 0.52);
    ctx.bezierCurveTo(w * 0.45, h * 0.56, w * 0.78, h * 0.78, w * 0.54, h * 0.94);
    ctx.bezierCurveTo(w * 0.3, h * 0.98, w * 0.1, h * 0.78, 6, h * 0.55);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Wing filigree veins
    ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(14, h * 0.48);
    ctx.quadraticCurveTo(w * 0.48, h * 0.24, w * 0.78, h * 0.24);
    ctx.moveTo(14, h * 0.5);
    ctx.quadraticCurveTo(w * 0.45, h * 0.4, w * 0.74, h * 0.42);
    ctx.stroke();

    ctx.restore();
  });
}
