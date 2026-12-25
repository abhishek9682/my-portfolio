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
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Introduction"
          title={aboutData.heading}
          description="Focused on reliable cross-platform mobile engineering, clean integration patterns, and responsive real-time experiences."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.48, ease: "easeOut" }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <div className="space-y-4 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
              {aboutData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {aboutData.highlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: "easeOut" }}
                className="glass-card glass-card-hover group rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500/15 via-blue-500/15 to-purple-500/15 text-sky-600 ring-1 ring-sky-500/20 transition group-hover:scale-105 dark:text-cyan-300 dark:ring-cyan-400/20">
                    <HighlightIcon icon={item.icon} />
                  </span>
                  <span className="font-mono text-[11px] font-medium text-slate-500 uppercase dark:text-slate-400">
                    {item.label}
                  </span>
                </div>
                <p className="mt-4 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {item.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
