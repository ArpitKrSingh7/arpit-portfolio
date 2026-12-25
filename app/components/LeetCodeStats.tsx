import { fetchLeetCodeStats } from "../lib/leetcode";
import { LeetCodeIcon } from "./icons";
import Stat from "./Stat";

export default async function LeetCodeStats() {
  const stats = await fetchLeetCodeStats();

  const heading = (
    <h3 className="flex items-center gap-2 text-white/75">
      <LeetCodeIcon className="h-5 w-5" />
      LeetCode
    </h3>
  );

  if (!stats || !stats.solved) {
    return (
      <div>
        {heading}
        <p className="mt-3 text-white/70">
          LeetCode stats aren&apos;t loading right now. The profile link above
          has the latest numbers.
        </p>
      </div>
    );
  }

  const levels = [
    { label: "Easy", count: stats.easy, color: "bg-[#2688a0]" },
    { label: "Medium", count: stats.medium, color: "bg-[#38b8cf]" },
    { label: "Hard", count: stats.hard, color: "bg-[#8af2ff]" },
  ];
  const largest = Math.max(...levels.map((level) => level.count), 1);

  return (
    <div className="grid items-end gap-x-16 gap-y-8 md:grid-cols-[auto_1fr]">
      <div>
        {heading}
        <p className="mt-3 text-5xl font-semibold tracking-tight text-white">
          {stats.solved.toLocaleString("en")}
        </p>
        <p className="mt-1 text-white/70">problems solved</p>
        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
          {stats.contestRating > 0 && (
            <Stat
              value={stats.contestRating.toLocaleString("en")}
              label={
                stats.contestTopPercentage > 0
                  ? `Contest rating, top ${Math.ceil(stats.contestTopPercentage)}%`
                  : "Contest rating"
              }
            />
          )}
          {stats.ranking > 0 && (
            <Stat
              value={stats.ranking.toLocaleString("en")}
              label="Global rank"
            />
          )}
        </dl>
      </div>

      <ul className="space-y-5" aria-label="Problems solved by difficulty">
        {levels.map((level) => (
          <li
            key={level.label}
            className="grid grid-cols-[4rem_1fr_2.5rem] items-center gap-3"
          >
            <span className="text-white/75">{level.label}</span>
            <span className="h-4" aria-hidden="true">
              <span
                className={`block h-full rounded-r-[4px] ${level.color}`}
                style={{ width: `${(level.count / largest) * 100}%` }}
              />
            </span>
            <span className="text-right font-semibold tabular-nums text-white">
              {level.count}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
