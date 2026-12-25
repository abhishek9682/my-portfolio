"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Radio } from "lucide-react";
import { profile } from "@/data/portfolio";

interface Hero3DSceneProps {
  avatarAvailable: boolean;
}

type Vec3 = [number, number, number];

// Golden ratio icosahedron vertices for crisp 3D wireframe polyhedron
const PHI = (1 + Math.sqrt(5)) / 2;
const RAW_VERTICES: Vec3[] = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
];

// Normalize vertices to unit sphere
const VERTICES: Vec3[] = RAW_VERTICES.map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

// Connect nearest neighbors to form the icosahedron wireframe edges
const EDGES: [number, number][] = [];
for (let i = 0; i < VERTICES.length; i++) {
  for (let j = i + 1; j < VERTICES.length; j++) {
    const d = Math.hypot(
      VERTICES[i][0] - VERTICES[j][0],
      VERTICES[i][1] - VERTICES[j][1],
      VERTICES[i][2] - VERTICES[j][2]
    );
    if (d < 1.1) EDGES.push([i, j]);
  }
}

export function Hero3DScene({ avatarAvailable: _avatarAvailable }: Hero3DSceneProps) {
  void _avatarAvailable;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const showAvatarImage = Boolean(profile.avatarImageUrl);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let size = canvas.clientWidth || 360;

    const syncSize = () => {
      size = canvas.clientWidth || 360;
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    syncSize();

    let rotX = 0.35;
    let rotY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let rafId = 0;

    const onPointerMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetTiltY = nx * 0.65;
      targetTiltX = -ny * 0.55;
    };

    window.addEventListener("resize", syncSize);
    if (isFinePointer && !prefersReduced) {
      window.addEventListener("mousemove", onPointerMove, { passive: true });
    }

    const project = (v: Vec3, ax: number, ay: number, radius: number) => {
      // Rotate Y
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = v[0] * cosY - v[2] * sinY;
      const z1 = v[0] * sinY + v[2] * cosY;
      // Rotate X
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = v[1] * cosX - z1 * sinX;
      const z2 = v[1] * sinX + z1 * cosX;

      const perspective = 3.2 / (3.2 - z2);
      return {
        x: size / 2 + x1 * radius * perspective,
        y: size / 2 + y2 * radius * perspective,
        z: z2,
        p: perspective,
      };
    };

    const drawRing = (
      ringRadius: number,
      tiltX: number,
      tiltZ: number,
      angle: number,
      color: string,
      satelliteColor: string
    ) => {
      const segs = 72;
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const t = (i / segs) * Math.PI * 2;
        const vx = Math.cos(t);
        const vy = Math.sin(t) * Math.sin(tiltX);
        const vz = Math.sin(t) * Math.cos(tiltX);
        // Roll Z
        const rx = vx * Math.cos(tiltZ) - vy * Math.sin(tiltZ);
        const ry = vx * Math.sin(tiltZ) + vy * Math.cos(tiltZ);
        const pt = project([rx, ry, vz], rotX * 0.25 + targetTiltX * 0.4, rotY * 0.25 + targetTiltY * 0.4, ringRadius);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Orbiting glowing satellite node
      const sx = Math.cos(angle);
      const sy = Math.sin(angle) * Math.sin(tiltX);
      const sz = Math.sin(angle) * Math.cos(tiltX);
      const rvx = sx * Math.cos(tiltZ) - sy * Math.sin(tiltZ);
      const rvy = sx * Math.sin(tiltZ) + sy * Math.cos(tiltZ);
      const sPt = project([rvx, rvy, sz], rotX * 0.25 + targetTiltX * 0.4, rotY * 0.25 + targetTiltY * 0.4, ringRadius);

      ctx.beginPath();
      ctx.arc(sPt.x, sPt.y, 4 * sPt.p, 0, Math.PI * 2);
      ctx.fillStyle = satelliteColor;
      ctx.shadowColor = satelliteColor;
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const render = (time: number) => {
      if (document.hidden && !prefersReduced) {
        rafId = requestAnimationFrame(render);
        return;
      }

      if (!prefersReduced) {
        rotY += 0.0045;
        rotX = 0.35 + Math.sin(time * 0.0005) * 0.16;
      }

      const curX = rotX + targetTiltX * 0.45;
      const curY = rotY + targetTiltY * 0.45;
      const coreRadius = size * 0.33;

      ctx.clearRect(0, 0, size, size);

      // 3 tilted orbital rings with satellites
      drawRing(
        size * 0.44,
        0.58,
        -0.42,
        time * 0.0009,
        "rgba(34, 211, 238, 0.38)",
        "#22d3ee"
      );
      drawRing(
        size * 0.41,
        1.1,
        0.65,
        -time * 0.0007 + 2.1,
        "rgba(168, 85, 247, 0.35)",
        "#a855f7"
      );
      drawRing(
        size * 0.36,
        0.24,
        1.25,
        time * 0.0012 + 4.2,
        "rgba(59, 130, 246, 0.34)",
        "#60a5fa"
      );

      // Project icosahedron vertices
      const projected = VERTICES.map((v) => project(v, curX, curY, coreRadius));

      // Draw wireframe edges with depth fade
      for (const [i, j] of EDGES) {
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.14, Math.min(0.75, (avgZ + 1.2) * 0.34));
        const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
        grad.addColorStop(0, `rgba(34, 211, 238, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(59, 130, 246, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(168, 85, 247, ${alpha.toFixed(3)})`);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = avgZ > 0 ? 1.45 : 0.9;
        ctx.stroke();
      }

      // Draw glowing vertices
      for (const pt of projected) {
        const alpha = Math.max(0.28, Math.min(0.95, (pt.z + 1.25) * 0.45));
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(1.8, 2.8 * pt.p), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", syncSize);
      if (isFinePointer && !prefersReduced) {
        window.removeEventListener("mousemove", onPointerMove);
      }
    };
  }, []);

  return (
    <div className="relative mx-auto flex h-[300px] w-[300px] items-center justify-center sm:h-[380px] sm:w-[380px] lg:h-[420px] lg:w-[420px]">
      {/* Radial core glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-52 w-52 rounded-full bg-gradient-to-tr from-cyan-500/25 via-blue-600/20 to-purple-600/25 blur-3xl sm:h-64 sm:w-64"
      />

      {/* True 3D wireframe canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="relative z-10 h-full w-full"
      />

      {/* Centered Avatar / Futuristic Monogram Core */}
      <div className="absolute z-20 flex flex-col items-center">
        <div className="relative">
          <div className="animate-slow-spin pointer-events-none absolute -inset-3 rounded-full border border-dashed border-cyan-400/45" />
          <div className="animate-reverse-spin pointer-events-none absolute -inset-1.5 rounded-full border border-purple-400/35" />

          {showAvatarImage && profile.avatarImageUrl ? (
            <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-cyan-300/60 bg-white shadow-2xl shadow-cyan-500/25 sm:h-32 sm:w-32">
              <Image
                src={profile.avatarImageUrl}
                alt={profile.fullName}
                fill
                sizes="128px"
                className="object-cover object-top"
                priority
              />
            </div>
          ) : (
            <div
              className="relative flex h-24 w-24 items-center justify-center rounded-full border border-cyan-400/40 bg-gradient-to-br from-[#071127] via-[#0c1a3d] to-[#1e1042] shadow-2xl shadow-cyan-500/25 sm:h-28 sm:w-28"
              aria-label={`${profile.fullName} monogram`}
            >
              <span className="gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl">
                {profile.initials}
              </span>
            </div>
          )}

          <span
            title="Real-Time & Mobile Engineer"
            className="absolute right-0 bottom-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/40 dark:border-[#030612]"
          >
            <Radio className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
