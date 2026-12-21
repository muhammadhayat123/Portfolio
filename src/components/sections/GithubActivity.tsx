import { ArrowUpRight, BookMarked, CalendarRange, Code2, GitFork, Globe, Star } from "lucide-react";
import { Suspense } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personal } from "@/data/personal";
import { getContributionCalendar, getGithubStats, type ContributionCalendar } from "@/lib/github";
import { languageColors } from "@/lib/utils";

const fmt = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

const levelClass = [
  "bg-line",
  "bg-accent/30",
  "bg-accent/55",
  "bg-accent/80",
  "bg-accent",
];

function Heatmap({ calendar }: { calendar: ContributionCalendar }) {
  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-fg">Contribution activity</h3>
        <p className="text-sm text-muted">
          <span className="font-semibold text-fg">{calendar.total.toLocaleString("en-US")}</span> contributions in the last year
        </p>
      </div>
      <div className="mt-5 overflow-x-auto pb-1">
        <div className="flex w-max gap-[3px]" role="img" aria-label={`${calendar.total} GitHub contributions in the last year`}>
          {calendar.weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((d) => (
                <span key={d.date} title={`${d.count} on ${d.date}`} className={`h-[11px] w-[11px] rounded-[3px] ${levelClass[d.level]}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

async function GithubContent() {
  const [stats, calendar] = await Promise.all([
    getGithubStats(personal.githubUser),
    getContributionCalendar(personal.githubUser),
  ]);

  if (!stats) {
    return (
      <Reveal className="glass mt-14 rounded-3xl p-8 text-center">
        <p className="text-muted">GitHub data is temporarily unavailable.</p>
        <a href={personal.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5">
          <GithubIcon size={16} /> Visit my GitHub profile
        </a>
      </Reveal>
    );
  }

  const topLang = stats.languages[0]?.name ?? "—";
  const cards = [
    { label: "Public repositories", value: stats.publicRepos, icon: BookMarked },
    { label: "Repos with live deploys", value: stats.deployedCount, icon: Globe },
    { label: "Top language", value: topLang, icon: Code2 },
    { label: "On GitHub since", value: stats.memberSince, icon: CalendarRange },
  ];

  return (
    <div className="mt-14 space-y-6">
      <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <StaggerItem key={label} className="glass rounded-3xl p-5 sm:p-6">
            <Icon size={18} className="text-accent" />
            <p className="mt-4 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{value}</p>
            <p className="mt-1 text-xs text-muted sm:text-sm">{label}</p>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="glass rounded-3xl p-6">
          <h3 className="font-display text-base font-semibold text-fg">Languages across repositories</h3>
          <div className="mt-5 flex h-3 overflow-hidden rounded-full bg-line" aria-hidden="true">
            {stats.languages.map((l) => (
              <span key={l.name} style={{ width: `${l.percent}%`, background: languageColors[l.name] ?? "var(--accent)" }} />
            ))}
          </div>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
            {stats.languages.map((l) => (
              <li key={l.name} className="flex items-center gap-2 text-sm">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: languageColors[l.name] ?? "var(--accent)" }} />
                <span className="text-fg">{l.name}</span>
                <span className="ml-auto text-subtle">{l.percent}%</span>
              </li>
            ))}
          </ul>
          <a href={stats.profileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-glass mt-7 w-full">
            <GithubIcon size={16} /> @{stats.login} <ArrowUpRight size={15} />
          </a>
        </Reveal>

        <Reveal className="glass rounded-3xl p-6" delay={0.1}>
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-fg">Recently updated</h3>
            <a href={`${personal.github}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-accent hover:underline">
              View all
            </a>
          </div>
          <ul className="mt-4 divide-y divide-[var(--glass-border)]">
            {stats.recentRepos.map((r) => (
              <li key={r.name}>
                <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 py-3">
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 truncate text-sm font-semibold text-fg group-hover:text-accent">
                      {r.name}
                      <ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100" />
                    </span>
                    <span className="mt-0.5 flex items-center gap-3 text-xs text-subtle">
                      {r.language && (
                        <span className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full" style={{ background: languageColors[r.language] ?? "var(--accent)" }} />
                          {r.language}
                        </span>
                      )}
                      <span>Updated {fmt.format(new Date(r.updated_at))}</span>
                    </span>
                  </span>
                  <span className="flex items-center gap-3 text-xs text-subtle">
                    <span className="flex items-center gap-1"><Star size={12} /> {r.stargazers_count}</span>
                    <span className="flex items-center gap-1"><GitFork size={12} /> {r.forks_count}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {calendar && (
        <Reveal>
          <Heatmap calendar={calendar} />
        </Reveal>
      )}
    </div>
  );
}

function Skeleton() {
  return (
    <div className="mt-14 space-y-6" aria-busy="true" aria-label="Loading GitHub activity">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="glass h-32 animate-pulse rounded-3xl" />
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass h-72 animate-pulse rounded-3xl" />
        <div className="glass h-72 animate-pulse rounded-3xl" />
      </div>
    </div>
  );
}

export function GithubActivity() {
  return (
    <section id="github" className="relative px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="GitHub activity"
          title="Building in public."
          description="Live data from the GitHub REST API, cached on the server and refreshed hourly."
        />
        <Suspense fallback={<Skeleton />}>
          <GithubContent />
        </Suspense>
      </div>
    </section>
  );
}
