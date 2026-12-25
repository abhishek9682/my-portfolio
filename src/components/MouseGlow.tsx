"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function MouseGlow() {
  const [enabled, setEnabled] = useState(false);
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);

  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });

  useEffect(() => {
    const canHover = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!canHover || reduced || window.innerWidth < 1024) return;

    const frame = requestAnimationFrame(() => setEnabled(true));

    const handleMove = (e: MouseEvent) => {
      rawX.set(e.clientX - 280);
      rawY.set(e.clientY - 280);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMove);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.12)_0%,rgba(59,130,246,0.08)_38%,rgba(168,85,247,0.05)_62%,transparent_75%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(34,211,238,0.14)_0%,rgba(59,130,246,0.09)_38%,rgba(168,85,247,0.06)_62%,transparent_75%)]"
    />
  );
}
