---
title: "0xMO-101 Portfolio & Fundamentals Notes Archive"
summary: "This website: a static Astro portfolio that publishes my TryHackMe Fundamentals notes with their screenshots and screen recordings, alongside skills, labs, a knowledge base and certifications."
year: 2026
status: active
stack: ["Astro", "TypeScript", "Markdown", "GitHub Actions", "GitHub Pages"]
tags: ["Portfolio", "Astro", "Static Site", "Blue Team", "Documentation"]
repo: "https://github.com/0xMO-101/0xMO-101.github.io"
demo: "https://0xmo-101.github.io"
featured: true
order: 2
---

## Overview

This portfolio is my public record of cybersecurity study: notes, labs, projects and progress. It is built as a static site with Astro and Markdown content collections, and deployed to GitHub Pages with GitHub Actions.

The largest part of the site is the **Writeups** section, which publishes every note from my Obsidian `01 - Fundamentals` folder.

## What is in the site

- **Home** — a short introduction, current focus, interests and study domains.
- **About** — education, practical background and what I am looking for.
- **Skills** — the networking, systems, monitoring and tooling skills I have actually studied and used, with links to the evidence.
- **Projects** — DetectCheck and this portfolio.
- **Writeups** — full Fundamentals notes from TryHackMe rooms, including DHCP/ARP/routing, Active Directory, Linux, Windows, cloud, JavaScript, SQL, Wireshark, SOC operations, firewalls, IDS, OpenVAS, CAPA and REMnux.
- **Labs** — practical experiments and home-lab notes.
- **Knowledge Base** — shorter revision summaries distilled from the full writeups.
- **Certifications** — completed coursework and credentials, with in-progress training clearly separated.

## How the Obsidian notes are published

The source notes live in Obsidian and use `![[file]]` embeds for screenshots, GIFs, SVGs and MP4 screen recordings. A small import script converts those embeds into standard HTML figures and video elements, copies the referenced media into per-note folders, and writes schema-validated Markdown into `src/content/writeups/`.

The result is a self-contained archive: every image and video referenced by the Fundamentals notes is served from this repository, with no Obsidian or third-party attachment URLs required at runtime.

## Build and deployment

- Astro 7 static output with Markdown content collections and schema validation.
- A searchable command palette and category filters for finding notes.
- GitHub Actions workflow that builds the site and deploys it through GitHub Pages.
