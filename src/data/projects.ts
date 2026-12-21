import type { Project, ProjectCategory } from "@/types";

const gh = (repo: string) => `https://github.com/muhammadhayat123/${repo}`;

export const projectFilters: ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack",
  "Backend",
  "AI & Automation",
  "Frontend",
];

export const projects: Project[] = [
  {
    slug: "unisons",
    title: "UNISONS Enterprise Operations Platform",
    tagline: "B2B inquiries, attendance & live field-sales tracking in one system",
    description:
      "A production platform for a steel solutions company that unifies inquiry management, attendance and field-sales telemetry behind one role-based login, with separate Admin and Seller portals.",
    problem:
      "Sales inquiries, attendance and field-agent visits were tracked in disconnected tools, leaving managers without a live, auditable picture of the pipeline or the field team.",
    features: [
      "7-stage inquiry pipeline with attachments, PDF export and a full edit-history audit log",
      "Real-time updates over WebSockets for inquiries and live admin tracking",
      "GPS route playback on Leaflet maps with offline-resilient check-ins and batch sync",
      "Biometric (ZKTeco) attendance sync plus software check-in / check-out",
      "JWT role-based access across Admin and Seller portals",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "WebSockets", "Leaflet", "Recharts"],
    categories: ["Full-Stack", "Backend"],
    repos: [
      { label: "Frontend", url: gh("unisons_frontend") },
      { label: "Backend", url: gh("unisons_backend") },
    ],
    liveUrl: "https://unisons-frontend.vercel.app",
    liveNote: "Login required",
    image: "/images/projects/unisons.png",
    featured: true,
  },
  {
    slug: "lms-combine-foundation",
    title: "Combine Foundation LMS Portal",
    tagline: "Learning management & volunteer portal for a non-profit",
    description:
      "A full-stack learning management portal with a FastAPI + PostgreSQL backend and a Next.js 15 admin dashboard to manage courses, lectures, tasks and volunteers.",
    problem:
      "The foundation needed one place to publish learning content, assign tasks and manage volunteers instead of scattered spreadsheets and chats.",
    features: [
      "Admin dashboard with Chart.js analytics",
      "Course, lecture and task management with upload flows",
      "Volunteer management with role-aware sidebars",
      "JWT login with password-reset email flow",
      "Alembic-managed PostgreSQL schema, Railway deployment config",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Redux Toolkit", "Chart.js", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "JWT"],
    categories: ["Full-Stack", "Backend"],
    repos: [{ label: "Repository", url: gh("LMS_Combine_foundation") }],
    featured: true,
  },
  {
    slug: "itve-donor-api",
    title: "ITVE Donor & Education API",
    tagline: "Async FastAPI + MongoDB backend for a donor platform",
    description:
      "An asynchronous REST API that powers donor profiles, donation programs, partner schools and a social feed for an education-technology platform.",
    problem:
      "Donors, donation programs and schools had to be connected in one secure, multi-user backend that a web frontend could build on.",
    features: [
      "Donor sign-up, profiles, achievements and account activation / deactivation",
      "Donation programs (\"Hopes\"), schools and posts with likes",
      "Async MongoDB access with Motor and a managed app lifespan",
      "JWT authentication with bcrypt password hashing",
      "File uploads served through a static mount",
    ],
    stack: ["Python", "FastAPI", "MongoDB", "Motor", "Pydantic v2", "PyJWT", "Uvicorn"],
    categories: ["Backend"],
    repos: [{ label: "Repository", url: gh("ITVE") }],
    featured: true,
  },
  {
    slug: "headless-ecommerce",
    title: "Headless E-Commerce Store",
    tagline: "Figma design turned into a Sanity-powered storefront",
    description:
      "A Next.js storefront built from a Figma design, with products managed in an embedded Sanity Studio, Clerk authentication and a Stripe checkout route.",
    problem:
      "Store owners need to update the catalog without touching code, while shoppers get a fast, authenticated checkout.",
    features: [
      "Sanity product schema with embedded Studio at /studio",
      "Shop, product detail, cart and checkout pages",
      "Clerk authentication via middleware",
      "Stripe checkout API route",
      "Blog and contact pages",
    ],
    stack: ["Next.js", "TypeScript", "Sanity CMS", "Clerk", "Stripe", "Styled Components"],
    categories: ["Full-Stack", "Frontend"],
    repos: [{ label: "Repository", url: gh("Figma-to-Ecommerce") }],
    liveUrl: "https://figma-to-ecommerce.vercel.app",
    image: "/images/projects/ecommerce.png",
    featured: true,
  },
  {
    slug: "ai-email-agent",
    title: "AI Email Assistant Agent",
    tagline: "An LLM agent that drafts and sends real emails",
    description:
      "An agent built on the OpenAI Agents SDK with a Gemini model behind an OpenAI-compatible client. It turns a plain-language request into an email and sends it through a typed SMTP tool.",
    problem:
      "Writing and sending routine emails is repetitive; an agent with a safe, typed tool can do it from a single instruction.",
    features: [
      "Typed function tool for sending email over SMTP-SSL",
      "Gemini model via an OpenAI-compatible async client",
      "Configuration and secrets loaded from environment variables",
      "Async agent runner",
    ],
    stack: ["Python", "OpenAI Agents SDK", "Gemini", "SMTP", "asyncio"],
    categories: ["AI & Automation"],
    repos: [{ label: "Repository", url: gh("email_agent") }],
    featured: true,
  },
  {
    slug: "online-quiz-system",
    title: "Online Quiz System",
    tagline: "Cheat-resistant quiz app with server-side scoring",
    description:
      "A Next.js App Router quiz platform for Parallel & Distributed Computing that serves 10 random questions and grades answers on the server so scores can't be tampered with.",
    problem:
      "Client-side quizzes leak answers and can be manipulated; grading must happen on a stateless backend that scales.",
    features: [
      "Random 10-question selection from a text-based question bank",
      "Stateless /api/questions and /api/submit route handlers",
      "Server-side evaluation for cheat resistance",
      "Instant pass / fail result screen",
    ],
    stack: ["Next.js 16", "React 19", "JavaScript", "Tailwind CSS", "Route Handlers"],
    categories: ["Full-Stack", "Frontend"],
    repos: [{ label: "Repository", url: gh("Online-Quiz-System") }],
    liveUrl: "https://online-quiz-system-bice.vercel.app",
    image: "/images/projects/quiz.png",
    featured: true,
  },
  {
    slug: "mcp-sampling",
    title: "MCP Client–Server with Sampling",
    tagline: "Model Context Protocol server that delegates to the client's LLM",
    description:
      "A FastMCP server and client over streamable HTTP that demonstrates MCP sampling: the server's tool asks the connected client to run the LLM completion.",
    problem:
      "Tool servers shouldn't need their own model keys; MCP sampling lets them borrow the client's model safely.",
    features: [
      "Stateful FastMCP server exposing a tool",
      "Server-to-client sampling/create requests",
      "Client session with a pluggable sampling handler",
      "Streamable HTTP transport",
    ],
    stack: ["Python", "MCP SDK", "FastMCP", "asyncio"],
    categories: ["AI & Automation"],
    repos: [{ label: "Repository", url: gh("MCP_client_server") }],
    featured: false,
  },
  {
    slug: "agents-as-tools",
    title: "Multi-Agent Translator",
    tagline: "Orchestrator agent that calls specialist agents as tools",
    description:
      "A multi-agent system where an orchestrator agent delegates to Italian, Spanish and French specialist agents exposed as tools, with a Chainlit chat setup.",
    problem: "Shows how to split work across focused agents while keeping one entry point for the user.",
    features: [
      "Agents-as-tools orchestration pattern",
      "Three specialist sub-agents",
      "Shared run configuration for the model provider",
      "Chainlit chat UI configuration",
    ],
    stack: ["Python", "OpenAI Agents SDK", "Chainlit"],
    categories: ["AI & Automation"],
    repos: [{ label: "Repository", url: gh("Agent_as_tool") }],
    featured: false,
  },
  {
    slug: "hayat-tax-consultant",
    title: "Hayat Tax Consultant",
    tagline: "Animated marketing site for a tax consultancy",
    description:
      "A polished, multi-page business website with a dark luxury theme, Framer Motion animations and a direct WhatsApp call-to-action.",
    problem: "A consultancy needed a credible web presence that turns visitors into WhatsApp enquiries.",
    features: [
      "Animated hero, stats, testimonials and why-choose-us sections",
      "Services, about and contact pages",
      "WhatsApp CTA, scroll progress and back-to-top",
      "Responsive layout",
    ],
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide"],
    categories: ["Frontend"],
    repos: [{ label: "Repository", url: gh("Hayat_Tax_Consultant") }],
    liveUrl: "https://hayat-tax-consultant.vercel.app",
    image: "/images/projects/hayat-tax.png",
    featured: false,
  },
  {
    slug: "jwt-auth-api",
    title: "JWT Authentication API",
    tagline: "Layered FastAPI auth service with migrations",
    description:
      "A FastAPI authentication service organized into routes, controllers, models and validations, with Alembic-managed schema migrations.",
    problem: "A reusable, cleanly layered starting point for secure registration and login.",
    features: [
      "Register and login endpoints issuing JWTs",
      "Routes / controllers / models / validations layering",
      "SQLAlchemy models with Alembic migrations",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "JWT"],
    categories: ["Backend"],
    repos: [{ label: "Repository", url: gh("JWT_Authentication") }],
    featured: false,
  },
  {
    slug: "admin-panel",
    title: "Next.js Admin Panel",
    tagline: "Orders & admin dashboard UI",
    description: "An admin dashboard built with Next.js and Radix-based UI components, with light / dark themes.",
    problem: "A clean, themeable dashboard shell for managing orders.",
    features: ["Order and admin views", "Radix-based table, sheet and dropdown components", "Light / dark mode"],
    stack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Radix UI", "next-themes"],
    categories: ["Frontend"],
    repos: [{ label: "Repository", url: gh("Admin-panel") }],
    liveUrl: "https://admin-panel-liart-tau.vercel.app",
    image: "/images/projects/admin-panel.png",
    featured: false,
  },
  {
    slug: "house-price-prediction",
    title: "House Price Prediction",
    tagline: "ML model served through a Flask web app",
    description:
      "A linear-regression model trained with scikit-learn on area vs. price data and served through a Flask form for instant predictions.",
    problem: "Turns a trained model into something a non-technical user can try.",
    features: ["Data loading with pandas", "scikit-learn LinearRegression model", "Pickled model served by Flask"],
    stack: ["Python", "scikit-learn", "pandas", "Flask", "Jupyter"],
    categories: ["AI & Automation"],
    repos: [{ label: "Repository", url: gh("House_Price_Prediction") }],
    featured: false,
  },
];
