"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info } from "lucide-react";
import { skillCategories } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { TechIcon } from "@/components/TechIcon";

const accentStyles = {
  blue: {
    ring: "ring-blue-500/25",
    iconBg: "bg-blue-500/12 text-blue-600 dark:text-blue-300",
    hoverBorder: "hover:border-blue-400/50",
    dot: "bg-blue-500",
  },
  purple: {
    ring: "ring-purple-500/25",
    iconBg: "bg-purple-500/12 text-purple-600 dark:text-purple-300",
    hoverBorder: "hover:border-purple-400/50",
    dot: "bg-purple-500",
  },
  cyan: {
    ring: "ring-cyan-500/25",
    iconBg: "bg-cyan-500/12 text-cyan-600 dark:text-cyan-300",
    hoverBorder: "hover:border-cyan-400/50",
    dot: "bg-cyan-500",
  },
} as const;

type FilterGroup = {
  id: string;
  label: string;
  categoryIds: string[] | null;
};

const filterGroups: FilterGroup[] = [
  { id: "all", label: "All Skills", categoryIds: null },
  {
    id: "mobile",
    label: "Mobile & Languages",
    categoryIds: ["languages", "mobile", "state", "async"],
  },
  {
    id: "realtime",
    label: "Real-Time & RTC",
    categoryIds: ["realtime", "rtc"],
  },
  {
    id: "backend",
    label: "Backend, Firebase & DB",
    categoryIds: ["backend", "firebase", "databases"],
  },
  {
    id: "workflow",
    label: "Tools, Deploy & AI",
    categoryIds: ["tools", "mobile-deploy", "web-deploy", "ai-tools"],
  },
];

export function Skills() {
  const [activeGroup, setActiveGroup] = useState("all");

  const selectedGroup = filterGroups.find((g) => g.id === activeGroup);
  const visibleCategories = selectedGroup?.categoryIds
    ? skillCategories.filter((cat) =>
        selectedGroup.categoryIds!.includes(cat.id)
      )
    : skillCategories;

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 h-96 bg-gradient-to-r from-sky-500/5 via-purple-500/5 to-cyan-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Skills & Technology Dashboard"
          description="Practical tools and technologies used across Flutter development, backend integration, real-time streaming, deployment, and AI-assisted workflows."
        />

        {/* Interactive group filters */}
        <div
          role="tablist"
          aria-label="Filter skills by domain"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {filterGroups.map((group) => {
            const isActive = activeGroup === group.id;
            return (
              <button
                key={group.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveGroup(group.id)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "text-white"
                    : "border border-slate-200 bg-white/70 text-slate-700 hover:border-sky-400/60 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 shadow-md shadow-blue-500/25"
                  />
                ) : null}
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Category cards grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const style = accentStyles[category.accent];
              return (
                <motion.article
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={`glass-card flex h-full flex-col rounded-2xl p-5 ${style.hoverBorder}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 ${style.iconBg} ${style.ring}`}
                    >
                      <TechIcon iconKey={category.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 sm:text-[15px] dark:text-white">
                        {category.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="group/chip flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/75 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-sky-400/60 hover:text-slate-900 dark:border-slate-700/70 dark:bg-slate-900/65 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-white"
                      >
                        <TechIcon
                          iconKey={skill.iconKey}
                          className="h-3.5 w-3.5 shrink-0 text-sky-600 transition-transform group-hover/chip:scale-110 dark:text-cyan-300"
                        />
                        <span>{skill.name}</span>
                      </li>
                    ))}
                  </ul>

                  {category.note ? (
                    <div className="mt-auto pt-4">
                      <p className="flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/8 p-2.5 text-[11px] leading-relaxed text-amber-800 dark:text-amber-200/90">
                        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-300" />
                        <span>{category.note}</span>
                      </p>
                    </div>
                  ) : null}
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
