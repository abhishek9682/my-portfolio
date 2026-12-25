"use client";

import { useEffect, useState } from "react";

interface TypingRolesProps {
  roles: string[];
}

export function TypingRoles({ roles }: TypingRolesProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState(roles[0] ?? "");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || roles.length <= 1) return;

    const current = roles[roleIndex];
    const speed = isDeleting ? 42 : 76;
    let pauseTimer = 0;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        const next = current.slice(0, displayed.length + 1);
        setDisplayed(next);
        if (next === current) {
          pauseTimer = window.setTimeout(() => setIsDeleting(true), 1600);
        }
      } else {
        const next = current.slice(0, displayed.length - 1);
        setDisplayed(next);
        if (next === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, speed);

    return () => {
      window.clearTimeout(timer);
      if (pauseTimer) window.clearTimeout(pauseTimer);
    };
  }, [displayed, isDeleting, roleIndex, roles]);

  return (
    <span className="inline-flex min-h-[1.75em] items-center font-mono text-sm font-semibold text-sky-600 sm:text-base dark:text-cyan-300">
      <span className="mr-2 text-purple-500 dark:text-purple-400">&gt;</span>
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="animate-cursor-blink ml-1 inline-block h-[1.15em] w-[2px] bg-sky-500 align-middle dark:bg-cyan-300"
      />
    </span>
  );
}
