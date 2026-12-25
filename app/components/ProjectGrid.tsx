"use client";

import { useState } from "react";
import { projectCategories, type ProjectCategory } from "../lib/data";
import ProjectCard, { type ProjectWithStats } from "./ProjectCard";

const filters = ["All", ...projectCategories] as const;

export default function ProjectGrid({
  projects,
}: {
  projects: ProjectWithStats[];
}) {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const matches = (name: (typeof filters)[number]) =>
    name === "All" ? projects : projects.filter((p) => p.category === name);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects"
        className="mb-8 flex flex-wrap gap-2"
      >
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className={`cursor-pointer rounded-lg border px-3.5 py-2 text-sm transition-colors ${
              filter === name
                ? "border-cyan-300 bg-cyan-300/10 text-cyan-200"
                : "border-white/15 text-white/70 hover:border-white/35 hover:text-white"
            }`}
          >
            {name}{" "}
            <span className="tabular-nums opacity-70">
              {matches(name).length}
            </span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {matches(filter).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}
