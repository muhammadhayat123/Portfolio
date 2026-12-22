import profile from "../../public/images/profile.png";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://muhammad-portfolio.vercel.app").replace(/\/$/, "");

export const personal = {
  name: "Muhammad",
  title: "Software Engineer",
  roles: ["Software Engineer", "Full-Stack Developer", "AI Engineer"],
  location: "Karachi, Pakistan",
  email: "muhammad.smiu@gmail.com",
  phone: "+92 318 3608176",
  phoneHref: "tel:+923183608176",
  github: "https://github.com/muhammadhayat123",
  githubUser: "muhammadhayat123",
  linkedin: "https://www.linkedin.com/in/muhammad-ali-hayat-911263316",
  resume: "/resume/Muhammad-Software-Engineer-Resume.pdf",
  photo: profile,
  availability: "Open to full-time & remote opportunities",
  intro:
    "I build production-ready backends, full-stack web platforms and AI-powered automation — from FastAPI services and real-time dashboards to LLM agents that take real work off people's plates.",
  summary:
    "Software Engineer with experience in backend development, AI automation and full-stack development. Skilled in building AI agents, integrating LLM APIs and automating business processes with modern AI tools. Proficient in designing scalable backend APIs, processing data for machine learning models, and deploying with Docker, Kubernetes, cloud platforms and Ubuntu/Linux servers.",
  award: {
    title: "Rising Star Award",
    by: "Governor Sindh IT Initiative",
    reason: "Recognized for contributions to AI-driven automation and innovation.",
  },
} as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;
