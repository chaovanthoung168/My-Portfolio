"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import OrbitBackground from "./orbit-background";
import TypeBackground from "./type-background";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.05 },
  },
};

const titleLines: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.06 },
  },
};

const lineReveal: Variants = {
  hidden: { y: "112%" },
  show: {
    y: "0%",
    transition: { duration: 0.75, ease: EASE },
  },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

const socialLink =
  "inline-flex items-center gap-2 text-[13.5px] font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground";

export default function Hero({
  background = "type",
}: {
  background?: "type" | "orbit";
}) {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? false : "hidden";

  return (
    <section className="relative isolate flex min-h-svh flex-col overflow-hidden border-b border-border">
      {background === "orbit" ? <OrbitBackground /> : <TypeBackground />}

      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 pb-14 pt-32 text-center lg:pt-36">
        <motion.div
          variants={container}
          initial={initial}
          animate="show"
          className="flex flex-col items-center"
        >
          {/* Designed title: solid first line, outlined second line, accent period */}
          <motion.h1
            variants={titleLines}
            className="text-[clamp(3.5rem,9.5vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.045em] text-foreground"
          >
            <span className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
              <motion.span variants={lineReveal} className="block">
                Software
              </motion.span>
            </span>
            <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <motion.span variants={lineReveal} className="block">
                <span className="text-transparent [-webkit-text-stroke:1.5px_var(--foreground)] sm:[-webkit-text-stroke:2px_var(--foreground)]">
                  Developer
                </span>
                <span className="text-accent">.</span>
              </motion.span>
            </span>
          </motion.h1>

          <motion.p
            variants={rise}
            className="mt-7 max-w-xl text-balance text-[17px] leading-[1.65] text-muted-foreground sm:text-lg"
          >
            Building scalable systems powered by clean design and solid
            architecture.
          </motion.p>

          <motion.div
            variants={rise}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href="#projects"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-foreground px-7 text-[15px] font-semibold text-background shadow-[0_14px_34px_-16px_rgba(2,6,23,0.6)] transition-[background-color,transform] duration-150 hover:bg-foreground/90 active:scale-[0.98]"
            >
              View my work
            </Link>
            <Link
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-card/60 px-7 text-[15px] font-medium text-foreground backdrop-blur-md transition-colors duration-150 hover:border-foreground/25 hover:bg-card"
            >
              Get in touch
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom strip */}
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border/70 py-5">
          <a
            href="#about"
            className="group hidden items-center gap-2 text-[13px] text-muted-foreground transition-colors duration-150 hover:text-foreground sm:inline-flex"
          >
            Scroll to explore
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-150 group-hover:translate-y-0.5"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </a>

          <div className="flex w-full items-center justify-center gap-6 sm:w-auto sm:justify-end">
            <a
              href="https://github.com/chaovanthoung168"
              target="_blank"
              rel="noopener noreferrer"
              className={socialLink}
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 0C5.371 0 0 5.371 0 12c0 5.303 3.438 9.8 8.207 11.387.6.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.562 21.8 24 17.303 24 12c0-6.629-5.371-12-12-12z"
                />
              </svg>
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/your-linkedin"
              target="_blank"
              rel="noopener noreferrer"
              className={socialLink}
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M4.983 3.5C3.343 3.5 2 4.857 2 6.5c0 1.637 1.343 2.992 2.983 2.992 1.639 0 2.983-1.355 2.983-2.992C7.966 4.857 6.622 3.5 4.983 3.5zM2.4 8.98h5.167V21H2.4V8.98zM9.983 8.98h4.952v1.593h.07c.69-1.31 2.376-2.694 4.893-2.694 5.234 0 6.2 3.447 6.2 7.92V21h-5.167v-6.882c0-1.641-.031-3.75-2.28-3.75-2.28 0-2.628 1.78-2.628 3.622V21H9.983V8.98z" />
              </svg>
              LinkedIn
            </a>
            <a
              href="mailto:chaovanthoung168@gmail.com"
              className={socialLink}
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3.5 7.5 8.5 5.5 8.5-5.5" />
              </svg>
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
