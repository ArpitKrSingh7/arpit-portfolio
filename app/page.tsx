import { Suspense } from "react";
import Navbar from "./components/Navbar";
import Intro from "./components/Intro";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import GithubActivity from "./components/GithubActivity";
import LeetCodeStats from "./components/LeetCodeStats";
import Experience from "./components/Experience";
import QuickCall from "./components/QuickCall";
import Section from "./components/Section";
import Footer from "./components/Footer";
import { personal, siteUrl, socialLinks } from "./lib/data";

function SectionSkeleton() {
  return (
    <div className="max-w-5xl w-full mx-auto px-5 sm:px-6 py-10">
      <div className="h-6 w-32 bg-white/5 rounded mb-4 animate-pulse" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2].map((i) => (
          <div key={i} className="h-48 bg-white/[0.02] rounded-xl border border-white/[0.06] animate-pulse" />
        ))}
      </div>
    </div>
  );
}

function ActivitySkeleton() {
  return <div className="h-56 animate-pulse rounded-2xl bg-white/5" />;
}

export default function Home() {
  return (
    <main
      className="min-h-screen selection:bg-cyan-500/30"
      
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            mainEntity: {
              "@type": "Person",
              name: "Arpit Kumar Singh",
              jobTitle: "Full-Stack & GenAI Engineer",
              url: siteUrl,
              email: personal.email,
              sameAs: [
                socialLinks.github,
                socialLinks.x,
                socialLinks.linkedin,
                socialLinks.leetcode,
              ],
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Indian Institute of Information Technology Design & Manufacturing (IIITDM) Kancheepuram",
                sameAs: [
                  "https://www.iiitdm.ac.in/",
                  "https://en.wikipedia.org/wiki/Indian_Institute_of_Information_Technology,_Design_and_Manufacturing,_Kancheepuram"
                ]
              },
              knowsAbout: [
                "Full-Stack Development",
                "GenAI",
                "RAG",
                "Next.js",
                "Node.js",
                "TypeScript",
                "Python",
              ],
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Navbar />
      <div className="flex flex-col">
        <Intro />
        <Suspense fallback={<SectionSkeleton />}>
          <Projects />
        </Suspense>
        <Experience />
        <TechStack />
        <Section
          title="Coding activity"
          action={
            <p className="flex gap-5 text-sm text-cyan-300">
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                GitHub profile
              </a>
              <a
                href={socialLinks.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                LeetCode profile
              </a>
            </p>
          }
        >
          <Suspense fallback={<ActivitySkeleton />}>
            <GithubActivity />
          </Suspense>
          <div className="mt-12 border-t border-white/10 pt-12">
            <Suspense fallback={<ActivitySkeleton />}>
              <LeetCodeStats />
            </Suspense>
          </div>
        </Section>
        <QuickCall />
      </div>

      <Footer />
    </main>
  );
}
