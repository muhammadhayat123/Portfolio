"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Bot, ChevronDown, ExternalLink, Layers, LayoutTemplate, Lock, Server, Target } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personal } from "@/data/personal";
import { projectFilters, projects } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "@/types";

type Filter = (typeof projectFilters)[number];

const coverTheme: Record<ProjectCategory, { from: string; to: string; icon: typeof Server }> = {
  "Full-Stack": { from: "#5b6cff", to: "#2bb5a8", icon: Layers },
  Backend: { from: "#2563eb", to: "#14b8a6", icon: Server },
  "AI & Automation": { from: "#8b5cf6", to: "#d946ef", icon: Bot },
  Frontend: { from: "#f59e0b", to: "#ec4899", icon: LayoutTemplate },
};

function ProjectCover({ project }: { project: Project }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        fill
        sizes="(min-width: 1024px) 560px, 100vw"
        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    );
  }
  const theme = coverTheme[project.categories[0]];
  const Icon = theme.icon;
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${theme.from}33, transparent 55%), linear-gradient(315deg, ${theme.to}33, transparent 55%)` }}
    >
      <div className="bg-grid absolute inset-0 opacity-80" />
      <div
        className="absolute -right-10 -top-16 h-64 w-64 rounded-full blur-3xl transition-transform duration-700 group-hover:scale-125"
        style={{ background: `${theme.from}55` }}
      />
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div className="glass glass-strong w-full max-w-sm rounded-2xl p-5 transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-auto font-mono text-[0.65rem] text-subtle">{project.repos[0].url.split("/").pop()}</span>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span
              className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white shadow-lg"
              style={{ background: `linear-gradient(135deg, ${theme.from}, ${theme.to})` }}
            >
              <Icon size={20} />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold text-fg">{project.title}</p>
              <p className="truncate font-mono text-[0.68rem] text-subtle">{project.stack.slice(0, 3).join(" · ")}</p>
            </div>
          </div>
          <div className="mt-4 space-y-1.5" aria-hidden="true">
            <div className="h-1.5 w-11/12 rounded-full bg-line" />
            <div className="h-1.5 w-8/12 rounded-full bg-line" />
            <div className="h-1.5 w-9/12 rounded-full bg-line" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const extra = project.stack.length - 7;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.97 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: (index % 2) * 0.08 }}
      whileHover={{ y: -6 }}
      className="glass glass-ring group flex h-full flex-col overflow-hidden rounded-[1.75rem]"
    >
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-bg-2">
        <ProjectCover project={project} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          {project.categories.map((c) => (
            <span key={c} className="rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[0.68rem] font-medium text-white backdrop-blur-md">
              {c}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-xl font-semibold tracking-tight text-fg">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-accent">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="mt-4 flex gap-2.5 rounded-2xl border border-line bg-glass p-3.5 text-[0.82rem] leading-relaxed text-muted">
          <Target size={16} className="mt-0.5 shrink-0 text-accent-2" />
          <p>
            <span className="font-semibold text-fg">Problem: </span>
            {project.problem}
          </p>
        </div>

        <ul className="mt-4 space-y-1.5">
          {project.features.slice(0, 4).map((f) => (
            <li key={f} className="flex gap-2.5 text-[0.84rem] leading-relaxed text-muted">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
              {f}
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technology stack">
          {project.stack.slice(0, 7).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
          {extra > 0 && <li className="chip">+{extra}</li>}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.repos.map((r) => (
            <a
              key={r.url}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-glass !px-4 !py-2 !text-[0.8rem]"
              aria-label={`${project.title} — ${r.label} source on GitHub`}
            >
              <GithubIcon size={15} /> {project.repos.length > 1 ? r.label : "Source"}
            </a>
          ))}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary !px-4 !py-2 !text-[0.8rem]"
              aria-label={`${project.title} live demo${project.liveNote ? ` (${project.liveNote})` : ""}`}
            >
              {project.liveNote ? <Lock size={14} /> : <ExternalLink size={14} />}
              Live demo
              {project.liveNote && <span className="font-normal opacity-80">· {project.liveNote}</span>}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);

  const visible = useMemo(() => {
    const matching = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));
    return filter === "All" && !showAll ? matching.filter((p) => p.featured) : matching;
  }, [filter, showAll]);

  const counts = useMemo(
    () =>
      Object.fromEntries(
        projectFilters.map((f) => [f, f === "All" ? projects.length : projects.filter((p) => p.categories.includes(f)).length]),
      ) as Record<Filter, number>,
    [],
  );

  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured projects"
          title="Selected work, shipped and in production."
          description="Curated from 70+ public repositories — enterprise platforms, APIs, AI agents and web apps."
        />

        <div role="tablist" aria-label="Filter projects by category" className="mt-10 flex flex-wrap justify-center gap-2">
          {projectFilters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "relative isolate rounded-full px-4 py-2 text-sm font-medium transition-colors",
                filter === f ? "text-white" : "glass text-muted hover:text-fg",
              )}
            >
              {filter === f && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#5b6cff] to-[#7c5cff] shadow-[0_8px_24px_-8px_rgba(91,108,255,0.8)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {f}
              <span className={cn("ml-1.5 text-xs", filter === f ? "text-white/75" : "text-subtle")}>{counts[f]}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {filter === "All" && (
            <button type="button" onClick={() => setShowAll((v) => !v)} className="btn btn-glass" aria-expanded={showAll}>
              {showAll ? "Show featured only" : `View all projects (${projects.length})`}
              <ChevronDown size={16} className={cn("transition-transform", showAll && "rotate-180")} />
            </button>
          )}
          <a href={`${personal.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
            <GithubIcon size={16} /> All repositories on GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
