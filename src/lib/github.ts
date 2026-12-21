import "server-only";
import { cacheLife } from "next/cache";
import type { GithubRepo, GithubStats } from "@/types";

const API = "https://api.github.com";

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-site",
  };
  // Optional, server-only. Raises the rate limit and enables the contribution calendar.
  const token = process.env.GITHUB_TOKEN;
  if (token) h.Authorization = `Bearer ${token}`;
  return h;
}

interface GithubUserResponse {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  created_at: string;
}

export async function getGithubStats(username: string): Promise<GithubStats | null> {
  "use cache";
  cacheLife("hours");

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`${API}/users/${username}`, { headers: headers() }),
      fetch(`${API}/users/${username}/repos?per_page=100&sort=updated`, { headers: headers() }),
    ]);
    if (!userRes.ok || !reposRes.ok) return null;

    const user = (await userRes.json()) as GithubUserResponse;
    const repos = ((await reposRes.json()) as GithubRepo[]).filter((r) => !r.fork);

    const counts = new Map<string, number>();
    for (const r of repos) {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    const withLang = [...counts.values()].reduce((a, b) => a + b, 0) || 1;
    const languages = [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({ name, count, percent: Math.round((count / withLang) * 100) }));

    return {
      login: user.login,
      name: user.name?.trim() || null,
      avatarUrl: user.avatar_url,
      bio: user.bio,
      profileUrl: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      totalStars: repos.reduce((s, r) => s + r.stargazers_count, 0),
      languages,
      recentRepos: repos.slice(0, 6).map((r) => ({
        name: r.name,
        description: r.description,
        html_url: r.html_url,
        homepage: r.homepage,
        language: r.language,
        stargazers_count: r.stargazers_count,
        forks_count: r.forks_count,
        updated_at: r.updated_at,
        fork: r.fork,
      })),
      deployedCount: repos.filter((r) => r.homepage).length,
      memberSince: new Date(user.created_at).getUTCFullYear(),
    };
  } catch {
    return null;
  }
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionCalendar {
  total: number;
  weeks: ContributionDay[][];
}

const LEVELS: Record<string, ContributionDay["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

/** Contribution calendar requires GraphQL, which requires a token. Returns null without one. */
export async function getContributionCalendar(username: string): Promise<ContributionCalendar | null> {
  "use cache";
  cacheLife("hours");

  if (!process.env.GITHUB_TOKEN) return null;
  try {
    const res = await fetch(`${API}/graphql`, {
      method: "POST",
      headers: { ...headers(), "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`,
        variables: { login: username },
      }),
    });
    if (!res.ok) return null;
    const json = await res.json();
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) return null;
    return {
      total: cal.totalContributions,
      weeks: cal.weeks.map((w: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
        w.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
          level: LEVELS[d.contributionLevel] ?? 0,
        })),
      ),
    };
  } catch {
    return null;
  }
}
