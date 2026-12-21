"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Award, Bot, Database, Download, Mail, MapPin, Server } from "lucide-react";
import Image from "next/image";
import type { PointerEvent } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { personal } from "@/data/personal";

const ease = [0.22, 1, 0.36, 1] as const;

const floatingChips = [
  { label: "FastAPI", icon: Server, className: "-left-4 top-[18%] sm:-left-10", delay: 0 },
  { label: "AI Agents", icon: Bot, className: "-right-3 top-[38%] sm:-right-8", delay: 1.2 },
  { label: "PostgreSQL", icon: Database, className: "bottom-[14%] -left-2 sm:-left-6", delay: 2.1 },
];

export function Hero() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 120, damping: 18 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const words = personal.name.split("");

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center px-4 pb-16 pt-32 sm:px-6 lg:pt-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.15 }}
            className="chip !px-3 !py-1.5 !text-[0.78rem]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {personal.availability}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.25 }}
            className="mt-7 font-mono text-sm text-muted"
          >
            Hi, I&apos;m
          </motion.p>

          <h1 className="mt-2 font-display text-[3.4rem] font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl lg:text-[5.4rem]">
            <span className="sr-only">{personal.name}</span>
            <span aria-hidden="true" className="inline-flex overflow-hidden pb-2">
              {words.map((ch, i) => (
                <motion.span
                  key={i}
                  className="text-gradient inline-block"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.9, ease, delay: 0.35 + i * 0.045 }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.75 }}
            className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-display text-lg font-medium text-fg/90 sm:text-xl lg:justify-start"
          >
            {personal.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {i > 0 && <span className="hidden h-1 w-1 rounded-full bg-accent sm:block" aria-hidden="true" />}
                {r}
              </span>
            ))}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.9 }}
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0"
          >
            {personal.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 1.05 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a href="#projects" className="btn btn-primary group">
              View Projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={personal.resume} download className="btn btn-glass">
              <Download size={16} /> Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.25 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
          >
            <a href={personal.github} target="_blank" rel="noopener noreferrer" className="btn btn-glass !px-3.5 !py-2 !text-[0.8rem]" aria-label="GitHub profile">
              <GithubIcon size={16} /> GitHub
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-glass !px-3.5 !py-2 !text-[0.8rem]" aria-label="LinkedIn profile">
              <LinkedinIcon size={16} /> LinkedIn
            </a>
            <a href={`mailto:${personal.email}`} className="btn btn-glass !px-3.5 !py-2 !text-[0.8rem]" aria-label={`Email ${personal.email}`}>
              <Mail size={16} /> Email me
            </a>
            <span className="chip !py-2">
              <MapPin size={13} /> {personal.location}
            </span>
          </motion.div>
        </div>

        {/* Portrait */}
        <motion.div
          className="order-1 mx-auto w-full max-w-[300px] sm:max-w-[360px] lg:order-2 lg:max-w-[420px]"
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: 0.2 }}
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={{ perspective: 1000 }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative">
              {/* Halo */}
              <div className="absolute inset-[6%] rounded-full bg-[conic-gradient(from_180deg,#5b6cff,#2bb5a8,#c026d3,#5b6cff)] opacity-60 blur-3xl" />
              <div className="glass glass-ring relative aspect-[4/5] overflow-hidden rounded-[2.2rem]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,color-mix(in_oklab,var(--accent)_35%,transparent),transparent_60%)]" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[color-mix(in_oklab,var(--accent-2)_18%,transparent)] to-transparent" />
                <Image
                  src={personal.photo}
                  alt={`Portrait of ${personal.name}, Software Engineer`}
                  fill
                  priority
                  quality={90}
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 360px, 300px"
                  className="object-cover object-bottom"
                />
                {/* Specular sheen */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-transparent mix-blend-overlay" />
              </div>

              {floatingChips.map(({ label, icon: Icon, className, delay }) => (
                <motion.div
                  key={label}
                  className={`glass glass-strong absolute flex items-center gap-2 rounded-2xl px-3 py-2 text-xs font-semibold text-fg ${className}`}
                  style={{ translateZ: 40 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={reduce ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -8, 0] }}
                  transition={{
                    opacity: { delay: 1 + delay * 0.2, duration: 0.5 },
                    scale: { delay: 1 + delay * 0.2, duration: 0.5 },
                    y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay },
                  }}
                >
                  <span className="grid h-6 w-6 place-items-center rounded-lg bg-accent/15 text-accent">
                    <Icon size={14} />
                  </span>
                  {label}
                </motion.div>
              ))}

              <motion.div
                className="glass glass-strong absolute -bottom-5 right-2 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:right-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.6 }}
              >
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-amber-300 to-orange-500 text-white shadow-lg">
                  <Award size={16} />
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-[0.78rem] font-semibold text-fg">{personal.award.title}</span>
                  <span className="block text-[0.68rem] text-muted">Governor Sindh IT Initiative</span>
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
