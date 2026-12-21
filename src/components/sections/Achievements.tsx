import { Award, BadgeCheck, CalendarDays, CheckCircle2, GraduationCap, Sparkles, Trophy } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { activities, certifications } from "@/data/education";
import { personal } from "@/data/personal";

const certIcons = { award: Award, badge: BadgeCheck, graduation: GraduationCap, trophy: Trophy };

export function Achievements() {
  return (
    <section id="achievements" className="relative px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Achievements & certifications"
          title="Recognition and continuous learning."
        />

        <Reveal className="relative mt-14 overflow-hidden rounded-[2rem]">
          <div className="glass glass-ring relative grid gap-6 rounded-[2rem] p-8 sm:p-10 md:grid-cols-[auto_1fr] md:items-center">
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
            <span className="relative grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-amber-300 via-orange-400 to-rose-500 text-white shadow-[0_18px_40px_-12px_rgba(251,146,60,0.7)]">
              <Trophy size={36} />
              <Sparkles size={16} className="absolute -right-1.5 -top-1.5 text-amber-200" />
            </span>
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">Award</p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{personal.award.title}</h3>
              <p className="mt-1 text-base font-medium text-accent">{personal.award.by}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{personal.award.reason}</p>
            </div>
          </div>
        </Reveal>

        <Stagger className="mt-6 grid gap-5 md:grid-cols-3">
          {certifications.map((c) => {
            const Icon = certIcons[c.icon];
            return (
              <StaggerItem key={c.title} className="glass group flex h-full flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1.5">
                <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-glass-strong text-accent transition-transform duration-300 group-hover:scale-110">
                  <Icon size={20} />
                </span>
                <h3 className="mt-5 font-display text-[1.05rem] font-semibold leading-snug text-fg">{c.title}</h3>
                <p className="mb-5 mt-1.5 text-sm text-muted">{c.issuer}</p>
                <span className="chip mt-auto w-fit">
                  <CalendarDays size={12} /> {c.period}
                </span>
              </StaggerItem>
            );
          })}
        </Stagger>

        <Reveal className="glass mt-6 rounded-3xl p-7 sm:p-8">
          <h3 className="font-display text-lg font-semibold text-fg">Professional activities</h3>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {activities.map((a) => (
              <li key={a} className="flex gap-3 text-sm leading-relaxed text-muted">
                <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-accent-2" />
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
