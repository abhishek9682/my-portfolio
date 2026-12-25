"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { TiltCard } from "@/components/TiltCard";

export function Certifications() {
  return (
    <section id="certifications" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Learning & Credentials"
          title="Certifications"
          description="Structured coursework and training across mobile development, data structures, and backend engineering."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.42,
                delay: idx * 0.06,
                ease: "easeOut",
              }}
            >
              <TiltCard maxTilt={3.5} className="h-full rounded-2xl">
                <article className="glass-card glass-card-hover flex h-full flex-col overflow-hidden rounded-2xl">
                  {/* Certificate image or sleek credential crest */}
                  <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden border-b border-slate-200/70 bg-gradient-to-br from-slate-100 via-sky-50 to-purple-50 p-5 text-center dark:border-slate-800 dark:from-[#071026] dark:via-[#0b1530] dark:to-[#180d33]">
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
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-cyan-400/18 blur-2xl"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-purple-500/18 blur-2xl"
                        />
                        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/30 bg-white/85 text-sky-600 shadow-lg shadow-cyan-500/15 dark:bg-slate-900/85 dark:text-cyan-300">
                          <ShieldCheck className="h-7 w-7" />
                        </div>
                        <p className="relative mt-3 font-mono text-[10px] font-semibold tracking-widest text-slate-500 uppercase dark:text-cyan-200/70">
                          Verified Coursework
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
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
