# Cristhian Guerrero Zaldivar | Portfolio

Personal bilingual (EN/ES) portfolio of a cybersecurity engineer (UCI Havana) and full-stack developer.
Built with Astro for GitHub Pages. HUD / terminal aesthetic. Features FlowMind Studio,
open source projects and live client websites.

## Stack

- Astro 4, static output
- Custom CSS and vanilla JS (no UI frameworks)
- Self-hosted fonts via Fontsource (Barlow Condensed, JetBrains Mono, Inter)
- Dependency-free CV PDF generator (EN + ES)

## Structure

| Path | Purpose |
| --- | --- |
| `src/data/content.js` | **All text, EN and ES.** Edit copy here. |
| `src/data/site.js` | Shared data: name, links, email, asset paths, JSON-LD |
| `src/components/Home.astro` | The landing page (used by both languages) |
| `src/components/Resume.astro` | Printable resume dossier |
| `src/pages/` | `/`, `/es/`, `/resume/`, `/es/resume/`, `404` |
| `src/scripts/main.js` | Clock, reveal, Ctrl+K palette, copy email, boot |
| `scripts/generate-cv-pdf.mjs` | Builds `public/assets/cv/*-CV-EN.pdf` and `*-CV-ES.pdf` |

## Language

- English lives at `/`, Spanish at `/es/` (with `hreflang` alternates).
- First visit: if the browser language is Spanish, `/` redirects to `/es/` before first paint.
- The EN/ES switch stores the choice in `localStorage` and overrides auto-detect.
- Opening `/es/` directly never redirects.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Generates `dist/` for GitHub Pages and the two CV PDFs in `public/assets/cv/`.

## URL

https://kriswarrior.github.io/Cristhian-Guerrero-Zaldivar/
