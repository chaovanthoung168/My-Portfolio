"use client";

import { useEffect, useRef } from "react";

type Vec3 = [number, number, number];
type RGB = [number, number, number];

interface OrbitPalette {
  ink: RGB;
  node: RGB;
  accent: RGB;
  edgeAlpha: [number, number, number, number];
  vertAlpha: [number, number, number];
  ringBack: number;
  ringFront: number;
  hubBase: number;
  hubDepth: number;
  hubPulse: number;
  hubHaloBase: number;
  hubHaloPulse: number;
  orbitBase: number;
  orbitDepth: number;
  orbitHaloBase: number;
  orbitHaloDepth: number;
}

const PALETTES: { light: OrbitPalette; dark: OrbitPalette } = {
  light: {
    ink: [124, 134, 152],
    node: [104, 114, 132],
    accent: [194, 65, 12],
    edgeAlpha: [0.1, 0.18, 0.3, 0.46],
    vertAlpha: [0.22, 0.42, 0.7],
    ringBack: 0.14,
    ringFront: 0.34,
    hubBase: 0.24,
    hubDepth: 0.3,
    hubPulse: 0.22,
    hubHaloBase: 0.07,
    hubHaloPulse: 0.05,
    orbitBase: 0.5,
    orbitDepth: 0.45,
    orbitHaloBase: 0.1,
    orbitHaloDepth: 0.08,
  },
  dark: {
    ink: [148, 162, 192],
    node: [186, 198, 222],
    accent: [251, 146, 60],
    edgeAlpha: [0.07, 0.14, 0.26, 0.44],
    vertAlpha: [0.18, 0.38, 0.72],
    ringBack: 0.12,
    ringFront: 0.32,
    hubBase: 0.36,
    hubDepth: 0.32,
    hubPulse: 0.24,
    hubHaloBase: 0.1,
    hubHaloPulse: 0.06,
    orbitBase: 0.62,
    orbitDepth: 0.34,
    orbitHaloBase: 0.14,
    orbitHaloDepth: 0.1,
  },
};

const RING_SEGMENTS = 120;

const rgba = (c: RGB, a: number) =>
  `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a.toFixed(3)})`;

const normalize = (v: Vec3): Vec3 => {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
};

/** Icosahedron subdivided twice → 162 vertices, 480 edges */
const buildGeodesic = () => {
  const t = (1 + Math.sqrt(5)) / 2;
  const verts: Vec3[] = (
    [
      [-1, t, 0],
      [1, t, 0],
      [-1, -t, 0],
      [1, -t, 0],
      [0, -1, t],
      [0, 1, t],
      [0, -1, -t],
      [0, 1, -t],
      [t, 0, -1],
      [t, 0, 1],
      [-t, 0, -1],
      [-t, 0, 1],
    ] as Vec3[]
  ).map(normalize);

  let faces: [number, number, number][] = [
    [0, 11, 5],
    [0, 5, 1],
    [0, 1, 7],
    [0, 7, 10],
    [0, 10, 11],
    [1, 5, 9],
    [5, 11, 4],
    [11, 10, 2],
    [10, 7, 6],
    [7, 1, 8],
    [3, 9, 4],
    [3, 4, 2],
    [3, 2, 6],
    [3, 6, 8],
    [3, 8, 9],
    [4, 9, 5],
    [2, 4, 11],
    [6, 2, 10],
    [8, 6, 7],
    [9, 8, 1],
  ];

  const hubCount = verts.length;

  for (let level = 0; level < 2; level++) {
    const cache = new Map<string, number>();
    const nextFaces: [number, number, number][] = [];

    const midpoint = (a: number, b: number) => {
      const key = a < b ? `${a}-${b}` : `${b}-${a}`;
      const existing = cache.get(key);
      if (existing !== undefined) return existing;
      const va = verts[a];
      const vb = verts[b];
      const index = verts.length;
      verts.push(
        normalize([
          (va[0] + vb[0]) / 2,
          (va[1] + vb[1]) / 2,
          (va[2] + vb[2]) / 2,
        ]),
      );
      cache.set(key, index);
      return index;
    };

    for (const [a, b, c] of faces) {
      const ab = midpoint(a, b);
      const bc = midpoint(b, c);
      const ca = midpoint(c, a);
      nextFaces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
    }
    faces = nextFaces;
  }

  const edgeMap = new Map<string, [number, number]>();
  for (const [a, b, c] of faces) {
    for (const [i, j] of [
      [a, b],
      [b, c],
      [c, a],
    ] as [number, number][]) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (!edgeMap.has(key)) edgeMap.set(key, [i, j]);
    }
  }

  return {
    verts,
    edges: Array.from(edgeMap.values()),
    hubCount,
  };
};

