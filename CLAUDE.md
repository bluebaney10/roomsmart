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

This is a **React Router v7** full-stack app (SSR enabled) with Vite, TypeScript, and Tailwind CSS v4. The app is branded **"Roomify"** — it converts 2D floor plans into photorealistic 3D architectural renders.

### Routing

- Routes are defined in `app/routes.ts` using `@react-router/dev/routes`
- Route modules live in `app/routes/` — each exports `meta`, a default component, and optionally loaders/actions
- Route types are auto-generated in `.react-router/types/` via `react-router typegen`
- Current routes: `/` (home) and `/visualizer/:id`

### Layout & Styling

- `app/root.tsx` — root layout with Puter auth state management, passes auth context via `<Outlet context={...}>`
- `app/app.css` — single stylesheet; component styles use Tailwind `@layer components` with nested CSS classes (e.g., `.navbar .inner .left`). Components use class names defined here rather than inline Tailwind utilities
- Design tokens in `@theme` block: `--color-background`, `--color-foreground`, `--color-surface`, `--color-primary` (orange), `--color-secondary` (blue), `--color-accent` (purple), `--font-serif` (Instrument Serif), `--font-sans` (Inter), `--shadow-neobrutalism`

### Module Layout

- `components/` — shared UI components (top-level, outside `app/`), includes `components/ui/` for primitives like Button
- `lib/` — utilities and Puter SDK integrations (`puter.action.ts` for auth/projects, `puter.hosting.ts` for hosting, `constants.ts`, `utils.ts`)
- `type.d.ts` — global type declarations (ambient, no imports needed): `AuthState`, `DesignItem`, `Material`, `UploadProps`, `VisualizerProps`, `ButtonProps`, etc.

### Import Paths

- `~/*` → `./app/*` (tsconfig paths alias)
- `components/Foo` and `lib/foo` resolve via `baseUrl: "."` + `vite-tsconfig-paths`

### Puter Integration

The app uses `@heyputer/puter.js` as its backend — auth, file storage, and static hosting all go through the Puter SDK (no separate database or API server). Auth state is managed in `root.tsx` and passed to routes via outlet context. Environment variable `VITE_PUTER_WORKER_URL` configures the render worker endpoint.
