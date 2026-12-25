"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="max-w-5xl mx-auto px-5 sm:px-6 h-14 flex items-center justify-between gap-3"
      >
        <Link href="/" className="font-semibold text-white whitespace-nowrap">
          Arpit<span className="hidden sm:inline"> Kr. Singh</span>
        </Link>
        <div className="flex items-center -mr-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`px-2 sm:px-3 py-2 text-[13px] sm:text-sm transition-colors ${
                  isActive ? "text-cyan-300" : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
