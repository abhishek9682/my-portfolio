"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/portfolio";
import { ThemeToggle } from "@/components/ThemeToggle";
import { MagneticButton } from "@/components/MagneticButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      // Accurate scroll-spy based on viewport focal line
      if (y < 180) {
        setActiveHref("");
        return;
      }

      const focalY = y + window.innerHeight * 0.34;
      let current = "";
      for (const item of navItems) {
        const el = document.querySelector<HTMLElement>(item.href);
        if (!el) continue;
        const top = el.offsetTop;
        if (focalY >= top) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };

    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    updateScrollState();
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Electric scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[2.5px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_12px_rgba(34,211,238,0.65)]"
      />

      <div className="mx-auto max-w-6xl px-3 pt-2.5 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`flex h-14 items-center justify-between rounded-full px-3.5 transition-all duration-300 sm:h-16 sm:px-5 ${
            scrolled
              ? "border border-slate-200/80 bg-white/88 shadow-xl shadow-slate-900/8 backdrop-blur-xl dark:border-cyan-400/20 dark:bg-[#050a1c]/88 dark:shadow-cyan-950/30"
              : "border border-transparent bg-white/45 backdrop-blur-md dark:border-white/8 dark:bg-[#050a1c]/45"
          }`}
        >
          <a
            href="#top"
            className="group flex items-center gap-2.5 text-slate-900 dark:text-white"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-blue-600 to-purple-600 font-mono text-xs font-extrabold text-white shadow-md shadow-cyan-500/25 transition-transform group-hover:scale-105">
              {profile.initials}
            </span>
            <span className="hidden text-sm font-semibold tracking-tight sm:inline">
              {profile.fullName}
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-sky-600 dark:text-cyan-300"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-sky-500/12 ring-1 ring-sky-500/30 dark:bg-cyan-400/12 dark:ring-cyan-400/35"
                      />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <MagneticButton strength={0.2} className="hidden sm:inline-block">
              <a
                href="#contact"
                className="inline-flex rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-4 py-1.5 text-sm font-semibold text-white shadow-md shadow-blue-500/25 transition hover:brightness-110"
              >
                Hire Me
              </a>
            </MagneticButton>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-300/70 bg-white/75 text-slate-700 backdrop-blur-md lg:hidden dark:border-slate-700/70 dark:bg-slate-900/75 dark:text-slate-200"
            >
              {menuOpen ? (
                <X className="h-4.5 w-4.5" />
              ) : (
                <Menu className="h-4.5 w-4.5" />
              )}
            </button>
          </div>
        </nav>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {menuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mt-2 overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-2xl backdrop-blur-xl lg:hidden dark:border-cyan-400/20 dark:bg-[#060c20]/95"
            >
              <ul className="flex flex-col gap-1 p-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                        activeHref === item.href
                          ? "bg-sky-500/12 text-sky-600 dark:bg-cyan-400/12 dark:text-cyan-300"
                          : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li className="pt-1.5">
                  <a
                    href="#contact"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 px-4 py-2.5 text-center text-sm font-semibold text-white"
                  >
                    Let&apos;s Work Together
                  </a>
                </li>
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
