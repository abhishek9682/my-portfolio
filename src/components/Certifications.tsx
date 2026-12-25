"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, ExternalLink, FileBadge } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Learning & Credentials"
          title="Certifications"
          description="Formal coursework and training across mobile app development, data structures, and backend foundations."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {certifications.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: "easeOut" }}
              className="glass-card glass-card-hover flex h-full flex-col overflow-hidden rounded-2xl"
            >
              {/* Certificate image / replaceable placeholder */}
              <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center border-b border-slate-200/70 bg-gradient-to-br from-slate-100 via-sky-50 to-purple-50 p-5 text-center dark:border-slate-800 dark:from-[#0b132b] dark:via-[#0f172a] dark:to-[#1d1136]">
                {cert.imageUrl ? (
                  <Image
                    src={cert.imageUrl}
                    alt={`${cert.title} certificate from ${cert.issuer}`}
                    fill
                    className="object-cover"
                    loading="lazy"
                  />
                ) : (
                  <>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-500/25 bg-white/80 text-sky-600 shadow-sm dark:bg-slate-900/80 dark:text-cyan-300">
                      <FileBadge className="h-6 w-6" />
                    </div>
                    <p className="mt-3 font-mono text-[11px] font-medium text-slate-600 dark:text-slate-300">
                      Certificate Image Slot
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                      Add verified image or URL in portfolio data
                    </p>
                  </>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-cyan-300">
                  <Award className="h-3.5 w-3.5" />
                  <span>{cert.issuer}</span>
                </div>

                <h3 className="mt-2 text-base font-bold leading-snug text-slate-900 dark:text-white">
                  {cert.title}
                </h3>

                {cert.technologies && cert.technologies.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {cert.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-purple-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-purple-700 dark:bg-purple-400/12 dark:text-purple-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}

                {cert.credentialUrl ? (
                  <div className="mt-auto pt-4">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:underline dark:text-cyan-300"
                    >
                      View Credential
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
