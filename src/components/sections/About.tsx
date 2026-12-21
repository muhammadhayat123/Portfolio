import { Bot, Boxes, Briefcase, Compass, GraduationCap, Rocket } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/education";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { marqueeSkills } from "@/data/skills";

const stats = [
  { value: String(experience.length), label: "Engineering roles", icon: Briefcase },
  { value: String(projects.length), label: "Showcased projects", icon: Boxes },
  { value: String(certifications.length), label: "Certification programs", icon: GraduationCap },
  { value: "1", label: "Rising Star Award", icon: Rocket },
];

const pillars = [
  {
    icon: Boxes,
    title: "Backend-first engineering",
    body: "I design FastAPI services with clean layering, JWT/RBAC security, migrations and real-time WebSocket channels — the parts that keep a product trustworthy.",
  },
  {
    icon: Bot,
    title: "AI that does real work",
    body: "I build LLM agents with the OpenAI Agents SDK, MCP servers, RAG pipelines with LangGraph and n8n / OpenClaw automations that remove repetitive tasks.",
  },
  {
    icon: Compass,
    title: "Problem-solving approach",
    body: "Understand the workflow, model the data, ship a small reliable slice, then iterate with Agile feedback. Production readiness is part of the design, not an afterthought.",
  },
];

export function About() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About me"
          title="Engineering systems that businesses run on."
          description="From enterprise operations platforms to AI agents — I care about software that is fast, secure and genuinely useful."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="glass glass-ring rounded-3xl p-7 sm:p-9">
            <div className="space-y-5 text-[1.02rem] leading-relaxed text-muted">
              <p>
                I&apos;m a <span className="font-semibold text-fg">Software Engineer based in Karachi</span> working
                across backend development, full-stack web and AI automation. I&apos;m currently a Software Engineer at{" "}
                <span className="font-semibold text-fg">UNISONS Steel Solutions</span>, where I architected a unified
                platform combining B2B inquiry management, HRMS and live GPS field-sales tracking.
              </p>
              <p>
                My journey went from Next.js frontends to high-performance FastAPI backends at{" "}
                <span className="text-fg">Combine Foundation</span> and <span className="text-fg">ITVE</span> — designing
                PostgreSQL and MongoDB data models, securing APIs with JWT and containerizing deployments with Docker.
                Alongside that, I deploy and operate services on Ubuntu servers, Kubernetes and Jenkins pipelines.
              </p>
              <p>
                I&apos;m especially drawn to <span className="text-fg">agentic AI</span>: wiring LLMs to real tools,
                building RAG with LangGraph and automating business processes end to end. That work earned me the{" "}
                <span className="font-semibold text-fg">Rising Star Award</span> under the Governor Sindh IT Initiative.
                I&apos;m completing my BS in Software Engineering at SMIU (2023 – 2027).
              </p>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-2 gap-4">
            {stats.map(({ value, label, icon: Icon }) => (
              <StaggerItem key={label} className="glass group flex flex-col justify-between rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1">
                <Icon size={20} className="text-accent" />
                <div className="mt-6">
                  <p className="font-display text-4xl font-semibold tracking-tight text-fg">{value}</p>
                  <p className="mt-1 text-sm text-muted">{label}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Stagger className="mt-6 grid gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, body }) => (
            <StaggerItem key={title} className="glass group rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1">
              <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-glass-strong text-accent transition-transform duration-300 group-hover:scale-110">
                <Icon size={20} />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-fg">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            </StaggerItem>
          ))}
        </Stagger>

        <Reveal className="relative mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="animate-marquee flex w-max gap-3">
            {[...marqueeSkills, ...marqueeSkills].map((s, i) => (
              <span key={i} className="chip !px-4 !py-2 !text-sm" aria-hidden={i >= marqueeSkills.length}>
                {s}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
