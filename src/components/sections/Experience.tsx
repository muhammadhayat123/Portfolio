"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, CalendarDays } from "lucide-react";
import { useRef } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });

  return (
    <section id="experience" className="relative px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Professional experience"
          title="Where I've built things that matter."
          description="Backend, full-stack and platform engineering across industry, edtech and the non-profit sector."
        />

        <div ref={ref} className="relative mt-16">
          {/* Track + animated progress line */}
          <div className="absolute bottom-0 left-[19px] top-2 w-px bg-line md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute bottom-0 left-[19px] top-2 w-px origin-top bg-gradient-to-b from-[#5b6cff] via-[#8b5cf6] to-[#2bb5a8] md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-12">
            {experience.map((job, i) => {
              const right = i % 2 === 1;
              return (
                <li key={job.company} className="relative grid md:grid-cols-2 md:gap-14">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="absolute left-0 top-6 z-10 grid h-10 w-10 place-items-center rounded-full border border-line bg-bg text-accent shadow-[0_0_0_6px_var(--bg)] md:left-1/2 md:-translate-x-1/2"
                  >
                    <Briefcase size={16} />
                    {job.current && <span className="absolute inset-0 animate-ping rounded-full border border-accent/50" />}
                  </motion.span>

                  <motion.article
                    initial={{ opacity: 0, x: right ? 40 : -40, filter: "blur(6px)" }}
                    whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4 }}
                    className={`glass glass-ring ml-14 rounded-3xl p-6 sm:p-7 md:ml-0 ${right ? "md:col-start-2" : "md:col-start-1"}`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="chip">
                        <CalendarDays size={12} /> {job.period}
                      </span>
                      {job.current && (
                        <span className="chip !border-emerald-400/30 !text-emerald-500 dark:!text-emerald-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-fg">{job.role}</h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {job.company} <span className="font-normal text-subtle">· {job.companyType}</span>
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{job.summary}</p>
                    <ul className="mt-4 space-y-2.5">
                      {job.highlights.map((h) => (
                        <li key={h} className="flex gap-2.5 text-[0.86rem] leading-relaxed text-muted">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
                      {job.stack.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
