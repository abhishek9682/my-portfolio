"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  Info,
  Sparkles,
} from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectMockup } from "@/components/ProjectMockup";
import { TechIcon } from "@/components/TechIcon";
import { TiltCard } from "@/components/TiltCard";

export function Projects() {
  const [expandedIds, setExpandedIds] = useState<string[]>(["laki-star"]);

  const toggleProject = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects I've Contributed To"
          description="Production mobile applications spanning live-streaming entertainment, real-time WebSockets/RTC, and a dual-app tailoring marketplace."
        />

        <div className="mt-14 space-y-10">
          {projects.map((project, idx) => {
            const isExpanded = expandedIds.includes(project.id);
            const isCyan = project.accent === "cyan";

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: "easeOut",
                }}
              >
                <TiltCard maxTilt={2} className="rounded-3xl">
                  <article
                    className={`glass-card glow-ring overflow-hidden rounded-3xl transition ${
                      isCyan
                        ? "hover:border-cyan-400/45 hover:shadow-2xl hover:shadow-cyan-950/25"
                        : "hover:border-purple-400/45 hover:shadow-2xl hover:shadow-purple-950/25"
                    }`}
                  >
                    <div className="relative z-20 grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                      {/* Visual Column */}
                      <div
                        className={`lg:col-span-5 ${
                          idx % 2 === 1 ? "lg:order-2" : ""
                        }`}
                      >
                        <ProjectMockup project={project} />
                      </div>

                      {/* Overview Column */}
                      <div
                        className={`flex flex-col lg:col-span-7 ${
                          idx % 2 === 1 ? "lg:order-1" : ""
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold tracking-wider uppercase ${
                              isCyan
                                ? "bg-cyan-500/12 text-cyan-700 ring-1 ring-cyan-500/25 dark:text-cyan-300"
                                : "bg-purple-500/12 text-purple-700 ring-1 ring-purple-500/25 dark:text-purple-300"
                            }`}
                          >
                            {project.category}
                          </span>

                          {project.achievement ? (
                            <span
                              title={project.achievement.attribution}
                              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300"
                            >
                              <Download className="h-3.5 w-3.5" />
                              {project.achievement.value}{" "}
                              {project.achievement.label}
                            </span>
                          ) : null}
                        </div>

                        <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                          {project.description}
                        </p>

                        {project.achievement ? (
                          <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400">
                            Note: {project.achievement.value} downloads
                            represents the reach of the {project.shortTitle}{" "}
                            application on Google Play Store.
                          </p>
                        ) : null}

                        {/* Tech stack tags */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-slate-700/70 dark:bg-slate-800/75 dark:text-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => toggleProject(project.id)}
                            aria-expanded={isExpanded}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 transition hover:brightness-110 sm:text-sm"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            {isExpanded
                              ? "Hide Details"
                              : "Explore Features & Contributions"}
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {project.playStoreUrl ? (
                            <a
                              href={project.playStoreUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-cyan-400 hover:text-sky-600 sm:text-sm dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-cyan-400"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              Google Play Store
                            </a>
                          ) : null}

                          {project.githubUrl ? (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-cyan-400 sm:text-sm dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
                            >
                              <TechIcon
                                iconKey="github"
                                className="h-3.5 w-3.5"
                              />
                              Source Code
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    {/* Expandable Technical Details Drawer */}
                    <AnimatePresence initial={false}>
                      {isExpanded ? (
                        <motion.div
                          key={`${project.id}-details`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="relative z-20 overflow-hidden border-t border-slate-200/80 bg-slate-50/75 dark:border-slate-800/80 dark:bg-[#050b1d]/85"
                        >
                          <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
                            {/* Key Features */}
                            <div className="lg:col-span-5">
                              <h4 className="font-mono text-xs font-bold tracking-wider text-sky-600 uppercase dark:text-cyan-300">
                                Key Features
                              </h4>
                              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                                {project.keyFeatures.map((feature) => (
                                  <li
                                    key={feature}
                                    className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300"
                                  >
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* My Technical Contributions */}
                            <div className="lg:col-span-7">
                              <h4 className="font-mono text-xs font-bold tracking-wider text-purple-600 uppercase dark:text-purple-300">
                                My Technical Contributions
                              </h4>
                              <ul className="mt-4 space-y-2.5">
                                {project.contributions.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 rounded-xl border border-slate-200/70 bg-white/80 p-3 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/65 dark:text-slate-300"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>

                              {project.accuracyNote ? (
                                <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/8 p-3 text-xs leading-relaxed text-amber-800 dark:text-amber-200/90">
                                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
                                  <span>{project.accuracyNote}</span>
                                </p>
                              ) : null}
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
