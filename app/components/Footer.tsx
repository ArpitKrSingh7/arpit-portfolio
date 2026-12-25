import Link from "next/link";
import { personal, socialLinks } from "../lib/data";

const pages = [
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "AI agents", href: "/ai-agents" },
];

const socials = [
  { label: "GitHub", href: socialLinks.github },
  { label: "LinkedIn", href: socialLinks.linkedin },
  { label: "X", href: socialLinks.x },
  { label: "LeetCode", href: socialLinks.leetcode },
];

export default function Footer() {
  return (
    <footer className="mt-8 w-full border-t border-white/10">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 py-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-sm text-white/60">
        <p>
          © {new Date().getFullYear()} {personal.name}
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {pages.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          {socials.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
