"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Info } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { TechIcon } from "@/components/TechIcon";
import { TiltCard } from "@/components/TiltCard";

interface DashboardCategory {
  id: string;
  group: "mobile" | "backend" | "data" | "workflow";
  title: string;
  description: string;
  icon: string;
  accent: "cyan" | "blue" | "purple";
  note?: string;
  skills: { name: string; iconKey: string }[];
}

const dashboardCategories: DashboardCategory[] = [
  {
    id: "flutter-dart",
    group: "mobile",
    title: "Flutter & Dart",
    description: "Cross-platform mobile apps, responsive UI, and async streams.",
    icon: "flutter",
    accent: "cyan",
    skills: [
      { name: "Flutter", iconKey: "flutter" },
      { name: "Dart", iconKey: "dart" },
      { name: "Java", iconKey: "java" },
      { name: "Python (Basic)", iconKey: "python" },
      { name: "Material Design", iconKey: "layout" },
      { name: "Responsive UI", iconKey: "monitor" },
      { name: "Dart Streams", iconKey: "activity" },
      { name: "StreamController", iconKey: "sliders" },
      { name: "Async / Await", iconKey: "clock" },
    ],
  },
  {
    id: "state-mgmt",
    group: "mobile",
    title: "Provider & GetX",
    description: "Predictable state management and real-time UI sync.",
    icon: "layers",
    accent: "purple",
    skills: [
      { name: "Provider", iconKey: "layers" },
      { name: "GetX", iconKey: "zap" },
      { name: "StreamSubscription", iconKey: "repeat" },
      { name: "Real-Time State Sync", iconKey: "refresh" },
      { name: "Clean Architecture", iconKey: "box" },
      { name: "MVVM", iconKey: "layout" },
    ],
  },
  {
    id: "backend-apis",
    group: "backend",
    title: "Laravel, Node.js & Express.js",
    description: "REST API integration and full-stack service familiarity.",
    icon: "server",
    accent: "blue",
    skills: [
      { name: "Laravel", iconKey: "server" },
      { name: "Node.js", iconKey: "terminal" },
      { name: "Express.js", iconKey: "route" },
      { name: "REST APIs", iconKey: "globe" },
      { name: "JSON Handling", iconKey: "code" },
      { name: "JWT Auth", iconKey: "shield" },
    ],
  },
  {
    id: "realtime-rtc",
    group: "backend",
    title: "REST APIs, WebSockets & RTC",
    description: "Live rooms, gifting, PK battles, and bidirectional events.",
    icon: "radio",
    accent: "cyan",
    note: "Flutter-side WebSocket integration implemented independently. Laravel Reverb backend events built with AI assistance.",
    skills: [
      { name: "WebSockets", iconKey: "radio" },
      { name: "Laravel Reverb", iconKey: "wifi" },
      { name: "Channel Subscriptions", iconKey: "hash" },
      { name: "Event Listeners", iconKey: "ear" },
      { name: "Kliff RTC", iconKey: "video" },
      { name: "Audio/Video Streaming", iconKey: "mic" },
      { name: "Virtual Gifting", iconKey: "gift" },
      { name: "PK Battles", iconKey: "swords" },
    ],
  },
  {
    id: "firebase",
    group: "data",
    title: "Firebase",
    description: "Authentication, cloud data, messaging, and crash reporting.",
    icon: "flame",
    accent: "cyan",
    skills: [
      { name: "Email/Password Auth", iconKey: "shield" },
      { name: "Cloud Firestore", iconKey: "database" },
      { name: "Firebase Storage", iconKey: "hard-drive" },
      { name: "FCM Notifications", iconKey: "bell" },
      { name: "Crashlytics", iconKey: "bug" },
      { name: "Firebase Console", iconKey: "flame" },
    ],
  },
  {
    id: "databases",
    group: "data",
    title: "MongoDB, MySQL & Redis",
    description: "Document, relational, and in-memory caching data stores.",
    icon: "database",
    accent: "purple",
    skills: [
      { name: "MongoDB", iconKey: "database" },
      { name: "MySQL", iconKey: "table" },
      { name: "Redis", iconKey: "cpu" },
    ],
  },
  {
    id: "tools-deploy",
    group: "workflow",
    title: "Git, GitHub, Tools & Releases",
    description: "Engineering toolchain and mobile/web release management.",
    icon: "wrench",
    accent: "blue",
    skills: [
      { name: "Git", iconKey: "git-branch" },
      { name: "GitHub", iconKey: "github" },
      { name: "Android Studio", iconKey: "box" },
      { name: "VS Code", iconKey: "code" },
      { name: "Postman", iconKey: "send" },
      { name: "Play Console", iconKey: "play" },
      { name: "App Store Connect", iconKey: "cloud" },
      { name: "APK/AAB Releases", iconKey: "package" },
      { name: "Vercel & Render", iconKey: "triangle" },
    ],
  },
  {
    id: "ai-tools",
    group: "workflow",
    title: "AI-Assisted Development",
    description:
      "Code generation, debugging, refactoring, UI prototyping & API integration.",
    icon: "sparkles",
    accent: "purple",
    skills: [
      { name: "Claude", iconKey: "sparkles" },
      { name: "Cursor", iconKey: "terminal" },
      { name: "Antigravity", iconKey: "orbit" },
      { name: "Windsurf", iconKey: "wind" },
      { name: "Codex", iconKey: "code" },
    ],
  },
];

const filters = [
  { id: "all", label: "All (8)" },
  { id: "mobile", label: "Mobile & State" },
  { id: "backend", label: "Backend & Real-Time" },
  { id: "data", label: "Firebase & DB" },
  { id: "workflow", label: "Tools & AI" },
] as const;

const accentMap = {
  cyan: "bg-cyan-500/12 text-cyan-600 ring-cyan-500/25 dark:text-cyan-300",
  blue: "bg-blue-500/12 text-blue-600 ring-blue-500/25 dark:text-blue-300",
  purple: "bg-purple-500/12 text-purple-600 ring-purple-500/25 dark:text-purple-300",
} as const;

export function Skills() {
  const [active, setActive] = useState<string>("all");

  const visible =
    active === "all"
      ? dashboardCategories
      : dashboardCategories.filter((cat) => cat.group === active);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technology Dashboard"
          title="Skills & Engineering Stack"
          description="A balanced, interactive overview of the languages, frameworks, real-time systems, cloud services, and AI-assisted tools I work with."
        />

        {/* Animated filter tabs */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {filters.map((filter) => {
            const isActive = active === filter.id;
            return (
              <button
                key={filter.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActive(filter.id)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? "text-white"
                    : "border border-slate-200/90 bg-white/75 text-slate-700 hover:border-cyan-400/60 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/65 dark:text-slate-300 dark:hover:border-cyan-400/50 dark:hover:text-cyan-300"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 shadow-md shadow-cyan-500/25"
                  />
                ) : null}
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Even symmetric 2-column / 4-column desktop grid (8 cards = zero orphans!) */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((category) => (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <TiltCard maxTilt={2.5} className="h-full rounded-2xl">
                  <article className="glass-card glass-card-hover flex h-full flex-col rounded-2xl p-5 sm:p-6">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1 ${accentMap[category.accent]}`}
                      >
                        <TechIcon iconKey={category.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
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
                          className="group/chip flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/80 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-slate-900 dark:border-slate-700/70 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-cyan-400/50 dark:hover:text-white"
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
                  </article>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
