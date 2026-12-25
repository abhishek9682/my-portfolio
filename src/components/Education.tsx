"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Calendar, GraduationCap, Medal } from "lucide-react";
import { education } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Education() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 75%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });

  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          description="Academic foundation in Computer Science & Engineering and secondary schooling."
        />

        <div ref={containerRef} className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-4 w-[2px] rounded-full bg-slate-200/80 sm:left-6 dark:bg-slate-800/90"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute top-3 bottom-3 left-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-400 shadow-[0_0_12px_rgba(168,85,247,0.55)] sm:left-6"
          />

          <div className="space-y-6">
            {education.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: "easeOut",
                }}
                className="relative pl-12 sm:pl-16"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-[7px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-purple-500 to-cyan-400 shadow-md shadow-purple-500/25 sm:left-[15px] dark:border-[#030612]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>

                <div className="glass-card glass-card-hover flex flex-col gap-4 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-purple-600 dark:text-purple-300">
                      <GraduationCap className="h-4 w-4" />
                      <span>{item.institution}</span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
                      {item.degree}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">
                      <Calendar className="h-3 w-3 text-sky-500 dark:text-cyan-400" />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                      <Medal className="h-3 w-3" />
                      {item.score}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
