# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Next.js dev server (http://localhost:3000)
- `npm run build` — production build
- `npm start` — serve the production build
- `npm run lint` — ESLint via `next lint` (config: `next/core-web-vitals` + `next/typescript`)

There is no test suite.

## Architecture

Marketing website for "Hatly" built with the **Next.js 15 App Router**, React 19, and TypeScript.

- **`app/`** — routes only. Each `page.tsx` is a thin wrapper that renders one component from `components/`
  (e.g. `app/about-us/page.tsx` → `<About />`). Route metadata lives in `app/layout.tsx`.
  `app/page.tsx` is the home page; it composes the sections in `components/home/`. Route `page.tsx` files
  export their own `metadata`; site-wide defaults live in `app/layout.tsx`.
- **`components/`** — nearly all real UI, written as `.jsx` (not TypeScript). The `.tsx` in `app/` exists
  only to satisfy the App Router. Components using hooks, MUI, or browser APIs need `'use client'`.
- **`components/site/content.js`** is the single source for facts shown on the site: store links, contact
  details, tax number, how-it-works steps, safety points, costs, refunds, prohibited items and FAQs. The copy
  is drawn from the Terms/Refund/Privacy policy pages, so keep it consistent with them.
- **`components/site/`** holds shared pieces (`StoreBadges`, `PageIntro`, `FaqList`, `DownloadBand`).
- Global chrome (the fixed header in `components/Drawer.jsx`, `Footer`, `WhatsAppButton`, Vercel
  `<Analytics />`) is mounted once in `app/layout.tsx`. `<main>` has 72px top padding for the fixed header.
- Navigation is driven by a `pages` array inside `components/Drawer.jsx` — add routes there.

### Styling — three systems coexist

1. **Tailwind** (`tailwind.config.js`) — the main system for new UI. Brand tokens: `indigo` (#4141DA,
   `indigo-deep`, `indigo-soft`), `ink` / `ink-muted`, `paper`, `line`, `amber` (status only), `max-w-site`.
   The brand font is Glancyr (one `@font-face` per weight in `app/globals.css`).
2. **MUI** (`@mui/material` v7 + `@emotion`) — still used by the policy pages and `Feedback`
3. **styled-components** — enabled via `compiler.styledComponents` in `next.config.js`; some components
   (legacy)

Animation: keep it minimal — the hero flight-path draw is the one page-load animation. Global CSS honours
`prefers-reduced-motion`.

## Conventions

- Import alias `@/*` maps to the repo root (`tsconfig.json`), so `@/components/...` and `@/app/...`.
- Static assets live in `public/` and are referenced by absolute path (`/images/mainLogo.png`, `/favicon.png`).
- New page pattern: create `app/<slug>/page.tsx` returning a single component, put the implementation in
  `components/<Name>.jsx`, and register the route in `components/Drawer.jsx` if it belongs in the nav.

## Note

The `.next/` build directory is git-ignored; never commit build output.
