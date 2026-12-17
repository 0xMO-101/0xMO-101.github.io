# 0xMO-101 — portfolio, writeups and lab notes

The source for [0xmo-101.github.io](https://0xmo-101.github.io), a dark, terminal-styled static
site built with **Astro + Markdown**. It collects Mohamed Amr's cybersecurity study notes in one
searchable place.

| Section | Source | Purpose |
| --- | --- | --- |
| Home | `src/pages/index.astro` | Introduction, current focus, interests and study domains |
| About Me | `src/pages/about.astro` | Education, practical background and what I am looking for |
| Skills | `src/pages/skills.astro` + `src/data/profile.ts` | Skills studied and used, with links to the evidence |
| Projects | `src/content/projects/*.md` | DetectCheck (in progress) and this portfolio |
| Writeups | `src/content/writeups/*.md` | Every note from the TryHackMe Fundamentals folder, with media |
| Labs | `src/content/labs/*.md` | Practical experiments and home-lab notes |
| Knowledge Base | `src/content/kb/*.md` | Short revision summaries distilled from the writeups |
| Certifications | `src/pages/certifications.astro` + `src/data/profile.ts` | Earned coursework credentials vs exams pending / in progress |

Identity, navigation and social links live in `src/data/site.ts`. Skills and certifications data
live in `src/data/profile.ts`.

## Local development

```bash
bun install
bun run dev        # http://localhost:4321
bun run build      # astro check + static build into dist/
bun run preview    # serve the built site
```

Requires Bun (or npm/pnpm — swap the commands). TypeScript is pinned to 5.9.x for `astro check`.

## Writeups and media

The Fundamentals notes started in Obsidian and use `![[file]]` embeds. They were imported into
`src/content/writeups/*.md` with embeds converted to standard HTML `<figure>` elements and the
referenced files copied to `public/writeups/<slug>/media/`. Markdown references media with
relative paths (`./media/...`), so writeup pages are always linked with a trailing slash.

To add a writeup manually, create `src/content/writeups/<slug>.md` with the frontmatter fields
required by `src/content.config.ts` (`title`, `summary`, `date`, `platform`, `difficulty`,
`category`, `os`, `tags`, `status`, `draft`, `chain`). Put any images in
`public/writeups/<slug>/media/` and reference them as `./media/<file>`.

## Knowledge base

`src/content/kb/*.md` holds the revision summaries. Each entry has `title`, `summary`, `date`,
`category`, `tags`, `related` (writeup slugs) and `order`.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site with
`withastro/action` and publishes `dist/` through GitHub Pages. For the user site
`0xMO-101.github.io` the workflow defaults `SITE_URL` to `https://0xmo-101.github.io` and
`BASE_PATH` to empty; both can be overridden with repository variables.

Local builds default to `https://0xmo-101.github.io`. Override with `SITE_URL` / `BASE_PATH` if
you fork the site under a different domain or project path.

## Project layout

```text
src/
  data/{site,profile}.ts        identity/nav and skills/certifications data
  content/{writeups,projects,labs,kb}/
  layouts/Layout.astro
  components/{Header,Footer,CommandPalette,WriteupCard,ProjectCard,Badge,Logo}.astro
  lib/{paths,format}.ts
  pages/
    index.astro  about.astro  skills.astro  certifications.astro
    projects/{index,[slug]}.astro
    writeups/{index,[slug]}.astro
    knowledge-base/{index,[slug]}.astro
    labs.astro  rss.xml.ts  404.astro
  styles/global.css
public/
  favicon.svg  og.png  robots.txt
  writeups/<slug>/media/
```
