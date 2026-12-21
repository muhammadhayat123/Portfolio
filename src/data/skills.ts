import type { SkillGroup } from "@/types";

/**
 * Evidence tiers (no invented percentages):
 *  - production: used in a professional role listed on the resume
 *  - projects:   used to build personal / academic projects
 *  - familiar:   listed on the resume as knowledge, not yet shipped in production
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: "code",
    description: "Core languages I ship code in.",
    skills: [
      { name: "Python", tier: "production" },
      { name: "TypeScript", tier: "production" },
      { name: "JavaScript", tier: "production" },
      { name: "SQL", tier: "production" },
      { name: "Node.js", tier: "projects" },
    ],
  },
  {
    title: "Frontend Development",
    icon: "layout",
    description: "Server-rendered, responsive interfaces.",
    skills: [
      { name: "Next.js", tier: "production" },
      { name: "React", tier: "production" },
      { name: "Tailwind CSS", tier: "production" },
      { name: "React-Leaflet", tier: "production" },
      { name: "Framer Motion", tier: "projects" },
    ],
  },
  {
    title: "Backend Development",
    icon: "server",
    description: "APIs, auth and real-time services.",
    skills: [
      { name: "FastAPI", tier: "production" },
      { name: "REST API Design", tier: "production" },
      { name: "JWT / RBAC Auth", tier: "production" },
      { name: "WebSockets", tier: "production" },
      { name: "SQLAlchemy & Alembic", tier: "production" },
      { name: ".NET", tier: "familiar" },
    ],
  },
  {
    title: "AI & Agentic AI",
    icon: "bot",
    description: "LLM agents, RAG and workflow automation.",
    skills: [
      { name: "OpenAI Agents SDK", tier: "projects" },
      { name: "LLM API Integration", tier: "projects" },
      { name: "Model Context Protocol", tier: "projects" },
      { name: "n8n Automation", tier: "projects" },
      { name: "OpenClaw + WhatsApp", tier: "projects" },
      { name: "RAG with LangGraph", tier: "familiar" },
    ],
  },
  {
    title: "Databases",
    icon: "database",
    description: "Relational, document and vector stores.",
    skills: [
      { name: "PostgreSQL", tier: "production" },
      { name: "MongoDB", tier: "production" },
      { name: "MySQL", tier: "familiar" },
      { name: "Vector Databases", tier: "familiar" },
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: "cloud",
    description: "Containers, pipelines and Linux servers.",
    skills: [
      { name: "Docker", tier: "production" },
      { name: "Kubernetes", tier: "projects" },
      { name: "Jenkins CI/CD", tier: "projects" },
      { name: "Ubuntu / Linux", tier: "projects" },
      { name: "Bash Scripting", tier: "projects" },
      { name: "SSH & Firewall Setup", tier: "projects" },
    ],
  },
  {
    title: "Data Analysis",
    icon: "chart",
    description: "EDA and preparing data for ML models.",
    skills: [
      { name: "Pandas", tier: "projects" },
      { name: "NumPy", tier: "projects" },
      { name: "Matplotlib & Seaborn", tier: "projects" },
      { name: "Jupyter / Colab", tier: "projects" },
      { name: "Power BI", tier: "familiar" },
    ],
  },
  {
    title: "Development Tools",
    icon: "wrench",
    description: "Testing, delivery and team workflow.",
    skills: [
      { name: "Git & GitHub", tier: "production" },
      { name: "Jira (Agile / Scrum)", tier: "production" },
      { name: "Selenium Testing", tier: "projects" },
      { name: "Vercel", tier: "projects" },
    ],
  },
];

export const marqueeSkills = [
  "Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "MongoDB", "Docker", "Kubernetes",
  "OpenAI Agents SDK", "LangGraph", "MCP", "n8n", "WebSockets", "Tailwind CSS", "Jenkins", "Linux",
];
