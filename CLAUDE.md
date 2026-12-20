# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev`: dev server at http://localhost:3000. Running it also rewrites the managed blocks in `AGENTS.md`.
- `npm run build`: production build. It also type-checks, because there is no separate `tsc` script. Run `npx tsc --noEmit` for a faster type-check only.
- `npm run lint`: ESLint 10 flat config (`eslint.config.mjs`, Next core-web-vitals + TypeScript presets). Lint one file with `npx eslint app/page.tsx`.
- There is no test framework set up yet.

## Stack and architecture

This is a fresh `create-next-app` scaffold. The only commit is the initial one, and there is no domain code yet. It uses bleeding-edge versions: Next.js 16.5, React 19.3, Tailwind CSS 4.3 and TypeScript strict mode. Per `AGENTS.md`, check APIs against `node_modules/next/dist/docs/` (`app/`, `architecture/`, `messages/`, `index.md`) instead of relying on memory.

- **App Router only**, under `app/`. `app/layout.tsx` is the root layout. It loads the Geist and Geist Mono fonts through `next/font/google` as CSS variables, and it types props with the global `LayoutProps<"/">` helper that Next generates; it does not hand-write a props type.
- **`next.config.ts` turns on non-default behavior:**
  - `cacheComponents: true` enables the Cache Components / PPR model. Treat data fetching and dynamic APIs according to the caching docs in `node_modules/next/dist/docs/`.
  - `partialPrefetching: true`.
  - `experimental.agentFeedback: true` is why `AGENTS.md` contains the feedback-reporting block.
  - Turbopack runs `*.css` through `@tailwindcss/turbopack`, so there is no PostCSS config.
- **Styling:** Tailwind v4 with CSS-first config and no `tailwind.config.*`. `app/globals.css` uses `@import "tailwindcss"` and maps the CSS variables (`--background`, `--foreground`, fonts) to theme tokens in `@theme inline`. Dark mode follows `prefers-color-scheme`.
- **Path alias:** `@/*` maps to the repo root.

## Documentación de HookHub

- Al editar README.md, usa # HookHub como título principal. Describe únicamente funciones que se puedan comprobar en el código actual y conserva los comandos de instalación y arranque.
