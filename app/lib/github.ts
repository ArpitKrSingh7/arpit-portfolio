export type GitHubProfile = {
  login: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  bio: string | null;
};

export type GitHubRepoStats = {
  stars: number;
  forks: number;
};

export type GitHubContribution = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

const GITHUB_USERNAME = "ArpitKrSingh7";

export async function fetchGitHubProfile(): Promise<GitHubProfile | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

// One request for every repo, instead of one per project card: the
// unauthenticated GitHub API only allows 60 requests an hour.
export async function withRepoStats<T extends { githubRepo?: string }>(
  items: T[]
): Promise<(T & GitHubRepoStats)[]> {
  const stats = new Map<string, GitHubRepoStats>();
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`,
      { next: { revalidate: 3600 } }
    );
    if (res.ok) {
      const repos: {
        full_name: string;
        stargazers_count: number;
        forks_count: number;
      }[] = await res.json();
      for (const repo of repos) {
        stats.set(repo.full_name.toLowerCase(), {
          stars: repo.stargazers_count,
          forks: repo.forks_count,
        });
      }
    }
  } catch {
    // Cards simply render without counts.
  }
  return items.map((item) => ({
    ...item,
    ...(stats.get(item.githubRepo?.toLowerCase() ?? "") ?? {
      stars: 0,
      forks: 0,
    }),
  }));
}

export async function fetchContributions(): Promise<GitHubContribution[]> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    const contributions: GitHubContribution[] = data.contributions || [];
    return contributions.sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  } catch {
    return [];
  }
}
