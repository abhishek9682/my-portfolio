"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Professional Experience"
          description="Roles focused on Flutter mobile application development, backend API integration, Firebase services, and production app delivery."
        />

        <div className="relative mt-14">
          {/* Vertical gradient timeline line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500/40 sm:left-6"
          />

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: "easeOut" }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-cyan-400 to-purple-500 shadow-md shadow-sky-500/30 sm:left-3.5 dark:border-[#050816]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>

                <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-cyan-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.role}</span>
                        {exp.current ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold tracking-normal text-emerald-700 normal-case dark:text-emerald-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Current
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-1.5 text-xl font-bold text-slate-900 dark:text-white">
                        {exp.company}
                      </h3>
                      {exp.companyDescription ? (
                        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {exp.companyDescription}
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-slate-600 sm:flex-col sm:items-end dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 font-mono font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200">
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
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-sky-500 to-purple-500" />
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
