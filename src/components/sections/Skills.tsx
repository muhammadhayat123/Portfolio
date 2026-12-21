"use client";

import { motion } from "framer-motion";
import { BarChart3, Bot, Cloud, Code2, Database, LayoutTemplate, Server, Wrench, type LucideIcon } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";
import type { SkillTier } from "@/types";

const icons: Record<string, LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  bot: Bot,
  database: Database,
  cloud: Cloud,
  chart: BarChart3,
  wrench: Wrench,
};

const tiers: Record<SkillTier, { label: string; dots: number; className: string }> = {
  production: { label: "Used in production roles", dots: 3, className: "bg-accent-2" },
  projects: { label: "Used in projects", dots: 2, className: "bg-accent" },
  familiar: { label: "Working knowledge", dots: 1, className: "bg-accent-3" },
};

function TierDots({ tier, index }: { tier: SkillTier; index: number }) {
  const t = tiers[tier];
  return (
    <span className="flex items-center gap-1" title={t.label} aria-label={t.label}>
      {[0, 1, 2].map((d) => (
        <motion.span
          key={d}
          className={cn("h-1.5 w-1.5 rounded-full", d < t.dots ? t.className : "bg-line")}
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 + index * 0.06 + d * 0.08, type: "spring", stiffness: 400, damping: 18 }}
        />
      ))}
    </span>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Technical skills"
          title="A full-stack toolkit with an AI edge."
          description="Every item below comes from my professional roles, certifications or public repositories."
        />

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {(Object.keys(tiers) as SkillTier[]).map((k, i) => (
            <span key={k} className="chip !py-1.5">
              <TierDots tier={k} index={i} />
              {tiers[k].label}
            </span>
          ))}
        </div>

        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => {
            const Icon = icons[group.icon] ?? Code2;
            return (
              <StaggerItem key={group.title} className="h-full">
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="glass group relative h-full overflow-hidden rounded-3xl p-6"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-2xl border border-line bg-glass-strong text-accent transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                      <Icon size={19} />
                    </span>
                    <h3 className="font-display text-[0.98rem] font-semibold leading-tight text-fg">{group.title}</h3>
                  </div>
                  <p className="mt-3 text-[0.8rem] text-subtle">{group.description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {group.skills.map((s, i) => (
                      <li key={s.name} className="flex items-center justify-between gap-3 text-sm">
                        <span className="text-muted transition-colors group-hover:text-fg">{s.name}</span>
                        <TierDots tier={s.tier} index={i} />
                      </li>
                    ))}
                  </ul>
                </motion.article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
