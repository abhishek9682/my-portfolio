"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Radio,
} from "lucide-react";
import { profile, resumeConfig } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcon";

interface HeroProps {
  resumeAvailable: boolean;
  avatarAvailable: boolean;
}

const floatingBadges = [
  {
    name: "Flutter",
    iconKey: "flutter",
    className: "top-4 -left-2 sm:-left-10 animate-float-gentle",
  },
  {
    name: "Dart",
    iconKey: "dart",
    className: "top-14 -right-2 sm:-right-8 animate-float-delayed",
  },
  {
    name: "Firebase",
    iconKey: "flame",
    className: "bottom-24 -left-3 sm:-left-10 animate-float-delayed",
  },
  {
    name: "WebSockets",
    iconKey: "radio",
    className: "bottom-12 -right-2 sm:-right-10 animate-float-gentle",
  },
  {
    name: "Laravel",
    iconKey: "server",
    className: "-bottom-3 left-10 sm:left-16 animate-float-gentle",
  },
  {
    name: "REST APIs",
    iconKey: "globe",
    className: "-top-6 right-10 sm:right-14 animate-float-delayed",
  },
];

export function Hero({ resumeAvailable, avatarAvailable }: HeroProps) {
  const showAvatarImage = Boolean(profile.avatarImageUrl && avatarAvailable);
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 lg:pt-24"
    >
      {/* Background mesh + subtle architectural grid */}
      <div className="ambient-mesh pointer-events-none absolute inset-0" />
      <div className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]" />
      <div className="pointer-events-none absolute top-1/4 -left-24 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-500/20" />
      <div className="pointer-events-none absolute right-0 bottom-10 h-80 w-80 rounded-full bg-purple-600/15 blur-3xl dark:bg-purple-600/20" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-sky-500/25 bg-white/75 px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md dark:border-cyan-400/25 dark:bg-slate-900/70 dark:text-slate-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Open to Flutter Developer opportunities</span>
            <span className="hidden text-slate-400 sm:inline">•</span>
            <span className="hidden items-center gap-1 text-slate-500 sm:inline-flex dark:text-slate-400">
              <MapPin className="h-3 w-3" />
              {profile.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
            className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
          >
            <span className="block">{profile.displayName}</span>
            <span className="gradient-text mt-2 block text-2xl font-bold tracking-tight sm:text-3xl lg:text-[2.1rem]">
              {profile.heroTitle}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: "easeOut" }}
            className="mt-5 text-lg font-medium text-slate-800 sm:text-xl dark:text-slate-100"
          >
            &ldquo;{profile.tagline}&rdquo;
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400"
          >
            {profile.heroDescription}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:brightness-110"
            >
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            {resumeAvailable ? (
              <a
                href={resumeConfig.filePath}
                download={resumeConfig.fileName}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-md transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            ) : (
              <a
                href="#resume"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-800 backdrop-blur-md transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            )}

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-transparent px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-200 dark:hover:bg-slate-800/70 dark:hover:text-white"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </motion.div>

          {/* Social links & core stack strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34, ease: "easeOut" }}
            className="mt-8 flex flex-wrap items-center gap-5 border-t border-slate-200/80 pt-6 dark:border-slate-800/80"
          >
            <div className="flex items-center gap-2.5">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="glass-card flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:text-slate-200 dark:hover:text-cyan-300"
              >
                <TechIcon iconKey="github" className="h-4.5 w-4.5" />
              </a>
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="glass-card flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:text-slate-200 dark:hover:text-cyan-300"
              >
                <TechIcon iconKey="linkedin" className="h-4.5 w-4.5" />
              </a>
              <a
                href={`mailto:${profile.socials.email}`}
                aria-label="Send email"
                className="glass-card flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:text-slate-200 dark:hover:text-cyan-300"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>

            <div className="hidden h-6 w-px bg-slate-200 sm:block dark:bg-slate-800" />

            <div className="flex flex-wrap gap-1.5">
              {profile.primaryTechnologies.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="rounded-md bg-slate-200/60 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:bg-slate-800/70 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right abstract developer visual with initials avatar & floating tech pills */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.16, ease: "easeOut" }}
          className="relative mx-auto flex w-full max-w-md items-center justify-center py-6 lg:col-span-5"
        >
          {/* Outer orbital ring */}
          <div className="animate-slow-spin pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-dashed border-sky-500/25 sm:h-[360px] sm:w-[360px] dark:border-cyan-400/20" />
          <div className="pointer-events-none absolute h-[250px] w-[250px] rounded-full border border-purple-500/20 sm:h-[285px] sm:w-[285px]" />

          {/* Main avatar glass panel */}
          <div className="glass-card relative z-10 flex w-full max-w-[300px] flex-col items-center rounded-3xl p-6 shadow-2xl shadow-blue-950/15 sm:max-w-[320px] dark:shadow-blue-950/50">
            <div className="relative mb-5">
              <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-cyan-400/40 via-blue-500/40 to-purple-500/40 blur-lg" />
              {showAvatarImage && profile.avatarImageUrl ? (
                <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-white/80 bg-white shadow-lg ring-2 ring-sky-500/30 dark:border-slate-800 dark:ring-cyan-400/30">
                  <Image
                    src={profile.avatarImageUrl}
                    alt={profile.fullName}
                    fill
                    sizes="128px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              ) : (
                <div
                  className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-slate-900 via-blue-950 to-purple-950 shadow-inner"
                  aria-label={`${profile.fullName} initials avatar`}
                >
                  <span className="gradient-text text-4xl font-extrabold tracking-tight">
                    {profile.initials}
                  </span>
                </div>
              )}
              <span
                title="Flutter & Real-Time Developer"
                className="absolute right-0 bottom-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-sky-500 text-white shadow-md dark:border-[#0a1024]"
              >
                <Radio className="h-3.5 w-3.5" />
              </span>
            </div>

            <div className="text-center">
              <p className="text-base font-bold text-slate-900 dark:text-white">
                {profile.fullName}
              </p>
              <p className="mt-0.5 font-mono text-xs text-sky-600 dark:text-cyan-300">
                1+ yr • Flutter &amp; Real-Time Apps
              </p>
            </div>

            {/* Subtle code-architecture snippet motif */}
            <div className="mt-5 w-full rounded-2xl border border-slate-200/80 bg-slate-950/95 p-3.5 font-mono text-[11px] leading-relaxed text-slate-300 dark:border-slate-700/70">
              <div className="mb-2 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                <span className="ml-auto text-[10px] text-slate-500">
                  live_stream_bloc.dart
                </span>
              </div>
              <p>
                <span className="text-purple-400">final</span> stream ={" "}
                <span className="text-cyan-300">StreamController</span>();
              </p>
              <p>
                <span className="text-sky-400">socket</span>.listen(
                <span className="text-emerald-300">&apos;pk.battle&apos;</span>);
              </p>
              <p>
                <span className="text-sky-400">rtc</span>.joinRoom(
                <span className="text-amber-300">roomId</span>);
              </p>
            </div>

            {!showAvatarImage ? (
              <p className="mt-3 text-[10px] text-slate-500 dark:text-slate-400">
                Replaceable portrait slot — initials avatar active
              </p>
            ) : null}
          </div>

          {/* Floating animated tech badges */}
          {floatingBadges.map((badge) => (
            <div
              key={badge.name}
              className={`glass-card absolute z-20 hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-slate-800 shadow-lg sm:flex dark:text-slate-100 ${badge.className}`}
            >
              <TechIcon
                iconKey={badge.iconKey}
                className="h-3.5 w-3.5 text-sky-500 dark:text-cyan-300"
              />
              {badge.name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
