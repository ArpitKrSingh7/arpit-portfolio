import Image from "next/image";
import {
  Boxes,
  Braces,
  Cable,
  Database,
  FileSearch,
  type LucideIcon,
} from "lucide-react";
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

// Files in public/tech, keyed by the skill names in lib/data.ts.
const logos: Record<string, string> = {
  TypeScript: "typescript",
  JavaScript: "javascript",
  Python: "python",
  "C/C++": "cplusplus",
  React: "react",
  "Next.js": "nextdotjs",
  "Tailwind CSS": "tailwind",
  "Node.js": "nodejs",
  "Express.js": "express",
  FastAPI: "fastapi",
  PostgreSQL: "postgresql",
  MongoDB: "mongodb",
  Redis: "redis",
  Supabase: "supabase",
  Neo4j: "neo4j",
  Qdrant: "qdrant",
  LangChain: "langchain",
  LangGraph: "langgraph",
  "OpenAI API": "openai",
  Gemini: "googlegemini",
  "AWS (EC2, S3)": "aws",
  Docker: "docker",
  Git: "git",
  Linux: "linux",
};

// Concepts rather than products, so they have no logo of their own.
const icons: Record<string, LucideIcon> = {
  SQL: Database,
  "REST APIs": Braces,
  WebSockets: Cable,
  Microservices: Boxes,
  RAG: FileSearch,
};

function TechIcon({ name }: { name: string }) {
  if (logos[name]) {
    return (
      <Image
        src={`/tech/${logos[name]}.svg`}
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 flex-shrink-0 object-contain"
      />
    );
  }
  const Icon = icons[name] ?? Braces;
  return (
    <Icon
      className="h-7 w-7 flex-shrink-0 text-cyan-300"
      strokeWidth={1.5}
      aria-hidden="true"
    />
  );
}

export default function TechStack() {
  return (
    <div className="border-y border-white/10 bg-surface/60">
      <Section title="Tech stack">
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.label}>
              <h3 className="border-b border-white/10 pb-3 text-white/70">
                {group.label}
              </h3>
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3">
                {group.items.map((name) => (
                  <li
                    key={name}
                    className="flex items-center gap-3 text-[15px] leading-tight text-white/90"
                  >
                    <TechIcon name={name} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
