"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Eye,
  FileText,
  X,
} from "lucide-react";
import { profile, resumeConfig } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

interface ResumeProps {
  resumeAvailable: boolean;
}

export function Resume({ resumeAvailable }: ResumeProps) {
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section id="resume" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Curriculum Vitae"
          title="Resume"
          description="Download or preview the latest PDF copy of my resume."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="glass-card glow-ring relative mt-12 overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          <div className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-sky-500/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-purple-500/15 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25">
                <FileText className="h-7 w-7" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 sm:text-xl dark:text-white">
                  {resumeConfig.fileName}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {profile.fullName} — Flutter Developer
                </p>

                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  {resumeAvailable ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      PDF available
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/12 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:text-amber-300">
                      <AlertCircle className="h-3.5 w-3.5" />
                      Awaiting PDF upload
                    </span>
                  )}

                  {resumeConfig.lastUpdated ? (
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Updated: {resumeConfig.lastUpdated}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="flex w-full flex-wrap gap-3 sm:w-auto sm:justify-end">
              {resumeAvailable ? (
                <>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900/75 dark:text-slate-100 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
                  >
                    <Eye className="h-4 w-4" />
                    Preview
                  </button>
                  <a
                    href={resumeConfig.filePath}
                    download={resumeConfig.fileName}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:brightness-110"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF
                  </a>
                </>
              ) : (
                <a
                  href={`mailto:${profile.socials.email}?subject=${encodeURIComponent(
                    "Request for Resume – Abhishek Raj Sharma"
                  )}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:brightness-110"
                >
                  <Download className="h-4 w-4" />
                  Request Resume via Email
                </a>
              )}
            </div>
          </div>

          {!resumeAvailable ? (
            <div className="relative mt-6 rounded-2xl border border-amber-500/25 bg-amber-500/8 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-200/90">
              <p className="font-semibold">Resume PDF not uploaded yet</p>
              <p className="mt-1">
                {resumeConfig.missingHint} Once the file is placed there, both
                the Preview modal and Download Resume buttons activate
                automatically without fabricating a placeholder document.
              </p>
            </div>
          ) : null}
        </motion.div>
      </div>

      {/* In-app Resume Preview Modal */}
      <AnimatePresence>
        {previewOpen && resumeAvailable ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Resume PDF Preview"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5 text-white">
                <span className="font-mono text-sm font-semibold">
                  {resumeConfig.fileName}
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={resumeConfig.filePath}
                    download={resumeConfig.fileName}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-500"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(false)}
                    aria-label="Close resume preview"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
              <iframe
                src={resumeConfig.filePath}
                title="Abhishek Raj Sharma Resume Preview"
                className="h-full w-full bg-white"
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
