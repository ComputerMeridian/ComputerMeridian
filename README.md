# ComputerMeridian

Computer science and technology, explained in depth. A research-level blog with 1,000 articles planned — how things actually work, from large language models and operating systems to encryption, databases, networks, and the web.

**Live site:** https://ComputerMeridian.github.io/ComputerMeridian

## About this blog

Every article is a long, research-level guide written in plain English for an international audience: how large language models work, how the internet works, how encryption, databases, browsers, and operating systems work — and hundreds more topics across artificial intelligence, computer science, cybersecurity, data science, web development, and programming.

Each post has its own original cover image and ends with a box of free tools related to the topic.

## Free tools — MeridianParagon

This blog is published by the team behind [MeridianParagon](https://meridianparagon.com) — 388 free online tools for everyday work:

- [PDF Tools](https://meridianparagon.com/category/pdf-tools) — compress, merge, and convert PDFs
- [AI Tools](https://meridianparagon.com/category/ai-tools) — image generation, background removal, and more
- [Calculators](https://meridianparagon.com/category/calculators) — BMI, age, units, and finance
- [Image Tools](https://meridianparagon.com/category/image-tools) — compress, resize, and edit images
- [Converters](https://meridianparagon.com/category/converters) — files, units, and formats

Browse all 388 tools at [meridianparagon.com](https://meridianparagon.com).

## Tech stack

- Next.js 16 + React 19 + TypeScript + MDX, statically exported
- Deployed automatically to GitHub Pages with GitHub Actions (`.github/workflows/deploy.yml`)

## Install and run

Requirements: Node.js 20.19+, pnpm 10+.

```bash
pnpm install
pnpm run dev
```

Open http://localhost:3000.

## Build

```bash
pnpm build
```

The static site is exported to `out/`.

## Add a post

1. Create a new `.mdx` file in `content/posts/` (about 3,000 words, research-level, no H1 — the page adds the title).
2. Generate a unique cover image for it: 1600×900 WebP, under 300 KB, no readable text, saved in `public/images/`.
3. Import it in `content/posts.ts` and add a metadata entry to the `posts` array with a unique `slug`, title, description, category, date, reading time, author, image, popularity value, and 5–8 links to relevant [MeridianParagon](https://meridianparagon.com) tools.

Example MDX:

```mdx
import { Callout } from '@/components/Callout';

Your article text... (the page adds the title, so start subheadings at `##`)

<Callout title="Remember" tone="green">
  A reusable React callout inside MDX.
</Callout>
```

## SEO

Canonical links, the sitemap, RSS and JSON-LD schema are built from `NEXT_PUBLIC_SITE_URL` in `.env.production`. The build writes `sitemap.xml`, `robots.txt`, `rss.xml`, `feed.json`, `llms.txt` and `manifest.webmanifest` to `out/`. Every page carries `index, follow` robots meta, and there is no `nofollow` anywhere on the site.

## Project structure

```text
ComputerMeridian/
├── app/
│   ├── posts/[slug]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
├── content/
│   ├── posts/
│   └── posts.ts
├── public/
├── package.json
├── mdx.d.ts
├── pnpm-workspace.yaml
├── .npmrc
└── next.config.mjs
```

## Notes

- `output: 'export'` creates static HTML for GitHub Pages. Server Actions, API routes and request-time server rendering are not available on GitHub Pages.
- `images.unoptimized` is set for the static export. All article images are self-generated local files — no remote or stock images are used.
- Bookmarks and theme preference are stored in the visitor's browser.
- The newsletter form is a frontend demonstration only. Connect a mailing-list provider to collect subscribers.
- `node-linker=hoisted` keeps installed dependencies in the root `node_modules`; this is a single-package project with no nested app packages.
