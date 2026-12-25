"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { contactData, profile } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { TechIcon } from "@/components/TechIcon";

type FormStatus =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "whatsapp-ready"; message: string; url: string }
  | { kind: "sent"; message: string }
  | { kind: "error"; message: string };

const contactEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>({ kind: "idle" });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setStatus({
        kind: "error",
        message: "Could not copy automatically. Please copy the details manually.",
      });
    }
  };

  const buildWhatsAppUrl = () => {
    const whatsappNumber = profile.socials.phone.replace(/\D/g, "");
    const text = [
      `Hi ${profile.fullName},`,
      "",
      `*Name:* ${name.trim()}`,
      `*Email:* ${email.trim()}`,
      `*Subject:* ${subject.trim()}`,
      "",
      message.trim(),
    ].join("\n");

    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus({
        kind: "error",
        message: "Please fill in your name, email, subject, and message.",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus({
        kind: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    // If a secure contact backend endpoint is configured, post to it.
    if (contactEndpoint) {
      setStatus({ kind: "submitting" });
      try {
        const res = await fetch(contactEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error("Request failed");
        }
        setStatus({
          kind: "sent",
          message:
            "Your message was submitted successfully. Thank you for reaching out!",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } catch {
        setStatus({
          kind: "error",
          message:
            "Direct submission failed. You can try again or message me directly on WhatsApp or email.",
        });
      }
      return;
    }

    // Redirect to WhatsApp with pre-filled message when no email backend is configured
    const whatsappUrl = buildWhatsAppUrl();
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setStatus({
      kind: "whatsapp-ready",
      url: whatsappUrl,
      message:
        "WhatsApp has been opened with your message pre-filled. Please review and press Send in WhatsApp.",
    });
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-sky-500/8 via-purple-500/5 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title={contactData.heading}
          description={contactData.description}
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct contact cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-5">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/12 text-sky-600 dark:text-cyan-300">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.socials.email}`}
                    className="block truncate text-sm font-semibold text-slate-900 hover:text-sky-600 dark:text-white dark:hover:text-cyan-300"
                  >
                    {profile.socials.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("email", profile.socials.email)}
                aria-label="Copy email address"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-cyan-300"
              >
                {copiedKey === "email" ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-2xl p-5">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/12 text-purple-600 dark:text-purple-300">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Phone
                  </p>
                  <a
                    href={`tel:${profile.socials.phone}`}
                    className="text-sm font-semibold text-slate-900 hover:text-purple-600 dark:text-white dark:hover:text-purple-300"
                  >
                    {profile.socials.phoneDisplay}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("phone", profile.socials.phoneDisplay)}
                aria-label="Copy phone number"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-purple-400 hover:text-purple-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-purple-300"
              >
                {copiedKey === "phone" ? (
                  <Check className="h-4 w-4 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            <div className="glass-card flex items-center gap-3.5 rounded-2xl p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-500/12 text-cyan-600 dark:text-cyan-300">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Location
                </p>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.location}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center justify-center gap-2 rounded-2xl p-4 text-sm font-semibold text-slate-800 hover:text-sky-600 dark:text-slate-100 dark:hover:text-cyan-300"
              >
                <TechIcon iconKey="linkedin" className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover flex items-center justify-center gap-2 rounded-2xl p-4 text-sm font-semibold text-slate-800 hover:text-sky-600 dark:text-slate-100 dark:hover:text-cyan-300"
              >
                <TechIcon iconKey="github" className="h-4 w-4" />
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900/75 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900/75 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Flutter Developer opportunity / Project collaboration"
                  className="w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900/75 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="w-full resize-y rounded-xl border border-slate-300/80 bg-white/80 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-900/75 dark:text-white dark:placeholder:text-slate-500"
                />
              </div>

              {status.kind !== "idle" && status.kind !== "submitting" ? (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    status.kind === "sent"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                      : status.kind === "whatsapp-ready"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200"
                        : "border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-200"
                  }`}
                >
                  {status.kind === "sent" || status.kind === "whatsapp-ready" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div className="space-y-1.5">
                    <p>{status.message}</p>
                    {status.kind === "whatsapp-ready" ? (
                      <a
                        href={status.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold underline hover:opacity-80"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Open WhatsApp again
                      </a>
                    ) : null}
                  </div>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={status.kind === "submitting"}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {contactEndpoint ? (
                    <Send className="h-4 w-4" />
                  ) : (
                    <MessageCircle className="h-4 w-4" />
                  )}
                  {status.kind === "submitting"
                    ? "Sending..."
                    : contactEndpoint
                      ? "Send Message"
                      : "Send via WhatsApp"}
                </button>

                {!contactEndpoint ? (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Opens WhatsApp ({profile.socials.phoneDisplay}) with your message pre-filled
                  </p>
                ) : null}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
