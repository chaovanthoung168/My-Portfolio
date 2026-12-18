"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ThemeToggle from "./theme-toggle";

const navItems = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
];

const sections = [
  ...navItems,
  { label: "Contact", href: "#contact", id: "contact" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);

      const marker = window.scrollY + window.innerHeight * 0.42;
      let current = "";
      for (const item of sections) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = item.id;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  const island = `border backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-200 ${
    scrolled || isOpen
      ? "border-border/90 bg-background/85 shadow-[0_14px_40px_-20px_rgba(2,6,23,0.55)]"
      : "border-border/70 bg-background/65"
  }`;

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:pt-4"
    >
      <div className="relative mx-auto flex max-w-6xl items-center justify-between gap-2">
        {/* Brand island */}
        <Link
          href="/"
          className={`flex items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 ${island}`}
        >
          <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-[11.5px] font-bold tracking-[-0.02em] text-background">
            CV
            <span
              aria-hidden="true"
              className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent ring-2 ring-background"
            />
          </span>
          <span className="whitespace-nowrap text-[14.5px] font-semibold tracking-[-0.01em] text-foreground">
            Chao Vanthoung
          </span>
        </Link>

        {/* Center links island */}
        <nav
          aria-label="Primary"
          className={`absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center rounded-full border p-1.5 md:flex ${island}`}
        >
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[13.5px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="#contact"
            aria-current={active === "contact" ? "location" : undefined}
            className={`hidden h-9 items-center rounded-full bg-accent px-4 text-[13px] font-semibold text-accent-foreground shadow-[0_10px_28px_-14px_rgba(2,6,23,0.5)] transition-[background-color,transform] duration-150 hover:bg-accent/90 active:scale-[0.97] md:inline-flex ${
              active === "contact"
                ? "ring-2 ring-accent/40 ring-offset-2 ring-offset-background"
                : ""
            }`}
          >
            Let&apos;s talk
          </Link>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border text-foreground transition-colors duration-150 hover:bg-muted md:hidden ${island}`}
          >
            <span aria-hidden="true" className="relative block h-4 w-[18px]">
              <span
                className={`absolute left-0 top-[3px] h-[1.5px] w-full rounded-full bg-current transition-transform duration-200 ${
                  isOpen ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-[3px] left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-200 ${
                  isOpen ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="mx-auto mt-2 max-w-6xl origin-top rounded-2xl border border-border bg-background/95 p-2 shadow-[0_24px_60px_-24px_rgba(2,6,23,0.55)] backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col">
              {navItems.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 text-[15px] transition-colors duration-150 ${
                        isActive
                          ? "bg-foreground/10 text-foreground"
                          : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-accent"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-1 flex h-11 items-center justify-center rounded-xl bg-accent text-sm font-semibold text-accent-foreground transition-colors duration-150 hover:bg-accent/90"
            >
              Let&apos;s talk
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
