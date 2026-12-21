import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { navLinks, personal } from "@/data/personal";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  const socials = [
    { href: personal.github, label: "GitHub", icon: <GithubIcon size={17} /> },
    { href: personal.linkedin, label: "LinkedIn", icon: <LinkedinIcon size={17} /> },
    { href: `mailto:${personal.email}`, label: "Email", icon: <Mail size={17} /> },
  ];

  return (
    <footer className="relative px-4 pb-8 pt-10 sm:px-6">
      <div className="glass mx-auto max-w-6xl rounded-3xl px-6 py-10 sm:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_auto]">
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight text-fg">
              {personal.name}
              <span className="text-accent">.</span>
            </p>
            <p className="mt-2 text-sm text-muted">{personal.roles.join(" · ")}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-subtle">
              Building reliable backends, full-stack platforms and AI automation from {personal.location}.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="btn btn-glass !h-10 !w-10 !p-0"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="text-sm text-muted transition-colors hover:text-fg">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex md:items-start md:justify-end">
            <a href="#home" className="btn btn-glass" aria-label="Back to top">
              <ArrowUp size={16} /> Back to top
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {personal.name}. All rights reserved.
          </p>
          <p>Built with Next.js, TypeScript, Tailwind CSS & Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}
