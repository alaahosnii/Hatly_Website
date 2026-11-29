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
  `app/page.tsx` is the home page and is a `'use client'` component with a 2s fake-loading `<Loader />` gate.
- **`components/`** — nearly all real UI, written as `.jsx` (not TypeScript). The `.tsx` in `app/` exists
  only to satisfy the App Router. Components using hooks, MUI, or browser APIs need `'use client'`.
- **`components/Home.jsx`** is legacy/unused — the home page composition is inlined in `app/page.tsx`.
  Keep the two in sync or prefer editing `app/page.tsx`.
- Global chrome (`Drawer` nav, `Footer`, `WhatsAppButton`, Vercel `<Analytics />`) is mounted once in
  `app/layout.tsx` and wraps every route.
- Navigation is driven by a `pages` array inside `components/Drawer.jsx` — add routes there, and the
  drawer also does scroll-position-based background switching per pathname.

### Styling — three systems coexist

1. **Tailwind** (`tailwind.config.js`) — custom `font-glancyr` family
2. **MUI** (`@mui/material` v7 + `@emotion`) — used heavily in `Drawer` and interactive components
3. **styled-components** — enabled via `compiler.styledComponents` in `next.config.js`; some components
   also ship a plain `.css` file (e.g. `Contact.css`, `Loader/loader.css`)

Animation: `framer-motion`, `react-awesome-reveal`, `react-countup`.

## Conventions

- Import alias `@/*` maps to the repo root (`tsconfig.json`), so `@/components/...` and `@/app/...`.
- Static assets live in `public/` and are referenced by absolute path (`/images/mainLogo.png`, `/favicon.png`).
- New page pattern: create `app/<slug>/page.tsx` returning a single component, put the implementation in
  `components/<Name>.jsx`, and register the route in `components/Drawer.jsx` if it belongs in the nav.

## Note

The `.next/` build directory is currently committed to git (not in `.gitignore`). Avoid staging its
changes in commits; consider adding `.next` to `.gitignore`.
