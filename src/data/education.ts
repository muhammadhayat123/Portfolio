import type { Certification } from "@/types";

export const education = {
  degree: "Bachelor of Science in Software Engineering",
  university: "Sindh Madressatul Islam University",
  location: "Karachi, Pakistan",
  period: "2023 – 2027",
  status: "Currently enrolled",
  gpa: "3.2",
};

export const certifications: Certification[] = [
  {
    issuer: "Governor's Initiative for Artificial Intelligence & Computing (GIAIC)",
    title: "Governor Sindh Initiative for GenAI, Web3 and Metaverse",
    period: "2024 – Present",
    icon: "graduation",
  },
  {
    issuer: "Coursera",
    title: "Google Data Analytics",
    period: "Oct – Dec 2025",
    icon: "badge",
  },
  {
    issuer: "Saylani Mass IT Training",
    title: "DevOps Engineer",
    period: "Mar – May 2025",
    icon: "badge",
  },
];

export const activities = [
  "Built AI-powered automation workflows by integrating WhatsApp and third-party plugins with OpenClaw.",
  "Managed and configured Ubuntu/Linux servers: updates, services, user access, Bash scripting and networking.",
  "Deployed containerized apps with Docker, orchestrated with Kubernetes, and automated delivery with Jenkins CI/CD.",
  "Performed manual and automated testing with Selenium for reliability and cross-browser compatibility.",
  "Conducted exploratory data analysis and preprocessing to prepare datasets for machine learning models.",
  "Collaborated with cross-functional teams in Agile / Scrum using Jira to plan work and track bugs.",
];
