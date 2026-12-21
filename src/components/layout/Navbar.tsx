"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, personal } from "@/data/personal";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Highlight the section occupying the middle band of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    // Observe every section (including ones not in the nav, e.g. GitHub) so the
    // highlight clears instead of sticking to the previous item.
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <motion.nav
        aria-label="Primary"
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "glass mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl px-3 py-2.5 transition-all duration-500 sm:px-4",
          scrolled ? "glass-strong" : "",
        )}
      >
        <a href="#home" className="group flex items-center gap-2.5 rounded-xl pr-2" aria-label={`${personal.name} — back to top`}>
          <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#5b6cff] via-[#7c5cff] to-[#2bb5a8] font-display text-sm font-bold text-white shadow-[0_6px_20px_-6px_rgba(91,108,255,0.8)]">
            M
            <span className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/30 to-transparent" />
          </span>
          <span className="hidden font-display text-[0.95rem] font-semibold tracking-tight text-fg sm:block">
            {personal.name}
            <span className="text-accent">.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={cn(
                  "relative isolate rounded-full px-3 py-1.5 text-[0.83rem] font-medium transition-colors",
                  active === id ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-line bg-glass-strong shadow-[inset_0_1px_0_var(--glass-highlight)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href={personal.resume} download className="btn btn-primary hidden !py-2 !text-[0.82rem] md:inline-flex">
            <Download size={15} /> Resume
          </a>
          <button
            type="button"
            className="btn btn-glass !h-10 !w-10 !p-0 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.nav>

      <motion.div
        aria-hidden="true"
        className="mx-auto mt-1 h-[2px] max-w-6xl origin-left rounded-full bg-gradient-to-r from-[#5b6cff] via-[#8b5cf6] to-[#2bb5a8]"
        style={{ scaleX: progress }}
      />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="glass glass-strong mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                      active === id ? "bg-glass-strong text-fg" : "text-muted hover:bg-glass hover:text-fg",
                    )}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={personal.resume} download className="btn btn-primary mt-3 w-full">
              <Download size={16} /> Download Resume
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
