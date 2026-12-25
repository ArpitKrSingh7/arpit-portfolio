# Arpit Kumar Singh: Developer Portfolio

My personal site: projects, tech stack, GitHub activity and LeetCode stats in one place.

**Live:** https://arpit-portfolio-sigma.vercel.app

## Features

- Intro, tech stack and featured projects
- GitHub profile and contribution activity, refreshed hourly
- LeetCode stats
- Light and dark themes
- `/ai-agents`: a profile page for AI recruiters and agents
- Sitemap, robots rules and social preview images

## Built with

Next.js (App Router), React, TypeScript, Tailwind CSS, next-themes and lucide-react. Deployed on Vercel.

## Run it locally

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Where to edit

| What | File |
|---|---|
| Personal details, experience, projects, skills | `app/lib/data.ts` |
| GitHub data | `app/lib/github.ts` |
| LeetCode data | `app/lib/leetcode.ts` |
| Page sections | `app/components/` |
