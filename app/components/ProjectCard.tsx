import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { type Project } from "../lib/data";
import { GitHubIcon } from "./icons";

export type ProjectWithStats = Project & { stars: number; forks: number };

export default function ProjectCard({ project }: { project: ProjectWithStats }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50">
      <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-background">
        <Image
          src={project.thumbnail}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 500px"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold text-white">{project.title}</h3>
          {project.stars > 0 && (
            <span className="flex items-center gap-1 text-sm text-white/65">
              <Star className="w-3.5 h-3.5" aria-hidden="true" />
              {project.stars}
              <span className="sr-only">GitHub stars</span>
            </span>
          )}
        </div>
        <p className="mt-2 text-[15px] leading-relaxed text-white/70">
          {project.description}
        </p>
        <p className="mt-4 mb-5 text-sm leading-relaxed text-white/65">
          {project.tags.join(", ")}
        </p>

        <div className="mt-auto flex items-center gap-5 text-sm font-medium">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live site`}
              className="flex items-center gap-1 py-1 text-cyan-300 hover:underline underline-offset-4"
            >
              {project.client ? "Visit site" : "Live demo"}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} code on GitHub`}
              className="flex items-center gap-1.5 py-1 text-white/75 hover:text-white hover:underline underline-offset-4"
            >
              <GitHubIcon className="w-4 h-4" />
              Code
            </a>
          )}
          {project.client && (
            <span className="py-1 font-normal text-white/60">Client work</span>
          )}
        </div>
      </div>
    </article>
  );
}
