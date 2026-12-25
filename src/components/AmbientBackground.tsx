"use client";

import dynamic from "next/dynamic";

const ParticleNetwork = dynamic(
  () =>
    import("@/components/ParticleNetwork").then((mod) => mod.ParticleNetwork),
  { ssr: false }
);

const MouseGlow = dynamic(
  () => import("@/components/MouseGlow").then((mod) => mod.MouseGlow),
  { ssr: false }
);

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Animated aurora gradient blobs */}
      <div className="animate-aurora absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-sky-500/14 blur-[110px] dark:bg-sky-500/18" />
      <div className="animate-aurora-reverse absolute top-[22%] -right-28 h-[560px] w-[560px] rounded-full bg-purple-600/12 blur-[120px] dark:bg-purple-600/18" />
      <div className="animate-aurora absolute -bottom-32 left-[30%] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[110px] dark:bg-cyan-500/14" />

      {/* Subtle drifting architectural grid */}
      <div className="bg-tech-grid animate-grid-drift absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_40%,black,transparent)]" />

      {/* Interactive particle network + cursor spotlight */}
      <ParticleNetwork />
      <MouseGlow />
    </div>
  );
}
