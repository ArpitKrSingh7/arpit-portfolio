import Link from "next/link";
import { featuredProjects, projects as allProjects } from "../lib/data";
import { withRepoStats } from "../lib/github";
import ProjectCard from "./ProjectCard";
import Section from "./Section";

export default async function Projects() {
  const projects = await withRepoStats(featuredProjects);

  return (
    <Section
      id="projects"
      title="Selected projects"
      action={
        <Link
          href="/projects"
          className="text-sm text-cyan-300 hover:underline underline-offset-4"
        >
          See all {allProjects.length}
        </Link>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
