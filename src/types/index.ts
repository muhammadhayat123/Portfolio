export type ProjectCategory = "Full-Stack" | "Backend" | "AI & Automation" | "Frontend";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  categories: ProjectCategory[];
  repos: { label: string; url: string }[];
  liveUrl?: string;
  liveNote?: string;
  image?: string;
  featured: boolean;
}

export interface Experience {
  company: string;
  companyType: string;
  role: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export type SkillTier = "production" | "projects" | "familiar";

export interface SkillGroup {
  title: string;
  icon: string;
  description: string;
  skills: { name: string; tier: SkillTier }[];
}

export interface Certification {
  issuer: string;
  title: string;
  period: string;
  icon: "award" | "badge" | "graduation" | "trophy";
}

export interface GithubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export interface GithubStats {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  totalStars: number;
  languages: { name: string; count: number; percent: number }[];
  recentRepos: GithubRepo[];
  deployedCount: number;
  memberSince: number;
}
