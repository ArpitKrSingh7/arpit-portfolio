import { skills } from "../lib/data";
import Section from "./Section";

const groups = [
  { label: "Languages", items: skills.languages },
  { label: "Frontend", items: skills.frontend },
  { label: "Backend", items: skills.backend },
  { label: "Databases", items: skills.databases },
  { label: "AI", items: skills.ai },
  { label: "Cloud and DevOps", items: skills.cloudDevops },
];

export default function TechStack() {
  return (
    <Section title="Tech stack">
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <div key={group.label}>
            <dt className="text-sm text-white/60">{group.label}</dt>
            <dd className="mt-2 text-[17px] leading-relaxed text-white/90">
              {group.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
