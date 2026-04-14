# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static website for "AI之道" (WayToAI) - an AI learning platform by 悟空非空也. Built with vanilla HTML/CSS/JS using Bootstrap 5, bundled with Vite.

## Commands

```bash
npm run dev      # Start Vite dev server at http://localhost:5173
npm run build   # Production build to dist/
npm run preview # Preview production build locally
```

## Architecture

```
src/                    # Source code (Vite root)
├── index.html         # Entry point, contains all HTML structure
├── styles.css         # All styles with CSS variables
└── script.js          # Vanilla JS for interactions

public/                 # Static assets copied as-is to dist/
└── image/             # QR codes and images

dist/                   # Build output
```

### Key Implementation Details

- **CSS Variables**: Design tokens in `:root` block (colors, shadows, spacing, radius)
- **Hero Title Fix**: Uses `text-wrap: nowrap` on desktop, `text-wrap: balance` on mobile (≤576px) to prevent single-character orphan lines
- **External Dependencies**: Bootstrap 5 and Font Awesome loaded via CDN in `index.html`
- **Images**: Loaded from `/image/` path (served from `public/`)

## Design System

Warm minimalist aesthetic with amber/gold accent:

- Primary background: `#FAF8F5` (warm white)
- Accent: `#C9A87C` (amber gold)
- Typography: Playfair Display + Source Serif 4 + JetBrains Mono via Google Fonts

