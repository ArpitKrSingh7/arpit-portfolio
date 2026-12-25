import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { pageMetadata } from "../lib/metadata";
import ProjectGrid from "../components/ProjectGrid";
import { projects } from "../lib/data";
import { withRepoStats } from "../lib/github";

export const metadata = pageMetadata({
  path: "/projects",
  title: "Projects",
  description:
    "Projects by Arpit Kumar Singh: client websites, AI and RAG tools, network security research and real-time apps, with live demos and code.",
});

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
