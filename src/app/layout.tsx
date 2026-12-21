import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import { AnimatedBackground } from "@/components/animations/AnimatedBackground";
import { CursorGlow } from "@/components/animations/CursorGlow";
import { MotionProvider } from "@/components/animations/MotionProvider";
import { personal, siteUrl } from "@/data/personal";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const title = `${personal.name} — Software Engineer | Full-Stack Developer | AI Engineer`;
const description =
  "Muhammad is a Karachi-based Software Engineer specializing in Python & FastAPI backends, Next.js full-stack apps and AI automation with LLM agents. Rising Star Award recipient, Governor Sindh IT Initiative.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${personal.name}` },
  description,
  applicationName: `${personal.name} Portfolio`,
  authors: [{ name: personal.name, url: siteUrl }],
  creator: personal.name,
  keywords: [
    "Software Engineer",
    "Full-Stack Developer",
    "Backend Developer",
    "Python Developer",
    "FastAPI Developer",
    "Next.js Developer",
    "AI Engineer",
    "AI Automation Developer",
    "Agentic AI",
    "LLM Agents",
    "Karachi",
    "Pakistan",
    "Muhammad",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: siteUrl,
    siteName: `${personal.name} — Portfolio`,
    title,
    description,
    locale: "en_US",
    firstName: personal.name,
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06070d" },
    { media: "(prefers-color-scheme: light)", color: "#f3f5fb" },
  ],
  colorScheme: "dark light",
};

// Applies the saved theme before first paint to avoid a flash. Defaults to dark.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark',t!=='light');}catch(e){document.documentElement.classList.add('dark');}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: "Software Engineer",
  description,
  url: siteUrl,
  image: `${siteUrl}/images/profile.png`,
  email: `mailto:${personal.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Sindh Madressatul Islam University" },
  worksFor: { "@type": "Organization", name: "UNISONS Steel Solutions Ltd." },
  award: "Rising Star Award — Governor Sindh IT Initiative",
  knowsAbout: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL", "MongoDB", "Docker", "Kubernetes", "AI Agents", "RAG", "LangGraph"],
  sameAs: [personal.github, personal.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${sora.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-screen overflow-x-hidden">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>
          <AnimatedBackground />
          <CursorGlow />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
