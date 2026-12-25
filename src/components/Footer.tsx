import { Mail, Phone } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/80 bg-white/60 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#040713]/80">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 via-blue-600 to-purple-600 font-mono text-sm font-bold text-white">
                {profile.initials}
              </span>
              <div>
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  {profile.fullName}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Flutter Developer | Mobile Application Developer
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              &ldquo;{profile.footerTagline}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <TechIcon iconKey="github" className="h-4.5 w-4.5" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <TechIcon iconKey="linkedin" className="h-4.5 w-4.5" />
            </a>
            <a
              href={`mailto:${profile.socials.email}`}
              aria-label="Email"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
            <a
              href={`tel:${profile.socials.phone}`}
              aria-label="Phone"
              className="glass-card flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Phone className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-200/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800/80 dark:text-slate-400">
          <p>
            © {year} {profile.fullName}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition hover:text-sky-600 dark:hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