type ColorKey = "ink" | "node" | "accent";

interface Ring {
  base: Float32Array;
  place: (angle: number, out: Vec3) => void;
  dotSpeed: number;
  dotStart: number;
  colorKey: ColorKey;
  dotRadius: number;
}

const makeRing = (
  radius: number,
  tiltX: number,
  tiltZ: number,
  dotSpeed: number,
  dotStart: number,
  colorKey: ColorKey,
  dotRadius: number,
): Ring => {
  const cosX = Math.cos(tiltX);
  const sinX = Math.sin(tiltX);
  const cosZ = Math.cos(tiltZ);
  const sinZ = Math.sin(tiltZ);

  const transform = (angle: number): Vec3 => {
    const lx = radius * Math.cos(angle);
    const lz = radius * Math.sin(angle);
    const x1 = lx * cosZ;
    const y1 = lx * sinZ;
    const y2 = y1 * cosX - lz * sinX;
    const z2 = y1 * sinX + lz * cosX;
    return [x1, y2, z2];
  };

  const base = new Float32Array(RING_SEGMENTS * 3);
  for (let k = 0; k < RING_SEGMENTS; k++) {
    const p = transform((k / RING_SEGMENTS) * Math.PI * 2);
    base[k * 3] = p[0];
    base[k * 3 + 1] = p[1];
    base[k * 3 + 2] = p[2];
  }

  const place = (angle: number, out: Vec3) => {
    const p = transform(angle);
    out[0] = p[0];
    out[1] = p[1];
    out[2] = p[2];
  };

  return { base, place, dotSpeed, dotStart, colorKey, dotRadius };
};

