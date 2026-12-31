# Cipher Core · abdullah1.dev

Portfolio for **Abdullah** — Honours BIT (Cybersecurity) student at Seneca Polytechnic in Toronto (**3.9 / 4.0 GPA**, **2× President's Honour List**, **3× Merit Scholarship**), seeking **Summer 2027 Cybersecurity Internships & Co-op (May 2027 · 4 or 8 months)**.

**Live:** https://abdullah1.dev

## Features

- **Instant Recruiter-First Experience:** Loads directly into an executive-ready, scrollable portfolio with a downloadable PDF resume (`public/Abdullah_Resume.pdf`), verified honours & metrics, and one-click external links on every project card.
- **Interactive View Modes:** Switch anytime between **Recruiter** (30-second executive brief), **Engineer · CTF** (expanded technical write-ups, subtle scanlines, and `.enc` filenames), and **Overview** — plus an optional on-demand **Replay TLS intro** handshake overlay.
- **3D Cipher Core:** A custom GLSL shader renders ~4,200 hex glyphs around an interactive geometric core built with React Three Fiber, bloom post-processing, and scroll-linked orbit nodes.
- **Hidden CTF (5 Flags):** Five flags remain hidden across the site (`source`, `console`, `crawler`, `core dump`, and `hex`). Submit them in the bottom-right terminal (or press `` ` ``). Answers are validated against SHA-256 hashes.
- **Hardened & Considerate:** Strict Content Security Policy (`vite.config.js`), bundled self-hosted fonts, zero trackers/cookies, `prefers-reduced-motion` support, and lighter rendering on mobile/low-power devices.

## Editing content

All profile text, honours, experience, projects, and skills live in [`src/data/content.js`](src/data/content.js).

## Running locally

```bash
npm install
npm run dev
```

## Deploying

Every push to `main` builds and publishes to GitHub Pages via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Stack

React 19 · Three.js · React Three Fiber · drei · postprocessing · Vite 8
