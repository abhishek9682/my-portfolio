"use client";

import Image from "next/image";
import {
  CheckCircle2,
  Gift,
  MapPin,
  MessageCircle,
  Radio,
  Scissors,
  ShieldCheck,
  Smartphone,
  Swords,
  Users,
  Video,
} from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectMockupProps {
  project: ProjectItem;
}

/**
 * Displays a real project screenshot if previewImageUrl is provided; otherwise
 * renders an honest, clearly labeled architectural illustration (never fake screenshots).
 */
export function ProjectMockup({ project }: ProjectMockupProps) {
  if (project.previewImageUrl) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-950 dark:border-slate-700/80">
        <Image
          src={project.previewImageUrl}
          alt={`${project.shortTitle} application preview`}
          fill
          className="object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  if (project.mockupType === "laki-star") {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-slate-950 via-[#091834] to-[#1a103a] p-5 text-white shadow-inner sm:p-6">
        <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-cyan-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-purple-600/25 blur-3xl" />

        <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-mono text-[11px] tracking-wider text-cyan-200 uppercase">
              Live Room Architecture
            </span>
          </div>
          <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
            Illustration
          </span>
        </div>

        {/* Abstract live-room + PK battle diagram */}
        <div className="relative mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-cyan-400/25 bg-white/5 p-3">
            <div className="flex items-center justify-between text-[11px] text-cyan-200">
              <span className="inline-flex items-center gap-1 font-semibold">
                <Video className="h-3.5 w-3.5" />
                Host A
              </span>
              <span className="font-mono text-[10px] text-cyan-300/80">RTC</span>
            </div>
            <div className="mt-3 h-14 rounded-lg bg-gradient-to-br from-cyan-500/25 to-blue-600/20 p-2">
              <div className="h-2 w-12 rounded-full bg-cyan-300/40" />
              <div className="mt-2 h-2 w-20 rounded-full bg-white/15" />
            </div>
          </div>

          <div className="rounded-xl border border-purple-400/25 bg-white/5 p-3">
            <div className="flex items-center justify-between text-[11px] text-purple-200">
              <span className="inline-flex items-center gap-1 font-semibold">
                <Swords className="h-3.5 w-3.5" />
                Host B
              </span>
              <span className="font-mono text-[10px] text-purple-300/80">PK</span>
            </div>
            <div className="mt-3 h-14 rounded-lg bg-gradient-to-br from-purple-500/25 to-pink-600/20 p-2">
              <div className="h-2 w-14 rounded-full bg-purple-300/40" />
              <div className="mt-2 h-2 w-16 rounded-full bg-white/15" />
            </div>
          </div>
        </div>

        {/* Event Pipeline Strip */}
        <div className="relative mt-4 space-y-2 rounded-xl border border-white/10 bg-black/30 p-3 font-mono text-[11px]">
          <div className="flex items-center justify-between text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Radio className="h-3.5 w-3.5 text-cyan-400" />
              Laravel Reverb WebSockets
            </span>
            <span className="text-emerald-300">stream</span>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-[10px]">
            <span className="inline-flex items-center justify-center gap-1 rounded-md bg-cyan-500/15 py-1 text-cyan-200">
              <Users className="h-3 w-3" />
              Presence
            </span>
            <span className="inline-flex items-center justify-center gap-1 rounded-md bg-purple-500/15 py-1 text-purple-200">
              <Gift className="h-3 w-3" />
              Gifting
            </span>
            <span className="inline-flex items-center justify-center gap-1 rounded-md bg-blue-500/15 py-1 text-blue-200">
              <MessageCircle className="h-3 w-3" />
              Live Chat
            </span>
          </div>
        </div>

        <p className="relative mt-3 text-center text-[10px] text-slate-400">
          Conceptual architecture visual — replaceable with actual app screenshots
        </p>
      </div>
    );
  }

  // MINT conceptual dual-app workflow illustration
  return (
    <div className="relative overflow-hidden rounded-2xl border border-purple-500/25 bg-gradient-to-br from-slate-950 via-[#151034] to-[#0a1d36] p-5 text-white shadow-inner sm:p-6">
      <div className="pointer-events-none absolute -top-12 -left-10 h-40 w-40 rounded-full bg-purple-600/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 -bottom-12 h-40 w-40 rounded-full bg-sky-500/20 blur-3xl" />

      <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Scissors className="h-3.5 w-3.5 text-purple-300" />
          <span className="font-mono text-[11px] tracking-wider text-purple-200 uppercase">
            Dual-App Marketplace Flow
          </span>
        </div>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
          Illustration
        </span>
      </div>

      <div className="relative mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-sky-400/25 bg-white/5 p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-sky-200">
            <Smartphone className="h-3.5 w-3.5" />
            Customer App
          </div>
          <ul className="mt-2.5 space-y-1.5 text-[10px] text-slate-300">
            <li className="flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-cyan-400" />
              Nearby Vendor Discovery
            </li>
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3 w-3 text-emerald-400" />
              Measurements &amp; Custom Designs
            </li>
            <li className="flex items-center gap-1.5">
              <MessageCircle className="h-3 w-3 text-sky-400" />
              Order Tracking &amp; Chat
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-purple-400/25 bg-white/5 p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-purple-200">
            <Scissors className="h-3.5 w-3.5" />
            Vendor App
          </div>
          <ul className="mt-2.5 space-y-1.5 text-[10px] text-slate-300">
            <li className="flex items-center gap-1.5">
              <ShieldCheck className="h-3 w-3 text-purple-300" />
              Aadhaar OTP KYC
            </li>
            <li className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3 w-3 text-emerald-400" />
              Stitching &amp; Rework Approval
            </li>
            <li className="flex items-center gap-1.5">
              <Radio className="h-3 w-3 text-amber-300" />
              Pricing &amp; Subscriptions
            </li>
          </ul>
        </div>
      </div>

      <div className="relative mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-black/30 px-3 py-2.5 font-mono text-[10px] text-slate-300">
        <span>Discovery</span>
        <span className="text-purple-400">→</span>
        <span>Order</span>
        <span className="text-sky-400">→</span>
        <span>Stitching</span>
        <span className="text-emerald-400">→</span>
        <span>Fulfillment</span>
      </div>

      <p className="relative mt-3 text-center text-[10px] text-slate-400">
        Conceptual workflow visual — replaceable with actual app screenshots
      </p>
    </div>
  );
}
