import Link from "next/link";
import Image from "next/image";
import { FileText } from "lucide-react";
import { personal, socialLinks } from "../lib/data";
import Clock from "./Clock";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon, XIcon } from "./icons";

const socialItems = [
  { label: "GitHub", href: socialLinks.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: socialLinks.linkedin, Icon: LinkedInIcon },
  { label: "X", href: socialLinks.x, Icon: XIcon },
  { label: "LeetCode", href: socialLinks.leetcode, Icon: LeetCodeIcon },
];

export default function Intro() {
  return (
    <section className="max-w-5xl w-full mx-auto px-5 sm:px-6 pt-10 sm:pt-20 pb-10 sm:pb-14">
      <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-8 sm:gap-14">
        <div className="min-w-0">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-balance text-white">
            {personal.name}
          </h1>
          <p className="mt-3 text-xl sm:text-2xl text-cyan-300">
            {personal.title}
          </p>
          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/75">
            I build end-to-end products, from RAG pipelines to production web
            platforms. Currently freelancing on Pod Gear, a store and coach
            booking platform used by 10,000+ people, and studying Computer
            Science at IIITDM Kancheepuram.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${personal.email}`}
              className="rounded-lg bg-cyan-300 px-5 py-2.5 text-sm font-semibold text-[#06222a] transition-colors hover:bg-cyan-200"
            >
              Email me
            </a>
            <a
              href={socialLinks.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/5"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              Resume
            </a>
            <div className="flex items-center -ml-2.5 sm:ml-0">
              {socialItems.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="p-2.5 text-white/65 transition-colors hover:text-white"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative w-32 sm:w-56 lg:w-64 aspect-[4/5] flex-shrink-0 rounded-2xl bg-surface before:absolute before:inset-0 before:translate-x-3 before:translate-y-3 before:rounded-2xl before:bg-cyan-300 sm:before:translate-x-4 sm:before:translate-y-4">
          <Image
            src="/arpit.webp"
            alt="Portrait of Arpit Kumar Singh"
            fill
            // Already sized and compressed; optimizing again visibly softens it.
            unoptimized
            className="rounded-2xl object-cover"
            preload
          />
        </div>
      </div>

      <div className="mt-10 sm:mt-14 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 pt-5 text-sm text-white/65">
        <span>
          <Clock /> in India ({personal.timezone})
        </span>
        <span>Open to remote work</span>
        <Link
          href="/ai-agents"
          className="text-cyan-300 hover:underline underline-offset-4 sm:ml-auto"
        >
          AI agent? Read the plain-text profile
        </Link>
      </div>
    </section>
  );
}
