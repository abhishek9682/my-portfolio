"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { profile, resumeConfig } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcon";
import { TypingRoles } from "@/components/TypingRoles";
import { MagneticButton } from "@/components/MagneticButton";

const Hero3DScene = dynamic(
  () => import("@/components/Hero3DScene").then((mod) => mod.Hero3DScene),
  {
    ssr: false,
    loading: () => (
      <div className="mx-auto flex h-[300px] w-[300px] items-center justify-center sm:h-[380px] sm:w-[380px] lg:h-[420px] lg:w-[420px]">
        <div className="h-28 w-28 animate-pulse rounded-full border border-cyan-400/30 bg-slate-900/60" />
      </div>
    ),
  }
);

interface HeroProps {
  resumeAvailable: boolean;
  avatarAvailable: boolean;
}

const roles = [
  "Flutter Developer",
  "Mobile App Developer",
  "Full-Stack Developer",
];

const floatingBadges = [
  {
    name: "Flutter",
    iconKey: "flutter",
    className: "top-6 left-0 sm:-left-4 animate-float-gentle",
  },
  {
    name: "Dart",
    iconKey: "dart",
    className: "top-16 right-0 sm:-right-4 animate-float-delayed",
  },
  {
    name: "Firebase",
    iconKey: "flame",
    className: "bottom-20 -left-2 sm:-left-6 animate-float-delayed",
  },
  {
    name: "WebSockets",
    iconKey: "radio",
    className: "bottom-8 right-0 sm:-right-2 animate-float-gentle",
  },
];

export function Hero({ resumeAvailable, avatarAvailable }: HeroProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-x-clip pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-24"
    >
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Content Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-500/25 bg-white/75 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md dark:border-cyan-400/25 dark:bg-slate-900/70 dark:text-slate-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Available for Flutter roles</span>
            <span className="hidden text-slate-400 sm:inline">•</span>
            <span className="hidden items-center gap-1 text-slate-500 sm:inline-flex dark:text-slate-400">
              <MapPin className="h-3 w-3" />
              Noida, India
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05, ease: "easeOut" }}
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08] dark:text-white"
          >
            {profile.fullName}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
            className="mt-3"
          >
            <TypingRoles roles={roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
            className="gradient-text mt-4 text-xl font-bold leading-snug tracking-tight sm:text-2xl lg:text-[1.75rem]"
          >
            {profile.heroTitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
            className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300"
          >
            {profile.heroDescription}
          </motion.p>

          {/* Magnetic CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton strength={0.22}>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.18}>
              {resumeAvailable ? (
                <a
                  href={resumeConfig.filePath}
                  download={resumeConfig.fileName}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300/90 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-md transition hover:border-cyan-400 hover:text-sky-600 dark:border-cyan-400/30 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-cyan-300 dark:hover:text-cyan-300"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              ) : (
                <a
                  href="#resume"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300/90 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-md transition hover:border-cyan-400 hover:text-sky-600 dark:border-cyan-400/30 dark:bg-slate-900/70 dark:text-slate-100 dark:hover:border-cyan-300 dark:hover:text-cyan-300"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              )}
            </MagneticButton>
          </motion.div>

          {/* Social links & core tech pills */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.36, ease: "easeOut" }}
            className="mt-7 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-5 dark:border-slate-800/80"
          >
            <div className="flex items-center gap-2">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="glass-card flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:border-cyan-400 hover:text-sky-600 dark:text-slate-200 dark:hover:text-cyan-300"
              >
                <TechIcon iconKey="github" className="h-4 w-4" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="glass-card flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:border-cyan-400 hover:text-sky-600 dark:text-slate-200 dark:hover:text-cyan-300"
              >
                <TechIcon iconKey="linkedin" className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profile.socials.email}`}
                aria-label="Send email"
                className="glass-card flex h-9 w-9 items-center justify-center rounded-full text-slate-700 hover:border-cyan-400 hover:text-sky-600 dark:text-slate-200 dark:hover:text-cyan-300"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <div className="hidden h-5 w-px bg-slate-200 sm:block dark:bg-slate-800" />

            <div className="flex flex-wrap gap-1.5">
              {profile.primaryTechnologies.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-slate-200/80 bg-white/70 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-cyan-400/15 dark:bg-slate-900/60 dark:text-cyan-100/85"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right 3D Interactive Technology Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[420px] lg:col-span-5"
        >
          <Hero3DScene avatarAvailable={avatarAvailable} />

          {/* Floating animated tech badges */}
          {floatingBadges.map((badge) => (
            <div
              key={badge.name}
              className={`glass-card glow-ring absolute z-30 hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-slate-800 shadow-lg sm:flex dark:text-slate-100 ${badge.className}`}
            >
              <TechIcon
                iconKey={badge.iconKey}
                className="h-3.5 w-3.5 text-sky-500 dark:text-cyan-300"
              />
              {badge.name}
            </div>
          ))}

          {/* Floating code snippet pill */}
          <div className="glass-card animate-float-delayed mx-auto mt-2 w-full max-w-[290px] rounded-2xl p-3 font-mono text-[11px] leading-relaxed text-slate-700 shadow-xl sm:absolute sm:right-2 sm:-bottom-2 sm:mt-0 sm:w-auto sm:max-w-[260px] dark:border-cyan-400/20 dark:bg-[#050c20]/90 dark:text-slate-300">
            <div className="mb-1.5 flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              <span className="ml-auto text-[10px] text-slate-400">
                realtime.dart
              </span>
            </div>
            <p>
              <span className="text-purple-500 dark:text-purple-400">
                socket
              </span>
              .on(
              <span className="text-emerald-600 dark:text-emerald-300">
                &apos;pk.battle&apos;
              </span>
              );
            </p>
            <p>
              <span className="text-sky-600 dark:text-cyan-300">stream</span>
              .add(event);
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
