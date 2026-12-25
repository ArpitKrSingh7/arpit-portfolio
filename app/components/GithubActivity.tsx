import { fetchGitHubProfile, fetchContributions } from "../lib/github";
import { GitHubIcon } from "./icons";
import Stat from "./Stat";
import GithubActivityClient, { type ContributionDay } from "./GithubActivityClient";

function getLast52Weeks(contributions: { date: string; count: number; level: number }[]): {
  weeks: ContributionDay[][];
  total: number;
  longestStreak: number;
} {
  const today = new Date();
  const byDate: Record<string, { count: number; level: number }> = {};
  contributions.forEach((c) => {
    byDate[c.date] = { count: c.count, level: c.level };
  });

  const weeks: ContributionDay[][] = [];
  let total = 0;

  // Align to the most recent Sunday for a clean GitHub-style grid
  const currentSunday = new Date(today);
  const dayOfWeek = currentSunday.getDay();
  currentSunday.setDate(currentSunday.getDate() - dayOfWeek);

  for (let w = 51; w >= 0; w--) {
    const week: ContributionDay[] = [];
    const weekStart = new Date(currentSunday);
    weekStart.setDate(weekStart.getDate() - w * 7);

    for (let d = 0; d < 7; d++) {
      const date = new Date(weekStart);
      date.setDate(date.getDate() + d);
      const dateStr = date.toISOString().split("T")[0];
      const entry = byDate[dateStr] || { count: 0, level: 0 };
      total += entry.count;
      week.push({
        date: dateStr,
        count: entry.count,
        level: Math.min(4, Math.max(0, entry.level)) as 0 | 1 | 2 | 3 | 4,
      });
    }
    weeks.push(week);
  }

  // Compute streaks from all flat days in last 52 weeks
  const flatDays = weeks.flat();
  let longestStreak = 0;
  let tempStreak = 0;

  flatDays.forEach((day) => {
    if (day.count > 0) {
      tempStreak += 1;
      longestStreak = Math.max(longestStreak, tempStreak);
    } else {
      tempStreak = 0;
    }
  });

  return { weeks, total, longestStreak };
}

export default async function GithubActivity() {
  const [profile, contributions] = await Promise.all([
    fetchGitHubProfile(),
    fetchContributions(),
  ]);

  const { weeks, total, longestStreak } = getLast52Weeks(contributions);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div>
          <h3 className="flex items-center gap-2 text-white/75">
            <GitHubIcon className="h-5 w-5" />
            GitHub
          </h3>
          <p className="mt-3 text-5xl font-semibold tracking-tight text-white">
            {total.toLocaleString("en")}
          </p>
          <p className="mt-1 text-white/70">contributions in the last year</p>
        </div>
        <dl className="flex flex-wrap gap-x-10 gap-y-4">
          <Stat value={`${longestStreak} days`} label="Longest streak" />
          {profile && (
            <>
              <Stat value={String(profile.public_repos)} label="Public repos" />
              <Stat value={String(profile.followers)} label="Followers" />
            </>
          )}
        </dl>
      </div>
      <GithubActivityClient
        weeks={weeks}
        total={total}
        today={new Date().toISOString().split("T")[0]}
      />
    </div>
  );
}
