# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev` (available at http://localhost:5173)
- **Build:** `npm run build` (output in `build/client/` and `build/server/`)
- **Start production:** `npm run start`
- **Typecheck:** `npm run typecheck` (runs `react-router typegen` then `tsc`)
- **Docker:** `docker build -t roomsmart . && docker run -p 3000:3000 roomsmart`

No test runner or linter is configured yet.

## Architecture

This is a **React Router v7** full-stack app (SSR enabled) with Vite, TypeScript, and Tailwind CSS v4.

### Routing

- Routes are defined in `app/routes.ts` using `@react-router/dev/routes`
- Route modules live in `app/routes/` — each exports `meta`, a default component, and optionally loaders/actions
- Route types are auto-generated in `.react-router/types/` via `react-router typegen`

### Layout & Styling

- `app/root.tsx` — root layout, loads Inter font from Google Fonts
- `app/app.css` — all component styles using Tailwind `@layer components` with nested CSS classes (e.g., `.navbar .inner .left`). This is the single stylesheet; components use class names defined here rather than inline Tailwind utilities
- Design tokens are defined in `@theme` block in `app.css`: `--color-background`, `--color-primary`, `--color-surface`, `--font-serif` (Instrument Serif), `--font-sans` (Inter), `--shadow-neobrutalism`

### Components

- `components/` — shared components (top-level, outside `app/`)
- Imported via bare paths like `import Navbar from "components/Navbar"` (enabled by `vite-tsconfig-paths` with `~/*` → `./app/*` alias and `baseUrl: "."`)

### Key details

- The app is branded "Roomify" in the UI
- Navbar has commented-out Puter auth integration (signIn/signOut via outlet context)
- `lucide-react` icons and a `./ui/Button` component are referenced but not yet installed/created