export default function OrbitBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { verts, edges, hubCount } = buildGeodesic();
    const vCount = verts.length;
    const projX = new Float32Array(vCount);
    const projY = new Float32Array(vCount);
    const projZ = new Float32Array(vCount);
    const ringProj = new Float32Array(RING_SEGMENTS * 3);

    const edgeBins: number[][] = [[], [], [], []];
    const vertBins: number[][] = [[], [], []];
    const ringFront: number[] = [];
    const ringBack: number[] = [];
    const scratch: Vec3 = [0, 0, 0];

    const rings: Ring[] = [
      makeRing(1.26, 1.22, 0.34, 0.5, 0.7, "accent", 3.1),
      makeRing(1.5, -1.02, -0.42, -0.36, 2.5, "node", 2.5),
      makeRing(1.1, 0.48, 1.12, 0.32, 4.1, "ink", 2.2),
    ];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let radius = 200;

    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;
    let palette = document.documentElement.classList.contains("dark")
      ? PALETTES.dark
      : PALETTES.light;

    let rafId = 0;
    let running = false;
    let visible = true;
    let last = 0;

    const drawFrame = (time: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      if (dt > 0) {
        const k = Math.min(1, dt * 3.5);
        pointer.x += (pointer.tx - pointer.x) * k;
        pointer.y += (pointer.ty - pointer.y) * k;
      }

      const cx = width / 2;
      const cy = height * 0.475;

      // ---------- Orbit rings (behind the sphere)
      const rxRing = pointer.y * 0.22 + Math.sin(time * 0.16) * 0.05;
      const ryRing = pointer.x * 0.26;
      const cRX = Math.cos(rxRing);
      const sRX = Math.sin(rxRing);
      const cRY = Math.cos(ryRing);
      const sRY = Math.sin(ryRing);

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (const ring of rings) {
        for (let k = 0; k < RING_SEGMENTS; k++) {
          const bx = ring.base[k * 3];
          const by = ring.base[k * 3 + 1];
          const bz = ring.base[k * 3 + 2];
          const x1 = bx * cRY + bz * sRY;
          const z1 = -bx * sRY + bz * cRY;
          const y2 = by * cRX - z1 * sRX;
          const z2 = by * sRX + z1 * cRX;
          const persp = 1 / (1 - z2 * 0.16);
          ringProj[k * 3] = cx + x1 * radius * persp;
          ringProj[k * 3 + 1] = cy + y2 * radius * persp;
          ringProj[k * 3 + 2] = z2;
        }

        ringFront.length = 0;
        ringBack.length = 0;
        for (let k = 0; k < RING_SEGMENTS; k++) {
          const n = (k + 1) % RING_SEGMENTS;
          const zAvg = (ringProj[k * 3 + 2] + ringProj[n * 3 + 2]) / 2;
          const target = zAvg > 0 ? ringFront : ringBack;
          target.push(
            ringProj[k * 3],
            ringProj[k * 3 + 1],
            ringProj[n * 3],
            ringProj[n * 3 + 1],
          );
        }

        for (const [segs, alpha, lw] of [
          [ringBack, palette.ringBack, 0.9],
          [ringFront, palette.ringFront, 1.05],
        ] as [number[], number, number][]) {
          if (segs.length === 0) continue;
          ctx.beginPath();
          for (let p = 0; p < segs.length; p += 4) {
            ctx.moveTo(segs[p], segs[p + 1]);
            ctx.lineTo(segs[p + 2], segs[p + 3]);
          }
          ctx.strokeStyle = rgba(palette.ink, alpha);
          ctx.lineWidth = lw;
          ctx.stroke();
        }

        // Orbiting signal dot
        ring.place(ring.dotStart + time * ring.dotSpeed, scratch);
        const [bx, by, bz] = scratch;
        const x1 = bx * cRY + bz * sRY;
        const z1 = -bx * sRY + bz * cRY;
        const y2 = by * cRX - z1 * sRX;
        const z2 = by * sRX + z1 * cRX;
        const persp = 1 / (1 - z2 * 0.16);
        const dx = cx + x1 * radius * persp;
        const dy = cy + y2 * radius * persp;
        const depth = (z2 + 1) / 2;
        const rad = ring.dotRadius * persp * 0.9;
        const dotColor = palette[ring.colorKey];

        ctx.beginPath();
        ctx.arc(dx, dy, rad * 3.4, 0, Math.PI * 2);
        ctx.fillStyle = rgba(
          dotColor,
          palette.orbitHaloBase + depth * palette.orbitHaloDepth,
        );
        ctx.fill();

        ctx.beginPath();
        ctx.arc(dx, dy, rad, 0, Math.PI * 2);
        ctx.fillStyle = rgba(
          dotColor,
          palette.orbitBase + depth * palette.orbitDepth,
        );
        ctx.fill();
      }

      // ---------- Geodesic wireframe sphere
      const rx = -0.34 + Math.sin(time * 0.15) * 0.05 + pointer.y * 0.24;
      const ry = 0.5 + time * 0.17 + pointer.x * 0.32;
      const cX = Math.cos(rx);
      const sX = Math.sin(rx);
      const cY = Math.cos(ry);
      const sY = Math.sin(ry);

      for (let i = 0; i < vCount; i++) {
        const v = verts[i];
        const x1 = v[0] * cY + v[2] * sY;
        const z1 = -v[0] * sY + v[2] * cY;
        const y2 = v[1] * cX - z1 * sX;
        const z2 = v[1] * sX + z1 * cX;
        const persp = 1 / (1 - z2 * 0.16);
        projX[i] = cx + x1 * radius * persp;
        projY[i] = cy + y2 * radius * persp;
        projZ[i] = z2;
      }

      for (const bin of edgeBins) bin.length = 0;
      for (const [a, b] of edges) {
        const zAvg = (projZ[a] + projZ[b]) / 2;
        const bin = zAvg < -0.4 ? 0 : zAvg < 0.05 ? 1 : zAvg < 0.45 ? 2 : 3;
        edgeBins[bin].push(projX[a], projY[a], projX[b], projY[b]);
      }

      const edgeWidth = [0.75, 0.85, 1, 1.15];
      for (let b = 0; b < 4; b++) {
        const pts = edgeBins[b];
        if (pts.length === 0) continue;
        ctx.beginPath();
        for (let p = 0; p < pts.length; p += 4) {
          ctx.moveTo(pts[p], pts[p + 1]);
          ctx.lineTo(pts[p + 2], pts[p + 3]);
        }
        ctx.strokeStyle = rgba(palette.ink, palette.edgeAlpha[b]);
        ctx.lineWidth = edgeWidth[b];
        ctx.stroke();
      }

      // Mesh vertices
      for (const bin of vertBins) bin.length = 0;
      for (let i = hubCount; i < vCount; i++) {
        const bin = projZ[i] < -0.25 ? 0 : projZ[i] < 0.35 ? 1 : 2;
        vertBins[bin].push(projX[i], projY[i]);
      }

      const dotRad = [1.1, 1.55, 2.05];
      for (let b = 0; b < 3; b++) {
        const pts = vertBins[b];
        if (pts.length === 0) continue;
        const r = dotRad[b];
        ctx.beginPath();
        for (let p = 0; p < pts.length; p += 2) {
          ctx.moveTo(pts[p] + r, pts[p + 1]);
          ctx.arc(pts[p], pts[p + 1], r, 0, Math.PI * 2);
        }
        ctx.fillStyle = rgba(palette.node, palette.vertAlpha[b]);
        ctx.fill();
      }

      // Accent nodes (original icosahedron corners)
      for (let i = 0; i < hubCount; i++) {
        const pulse = 0.5 + 0.5 * Math.sin(time * 1.15 + i * 1.7);
        const depth = (projZ[i] + 1) / 2;
        const persp = 1 / (1 - projZ[i] * 0.16);
        const r = (1.9 + pulse * 0.7) * persp;

        ctx.beginPath();
        ctx.arc(projX[i], projY[i], r * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = rgba(
          palette.accent,
          palette.hubHaloBase + pulse * palette.hubHaloPulse,
        );
        ctx.fill();

        ctx.beginPath();
        ctx.arc(projX[i], projY[i], r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(
          palette.accent,
          Math.min(
            1,
            palette.hubBase + depth * palette.hubDepth + pulse * palette.hubPulse,
          ),
        );
        ctx.fill();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      radius = Math.min(width * 0.47, height * 0.36, 380);

      if (!running) {
        drawFrame(reducedMotion ? 0 : performance.now() / 1000, 0);
      }
    };

    const frame = (now: number) => {
      if (!running) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      drawFrame(now / 1000, dt);
      rafId = requestAnimationFrame(frame);
    };

    const shouldAnimate = () =>
      visible && !document.hidden && !reducedMotion;

    const start = () => {
      if (running || !shouldAnimate()) return;
      running = true;
      last = 0;
      rafId = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      if (inside) {
        pointer.tx = Math.max(-1, Math.min(1, (x / rect.width) * 2 - 1));
        pointer.ty = Math.max(-1, Math.min(1, (y / rect.height) * 2 - 1));
      } else {
        pointer.tx = 0;
        pointer.ty = 0;
      }
    };

    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      pointer.tx = 0;
      pointer.ty = 0;
      pointer.x = 0;
      pointer.y = 0;
      if (reducedMotion) {
        stop();
        drawFrame(0, 0);
      } else {
        start();
      }
    };

    const themeObserver = new MutationObserver(() => {
      palette = document.documentElement.classList.contains("dark")
        ? PALETTES.dark
        : PALETTES.light;
      if (!running) {
        drawFrame(reducedMotion ? 0 : performance.now() / 1000, 0);
      }
    });

    const resizeObserver = new ResizeObserver(() => resize());
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) start();
        else stop();
      },
      { threshold: 0 },
    );

    resize();
    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionQuery.addEventListener("change", onMotionChange);

    start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="orbit-backdrop absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="orbit-spotlight absolute inset-0" />
    </div>
  );
}
