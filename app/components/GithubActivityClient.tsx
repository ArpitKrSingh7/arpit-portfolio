"use client";

import { useEffect, useRef, useState } from "react";

export type ContributionDay = {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
};

// One hue, dark to light: brighter means more contributions.
const levelClasses = [
  "bg-[#1b2f42]",
  "bg-[#1f6076]",
  "bg-[#2688a0]",
  "bg-[#38b8cf]",
  "bg-[#8af2ff]",
];

const monthFormat = new Intl.DateTimeFormat("en", {
  month: "short",
  timeZone: "UTC",
});
const dayFormat = new Intl.DateTimeFormat("en", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const contributions = (count: number) =>
  `${count.toLocaleString("en")} contribution${count === 1 ? "" : "s"}`;

export default function GithubActivityClient({
  weeks,
  total,
  today,
}: {
  weeks: ContributionDay[][];
  total: number;
  today: string;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<{
    day: ContributionDay;
    x: number;
    y: number;
  } | null>(null);

  // On narrow screens the calendar scrolls; start at the most recent weeks.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  const months = weeks
    .map((week, index) => ({
      index,
      label: monthFormat.format(new Date(week[0].date)),
    }))
    .filter((m, i, all) => i === 0 || m.label !== all[i - 1].label)
    // A partial month sits too close to the next label to be readable.
    .filter((m, i, all) => (all[i + 1]?.index ?? weeks.length) - m.index >= 3);

  const byMonth = new Map<string, number>();
  for (const day of weeks.flat()) {
    const key = day.date.slice(0, 7);
    byMonth.set(key, (byMonth.get(key) ?? 0) + day.count);
  }

  const columns = {
    gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
  };

  return (
    <div className="mt-8">
      <div
        ref={scroller}
        className="custom-scrollbar overflow-x-auto pb-2"
        onScroll={() => setTooltip(null)}
      >
        <div
          className="min-w-[760px]"
          role="img"
          aria-label={`Calendar of ${contributions(total)} on GitHub over the last year`}
        >
          <div className="mb-2 grid h-4 text-xs text-white/65" style={columns}>
            {months.map((month) => (
              <span
                key={month.index}
                className="whitespace-nowrap"
                style={{ gridColumnStart: month.index + 1, gridRow: 1, width: 0 }}
              >
                {month.label}
              </span>
            ))}
          </div>
          <div
            className="grid"
            style={columns}
            onPointerLeave={() => setTooltip(null)}
          >
            {weeks.map((week) => (
              <div key={week[0].date}>
                {week.map((day) =>
                  day.date > today ? null : (
                    // Padding keeps the hover area larger than the square.
                    <div
                      key={day.date}
                      className="group p-[1.5px]"
                      onPointerEnter={(e) => {
                        const box = e.currentTarget.getBoundingClientRect();
                        setTooltip({
                          day,
                          x: box.left + box.width / 2,
                          y: box.top,
                        });
                      }}
                    >
                      <div
                        className={`aspect-square rounded-[3px] group-hover:ring-2 group-hover:ring-white ${levelClasses[day.level]}`}
                      />
                    </div>
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 text-xs text-white/65">
        <span className="mr-1">Less</span>
        {levelClasses.map((className) => (
          <span key={className} className={`h-3 w-3 rounded-[3px] ${className}`} />
        ))}
        <span className="ml-1">More</span>
      </div>

      <table className="sr-only">
        <caption>GitHub contributions by month</caption>
        <tbody>
          {[...byMonth].map(([month, count]) => (
            <tr key={month}>
              <th scope="row">{month}</th>
              <td>{count}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {tooltip && (
        <div
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full rounded-lg border border-white/20 bg-surface px-3 py-1.5 text-xs whitespace-nowrap text-white/70 shadow-lg"
          style={{
            left: Math.max(100, Math.min(window.innerWidth - 100, tooltip.x)),
            top: tooltip.y - 6,
          }}
        >
          <strong className="block text-sm font-semibold text-white">
            {contributions(tooltip.day.count)}
          </strong>
          {dayFormat.format(new Date(tooltip.day.date))}
        </div>
      )}
    </div>
  );
}
