import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectGrid from "../components/ProjectGrid";
import { projects } from "../lib/data";
import { withRepoStats } from "../lib/github";

export const metadata: Metadata = {
  title: "Projects",
  alternates: { canonical: "/projects" },
  description:
    "Explore projects built by Arpit Kumar Singh — from full-stack web applications and RAG-powered AI tools to network security and real-time systems.",
  openGraph: {
    title: "Projects | Arpit Kumar Singh",
    description:
      "Explore projects built by Arpit Kumar Singh — full-stack apps, AI tools, and more.",
  },
};

export default async function ProjectsPage() {
  const projectsWithStats = await withRepoStats(projects);

  return (
    <main className="min-h-screen selection:bg-cyan-500/30 flex flex-col">
      <Navbar />
      <section className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-6 py-12 sm:py-16">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
          Projects
        </h1>
        <p className="mt-3 mb-8 max-w-xl text-lg text-white/70">
          Client work, research, hackathon builds and things I made to learn how
          they work.
        </p>
        <ProjectGrid projects={projectsWithStats} />
      </section>
      <Footer />
    </main>
  );
}
