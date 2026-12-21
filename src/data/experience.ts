import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    company: "UNISONS Steel Solutions Ltd.",
    companyType: "Steel & Technology",
    role: "Software Engineer",
    period: "Aug 2026 – Present",
    current: true,
    summary:
      "Building a unified enterprise operations platform that brings B2B inquiry management, HR and field-sales tracking under one secure system.",
    highlights: [
      "Architected a unified enterprise operations platform with FastAPI, PostgreSQL and Next.js, integrating B2B Inquiry Management (IMS) and Human Resource Management (HRMS) under a single JWT role-based access control (RBAC) architecture with seamless cross-portal navigation.",
      "Engineered an automated attendance processing engine with multi-tier approval workflows for leave management, online attendance corrections and field-site verification — enforcing dynamic shift policies, audit trails and real-time payroll synchronization.",
      "Developed a live field-sales GPS tracking and telemetry system using WebSockets, TypeScript and React-Leaflet, enabling real-time agent location monitoring, route playback, offline-resilient client check-ins and automated analytical reporting.",
    ],
    stack: ["FastAPI", "PostgreSQL", "Next.js", "TypeScript", "WebSockets", "React-Leaflet", "JWT / RBAC"],
  },
  {
    company: "ITVE Pvt. Ltd.",
    companyType: "Education & Technology",
    role: "Backend Developer",
    period: "Mar 2026 – May 2026",
    summary: "Delivered the backend for a multi-user education and donor platform.",
    highlights: [
      "Built scalable backend architecture using FastAPI for multi-user systems, ensuring smooth data flow, and containerized the application with Docker for consistent, reliable deployment.",
      "Implemented secure JWT-based authentication and authorization to manage role-based access control.",
      "Designed and maintained MongoDB databases, ensuring efficient data modeling, storage and retrieval.",
    ],
    stack: ["FastAPI", "MongoDB", "Docker", "JWT", "Python"],
  },
  {
    company: "Combine Foundation",
    companyType: "Non-Profit Organization",
    role: "Full-Stack Developer",
    period: "Aug 2025 – Nov 2025",
    summary: "Built full-stack web systems for an NPO, from APIs to server-rendered frontends.",
    highlights: [
      "Scalable backends: built high-performance FastAPI REST APIs with JWT auth and Alembic-managed migrations.",
      "Full-stack Next.js: developed SSR and real-time web apps with modular routing and seamless API integration.",
      "Headless e-commerce: integrated Next.js with Sanity CMS and Clerk for a dynamic catalog and access control.",
    ],
    stack: ["FastAPI", "Next.js", "Alembic", "JWT", "Sanity CMS", "Clerk"],
  },
];
