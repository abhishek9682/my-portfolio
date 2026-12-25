"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, Calendar, ExternalLink, MapPin } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });

  return (
    <section id="experience" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Professional Experience"
          description="Roles focused on Flutter mobile application development, backend API integration, Firebase services, and production app delivery."
        />

        <div ref={containerRef} className="relative mt-14">
          {/* Base timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-[2px] rounded-full bg-slate-200/80 sm:left-6 dark:bg-slate-800/90"
          />
          {/* Scroll-animated glowing beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute top-2 bottom-2 left-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_12px_rgba(34,211,238,0.6)] sm:left-6"
          />

          <div className="space-y-7">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: "easeOut",
                }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Animated node indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-[7px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-white shadow-md sm:left-[15px] dark:border-[#030612] ${
                    exp.current
                      ? "bg-gradient-to-br from-emerald-400 to-cyan-500 shadow-emerald-500/40"
                      : "bg-gradient-to-br from-cyan-400 to-purple-500 shadow-sky-500/30"
                  }`}
                >
                  {exp.current ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                  ) : null}
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>

                <div
                  className={`glass-card glass-card-hover rounded-3xl p-6 sm:p-7 ${
                    exp.current ? "glow-ring" : ""
                  }`}
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-cyan-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.role}</span>
                        {exp.current ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-semibold tracking-normal text-emerald-700 normal-case dark:text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Current
                          </span>
                        ) : null}
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                          {exp.company}
                        </h3>
                        {exp.websiteUrl ? (
                          <a
                            href={exp.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-700 transition hover:border-cyan-400 hover:bg-cyan-500/18 dark:text-cyan-300"
                          >
                            Website
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : null}
                      </div>

                      {exp.companyDescription ? (
                        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {exp.companyDescription}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-slate-600 sm:flex-col sm:items-end dark:text-slate-400">
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/85 px-3 py-1 font-mono font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/75 dark:text-slate-200">
                        <Calendar className="h-3 w-3 text-sky-500 dark:text-cyan-400" />
                        {exp.duration}
                      </span>
                      {exp.location ? (
                        <span className="inline-flex items-center gap-1 px-1">
                          <MapPin className="h-3 w-3 text-purple-500 dark:text-purple-400" />
                          {exp.location}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-4 dark:border-slate-800/80">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-sky-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-700 dark:bg-cyan-400/10 dark:text-cyan-200"
                      >
                        {tech}
                      </span>
                    ))}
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
