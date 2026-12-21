import { BookOpen, CalendarDays, GraduationCap, MapPin } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/education";

export function Education() {
  const focus = ["Software Engineering", "Parallel & Distributed Computing", "Software Re-Engineering"];
  return (
    <section id="education" className="relative px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Education" title="Academic foundation." />

        <Reveal className="glass glass-ring relative mt-14 overflow-hidden rounded-[2rem] p-7 sm:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[auto_1fr_auto] md:items-start">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#5b6cff] to-[#2bb5a8] text-white shadow-[0_12px_30px_-10px_rgba(91,108,255,0.8)]">
              <GraduationCap size={28} />
            </span>
            <div>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-fg">{education.degree}</h3>
              <p className="mt-1.5 text-base font-medium text-accent">{education.university}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="chip">
                  <CalendarDays size={12} /> {education.period}
                </span>
                <span className="chip">
                  <MapPin size={12} /> {education.location}
                </span>
                <span className="chip !border-emerald-400/30 !text-emerald-500 dark:!text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {education.status}
                </span>
              </div>
              <div className="mt-6">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-subtle">
                  <BookOpen size={13} /> Academic project areas
                </p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {focus.map((f) => (
                    <li key={f} className="chip">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="glass glass-strong rounded-2xl px-6 py-5 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">GPA</p>
              <p className="mt-1 font-display text-4xl font-semibold text-fg">{education.gpa}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
