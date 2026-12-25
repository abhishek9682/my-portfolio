"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Download,
  Flame,
  Layers,
  Radio,
  Smartphone,
} from "lucide-react";
import { aboutData } from "@/data/portfolio";
import type { AboutHighlight } from "@/types/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { TiltCard } from "@/components/TiltCard";

function HighlightIcon({ icon }: { icon: AboutHighlight["icon"] }) {
  const cls = "h-5 w-5";
  switch (icon) {
    case "briefcase":
      return <Briefcase className={cls} />;
    case "download":
      return <Download className={cls} />;
    case "smartphone":
      return <Smartphone className={cls} />;
    case "radio":
      return <Radio className={cls} />;
    case "flame":
      return <Flame className={cls} />;
    case "layers":
    default:
      return <Layers className={cls} />;
  }
}

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profile & Focus"
          title={aboutData.heading}
          description="Focused on reliable cross-platform mobile engineering, clean integration patterns, and responsive real-time experiences."
        />

        {/* Verified animated metric strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="glass-card glass-card-hover rounded-2xl p-5 text-center">
            <p className="gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl">
              <AnimatedCounter value={1} suffix="+" />
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
              Year Experience
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              Flutter &amp; mobile engineering
            </p>
          </div>
          <div className="glass-card glass-card-hover rounded-2xl p-5 text-center">
            <p className="gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl">
              <AnimatedCounter value={50} suffix="K+" />
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
              App Downloads
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              Laki Star app reach
            </p>
          </div>
          <div className="glass-card glass-card-hover rounded-2xl p-5 text-center">
            <p className="gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl">
              <AnimatedCounter value={4} />
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
              Roles Held
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              IT &amp; software companies
            </p>
          </div>
          <div className="glass-card glass-card-hover rounded-2xl p-5 text-center">
            <p className="gradient-text text-3xl font-extrabold tracking-tight sm:text-4xl">
              <AnimatedCounter value={2} />
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
              Featured Apps
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
              Laki Star &amp; MINT
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Narrative card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, ease: "easeOut" }}
            className="glass-card glow-ring rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
              {aboutData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Highlight cards with subtle 3D tilt */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {aboutData.highlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: "easeOut",
                }}
              >
                <TiltCard maxTilt={3.5} className="h-full rounded-2xl">
                  <div className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-5">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 via-blue-500/15 to-purple-500/15 text-sky-600 ring-1 ring-sky-500/20 dark:text-cyan-300 dark:ring-cyan-400/25">
                        <HighlightIcon icon={item.icon} />
                      </span>
                      <span className="font-mono text-[10px] font-medium text-slate-500 uppercase dark:text-slate-400">
                        {item.label}
                      </span>
                    </div>
                    <p className="mt-4 text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                      {item.value}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
